import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getAgents, toggleAgentStatus, restartAgent } from '../services/api';
import AgentCard from '../components/AgentCard';
import Loader from '../components/Loader';

const AgentMonitor = () => {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAgents = async () => {
    try {
      const data = await getAgents();
      setAgents(data);
      setLoading(false);
    } catch (err) {
      console.error("Failed to load agents:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAgents();
    // Poll every 4 seconds to reflect dynamic status changes in real-time
    const interval = setInterval(fetchAgents, 4000);
    return () => clearInterval(interval);
  }, []);

  // Cycle states: running ➔ idle ➔ failed ➔ running via backend API calls
  const cycleAgentStatus = async (id) => {
    try {
      const updatedAgent = await toggleAgentStatus(id);
      setAgents(prev => prev.map(a => a.id === id ? updatedAgent : a));
    } catch (err) {
      console.error("Failed to toggle agent status:", err);
    }
  };

  // Simulate rebooting a node through backend execution
  const handleRestart = async (id) => {
    // Set immediate loading task state locally for nice micro-interaction UX
    setAgents(prev => prev.map(agent => {
      if (agent.id === id) {
        return {
          ...agent,
          status: 'running',
          currentTask: 'Rebooting node replica...',
          responseTime: '90ms'
        };
      }
      return agent;
    }));

    try {
      const updatedAgent = await restartAgent(id);
      setTimeout(() => {
        setAgents(prev => prev.map(a => a.id === id ? updatedAgent : a));
      }, 1000);
    } catch (err) {
      console.error("Failed to restart agent:", err);
      fetchAgents();
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-20 bg-white/5 rounded-2xl w-full animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Loader type="skeleton" />
          <Loader type="skeleton" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 glass p-6 rounded-2xl">
        <div>
          <h3 className="text-lg font-bold text-white mb-1">AI Agent Operations Grid</h3>
          <p className="text-xs text-slate-400">Manage agent lifecycles, operational tasks, and response metrics</p>
        </div>
        
        <div className="flex items-center gap-4 text-xs font-semibold text-slate-300">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_6px_#10b981] animate-pulse" />
            <span>{agents.filter(a => a.status === 'running').length} Running</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-amber-500 shadow-[0_0_6px_#f59e0b]" />
            <span>{agents.filter(a => a.status === 'idle').length} Idle</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-red-500 shadow-[0_0_6px_#ef4444]" />
            <span>{agents.filter(a => a.status === 'failed').length} Failed</span>
          </div>
        </div>
      </div>

      {/* Grid of Agent Cards */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <AnimatePresence>
          {agents.map((agent) => (
            <AgentCard
              key={agent.id}
              agent={agent}
              onToggleStatus={cycleAgentStatus}
              onRestart={handleRestart}
            />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default AgentMonitor;
