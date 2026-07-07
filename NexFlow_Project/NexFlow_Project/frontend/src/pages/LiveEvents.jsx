import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getEvents, createEvent } from '../services/api';
import Toast from '../components/Toast';
import Modal from '../components/Modal';
import Loader from '../components/Loader';
import { 
  FiTerminal, 
  FiPlay, 
  FiPause, 
  FiShield, 
  FiClock, 
  FiCheckCircle, 
  FiCpu, 
  FiAlertTriangle,
  FiActivity,
  FiZap,
  FiPlus,
  FiCheck,
  FiEye
} from 'react-icons/fi';

const LiveEvents = () => {
  const [pipelines, setPipelines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [simulationPaused, setSimulationPaused] = useState(false);
  const [toasts, setToasts] = useState([]);
  
  // Custom Event Injection Form States
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);
  const [customEvent, setCustomEvent] = useState({
    event_type: 'customer_complaint',
    priority: 'Medium',
    description: ''
  });

  // Detailed Agent Output Inspection Modal States
  const [selectedPipeline, setSelectedPipeline] = useState(null);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  const mapBackendEvent = (e) => {
    let agents = [];
    if (e.workflow && e.workflow.tasks) {
      agents = e.workflow.tasks.map(t => {
        const result = e.workflow.results.find(r => r.agent === t.agent);
        return {
          name: t.agent,
          task: t.task,
          progress: 100,
          status: 'completed',
          output: result ? result.output : ''
        };
      });
    } else {
      // Fallback static agents structure for pre-populated events without full logs
      agents = [
        { name: "Reply Agent", progress: 100, status: "completed", task: "Generate customer response", output: "Compliant response auto-sent." },
        { name: "Refund Agent", progress: 100, status: "completed", task: "Verify bank clearance", output: "Compliance authorization approved." }
      ];
    }

    return {
      id: e.id || e.event_id,
      type: e.event || e.description,
      description: e.description || e.event,
      priority: e.priority,
      status: e.status === 'running' ? 'running' : 'completed',
      timestamp: e.date ? e.date.split(' ')[1] : '12:00:00',
      agents,
      workflow: e.workflow
    };
  };

  const fetchPipelines = async (showLoading = true) => {
    if (showLoading) setLoading(true);
    try {
      const data = await getEvents();
      const mapped = data.map(mapBackendEvent);
      setPipelines(mapped);
      setLoading(false);
    } catch (err) {
      console.error("Failed to load pipelines:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    let ws;
    let fallbackInterval;

    const connectWS = () => {
      try {
        const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
        // Connect via Vite proxy '/ws' path or directly if not matching localhost:5173
        const wsHost = window.location.port === '5173' ? '127.0.0.1:8000' : window.location.host;
        ws = new WebSocket(`${protocol}//${wsHost}/ws/events`);

        ws.onopen = () => {
          console.log("[WebSocket/LiveEvents] Connected successfully.");
          if (fallbackInterval) {
            clearInterval(fallbackInterval);
            fallbackInterval = null;
          }
        };

        ws.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            if (data.type === "new_event" && data.event) {
              const mapped = mapBackendEvent(data.event);
              setPipelines(prev => {
                const filtered = prev.filter(p => p.id !== mapped.id);
                return [mapped, ...filtered].slice(0, 8);
              });
            }
          } catch (e) {
            console.error("[WebSocket/LiveEvents] Error parsing message:", e);
          }
        };

        ws.onclose = () => {
          console.log("[WebSocket/LiveEvents] Connection closed. Falling back to polling...");
          startFallbackPolling();
        };

        ws.onerror = (err) => {
          console.error("[WebSocket/LiveEvents] Connection error:", err);
          ws.close();
        };
      } catch (e) {
        console.error("[WebSocket/LiveEvents] Setup failed. Falling back to polling:", e);
        startFallbackPolling();
      }
    };

    const startFallbackPolling = () => {
      if (fallbackInterval) return;
      console.log("[WebSocket/LiveEvents] Fallback polling started (5s interval).");
      fallbackInterval = setInterval(() => {
        fetchPipelines(false);
      }, 5000);
    };

    fetchPipelines(true);
    connectWS();

    return () => {
      if (ws) ws.close();
      if (fallbackInterval) clearInterval(fallbackInterval);
    };
  }, []);

  // Smoothly increment progress bars of active running pipelines locally
  useEffect(() => {
    if (simulationPaused) return;

    const interval = setInterval(() => {
      setPipelines(prev => {
        return prev.map(p => {
          if (p.status !== 'running') return p;

          let allCompleted = true;
          const updatedAgents = p.agents.map(agent => {
            if (agent.status === 'completed') return agent;
            
            if (agent.status === 'active') {
              const nextProgress = Math.min(agent.progress + Math.floor(Math.random() * 25) + 15, 100);
              const nextStatus = nextProgress === 100 ? 'completed' : 'active';
              if (nextStatus === 'active') allCompleted = false;
              return { ...agent, progress: nextProgress, status: nextStatus };
            }

            if (agent.status === 'idle') {
              // Start next idle agent if the previous one is done
              allCompleted = false;
              const idx = p.agents.indexOf(agent);
              if (idx > 0 && p.agents[idx - 1].status === 'completed') {
                return { ...agent, status: 'active', progress: 10 };
              }
            }

            allCompleted = false;
            return agent;
          });

          const pStatus = allCompleted ? 'completed' : 'running';
          return { ...p, agents: updatedAgents, status: pStatus };
        });
      });
    }, 1500);

    return () => clearInterval(interval);
  }, [simulationPaused]);

  // Execute a real backend workflow utilizing the Gemini API
  const handleSimulateEvent = async () => {
    const templates = [
      {
        event_type: "customer_complaint",
        priority: "High",
        description: "The customer is frustrated that their recent subscription payment failed and wants a full credit refund."
      },
      {
        event_type: "low_stock",
        priority: "Medium",
        description: "Restock Alert: Item SKU-4910 (Wired Keyboard) has fallen below safety buffer of 10 items. Trigger procurement flow."
      },
      {
        event_type: "new_employee",
        priority: "Low",
        description: "Onboard Request: Setup workstation access keys and email credentials for newly recruited QA Engineer John Doe."
      }
    ];
    const selected = templates[Math.floor(Math.random() * templates.length)];
    
    try {
      addToast(`Simulated event '${selected.event_type}' dispatched to FastAPI.`, 'info');
      const response = await createEvent(selected);
      const newEvent = response.event;
      
      // Convert backend workflow tasks to frontend agent indicators starting at 0%
      const agents = response.workflow.tasks.map((t, idx) => ({
        name: t.agent,
        task: t.task,
        progress: 0,
        status: idx === 0 ? 'active' : 'idle',
        output: response.workflow.results.find(r => r.agent === t.agent)?.output || ''
      }));

      const localEvent = {
        id: newEvent.id,
        type: newEvent.event,
        description: newEvent.description,
        priority: newEvent.priority,
        status: 'running',
        timestamp: newEvent.date.split(' ')[1],
        agents,
        workflow: response.workflow
      };

      setPipelines(prev => [localEvent, ...prev.slice(0, 7)]);
      addToast("FastAPI Orchestrator executed agents with Gemini AI!", "success");
    } catch (err) {
      console.error(err);
      addToast("Error triggering backend orchestrator", "error");
    }
  };

  const handleCustomEventSubmit = async (e) => {
    e.preventDefault();
    if (!customEvent.description.trim()) {
      addToast("Please fill in the event description.", "error");
      return;
    }

    setIsCustomModalOpen(false);
    try {
      addToast(`Sending custom event payload to backend...`, 'info');
      const response = await createEvent(customEvent);
      const newEvent = response.event;
      
      const agents = response.workflow.tasks.map((t, idx) => ({
        name: t.agent,
        task: t.task,
        progress: 0,
        status: idx === 0 ? 'active' : 'idle',
        output: response.workflow.results.find(r => r.agent === t.agent)?.output || ''
      }));

      const localEvent = {
        id: newEvent.id,
        type: newEvent.event,
        description: newEvent.description,
        priority: newEvent.priority,
        status: 'running',
        timestamp: newEvent.date.split(' ')[1],
        agents,
        workflow: response.workflow
      };

      setPipelines(prev => [localEvent, ...prev.slice(0, 7)]);
      addToast("Custom workflow executing! Inspect results on card click.", "success");
      
      // Reset custom form
      setCustomEvent({
        event_type: 'customer_complaint',
        priority: 'Medium',
        description: ''
      });
    } catch (err) {
      console.error(err);
      addToast("Failed to run custom workflow on backend.", "error");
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
      {/* Simulation Controllers Banner */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 glass p-5 rounded-2xl">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyber-purple/10 text-cyber-purple">
            <FiActivity className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Live Event Monitor</h3>
            <p className="text-xs text-slate-400">Auditing active agent threads and pipeline progress metrics</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          {/* Create Custom Event Button */}
          <button
            onClick={() => setIsCustomModalOpen(true)}
            className="flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-xl bg-white/5 border border-white/5 px-4 py-2.5 text-xs font-bold text-slate-200 hover:bg-white/10 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
          >
            <FiPlus className="h-4 w-4" />
            New Custom Event
          </button>

          {/* Simulate Event Button */}
          <button
            onClick={handleSimulateEvent}
            className="flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyber-purple to-cyber-blue px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-cyber-purple/10 hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
          >
            <FiZap className="h-4 w-4" />
            Simulate Event
          </button>

          <button
            onClick={() => setSimulationPaused(!simulationPaused)}
            className={`flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition-all cursor-pointer ${
              simulationPaused 
                ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20' 
                : 'border-white/5 bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
          >
            {simulationPaused ? (
              <>
                <FiPlay className="h-4 w-4" />
                Resume Simulation
              </>
            ) : (
              <>
                <FiPause className="h-4 w-4" />
                Pause Simulation
              </>
            )}
          </button>
        </div>
      </div>

      {/* Grid of Incoming Event Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {pipelines.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              onClick={() => setSelectedPipeline(item)}
              className="glass rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between border border-white/5 hover:border-white/20 hover:scale-[1.01] transition-all cursor-pointer"
              layout
            >
              {/* Card Header details */}
              <div>
                <div className="flex items-start justify-between gap-4 border-b border-white/5 pb-4 mb-5">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-slate-500 font-mono font-semibold">[{item.id}]</span>
                      <h4 className="text-sm font-bold text-slate-200 truncate max-w-[180px]">{item.type}</h4>
                    </div>
                    <p className="text-[10px] text-slate-400 font-semibold flex items-center gap-1">
                      <FiClock className="h-3 w-3 text-slate-500" />
                      Spawned at {item.timestamp}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className={`text-[9px] font-bold uppercase rounded px-1.5 py-0.5 border ${
                      item.priority === 'High' 
                        ? 'bg-red-500/10 text-red-400 border-red-500/20' 
                        : item.priority === 'Medium' 
                        ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' 
                        : 'bg-white/5 text-slate-400 border-white/5'
                    }`}>
                      {item.priority}
                    </span>

                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider border ${
                      item.status === 'running' 
                        ? 'bg-cyber-purple/10 text-cyber-purple border-cyber-purple/20' 
                        : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                    }`}>
                      <span className={`h-1 w-1 rounded-full ${
                        item.status === 'running' ? 'bg-cyber-purple animate-pulse' : 'bg-emerald-400'
                      }`} />
                      {item.status}
                    </span>
                  </div>
                </div>

                {/* AI Agents Working Progress Section */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                      AI Agents Workload Progress
                    </p>
                    <span className="text-[10px] text-cyber-purple hover:underline flex items-center gap-1">
                      <FiEye className="h-3.5 w-3.5" /> Inspect Outputs
                    </span>
                  </div>
                  
                  <div className="space-y-3.5">
                    {item.agents.map((agent) => (
                      <div key={agent.name} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-slate-300 font-semibold flex items-center gap-1.5">
                            <FiCpu className="h-3.5 w-3.5 text-slate-500" />
                            {agent.name}
                          </span>
                          <div className="flex items-center gap-2">
                            <span className={`text-[9px] font-bold uppercase tracking-wider ${
                              agent.status === 'completed' ? 'text-emerald-400' :
                              agent.status === 'active' ? 'text-cyber-purple' :
                              'text-slate-500'
                            }`}>
                              {agent.status}
                            </span>
                            <span className="text-[10px] font-mono text-slate-400">{agent.progress}%</span>
                          </div>
                        </div>
                        {/* Progress Bar Container */}
                        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden relative">
                          <motion.div
                            animate={{ width: `${agent.progress}%` }}
                            transition={{ duration: 0.4 }}
                            className={`h-full rounded-full ${
                              agent.status === 'completed' 
                                ? 'bg-emerald-500' 
                                : 'bg-gradient-to-r from-cyber-purple to-cyber-blue'
                            }`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Glowing Pulse indicators */}
              {item.status === 'running' && (
                <div className="absolute top-0 right-0 h-1 w-full bg-gradient-to-r from-cyber-purple to-cyber-blue animate-pulse" />
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* 1. Modal: Custom Event Creation Injection */}
      <Modal
        isOpen={isCustomModalOpen}
        onClose={() => setIsCustomModalOpen(false)}
        title="Inject Custom Event Payload"
        footer={
          <>
            <button
              onClick={() => setIsCustomModalOpen(false)}
              className="rounded-xl border border-white/5 bg-white/5 px-4 py-2 text-xs font-bold text-slate-300 hover:bg-white/10 transition-all cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleCustomEventSubmit}
              className="rounded-xl bg-gradient-to-r from-cyber-purple to-cyber-blue px-5 py-2 text-xs font-bold text-white shadow-lg hover:opacity-90 transition-all cursor-pointer"
            >
              Dispatch Event
            </button>
          </>
        }
      >
        <form onSubmit={handleCustomEventSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">Event Type</label>
              <select
                value={customEvent.event_type}
                onChange={(e) => setCustomEvent(prev => ({ ...prev, event_type: e.target.value }))}
                className="w-full rounded-xl border border-white/5 bg-white/5 px-3 py-2.5 text-xs text-slate-200 outline-none hover:border-white/10 focus:border-cyber-purple focus:bg-white/[0.07] transition-all cursor-pointer"
              >
                <option value="customer_complaint" className="bg-[#0d0e19]">Customer Complaint</option>
                <option value="low_stock" className="bg-[#0d0e19]">Low Inventory stock</option>
                <option value="new_employee" className="bg-[#0d0e19]">New Employee onboarding</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">Priority</label>
              <select
                value={customEvent.priority}
                onChange={(e) => setCustomEvent(prev => ({ ...prev, priority: e.target.value }))}
                className="w-full rounded-xl border border-white/5 bg-white/5 px-3 py-2.5 text-xs text-slate-200 outline-none hover:border-white/10 focus:border-cyber-purple focus:bg-white/[0.07] transition-all cursor-pointer"
              >
                <option value="Low" className="bg-[#0d0e19]">Low</option>
                <option value="Medium" className="bg-[#0d0e19]">Medium</option>
                <option value="High" className="bg-[#0d0e19]">High</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300">Description Payload</label>
            <textarea
              value={customEvent.description}
              onChange={(e) => setCustomEvent(prev => ({ ...prev, description: e.target.value }))}
              placeholder="e.g. The client requires a refund on item #4012 as it arrived broken."
              rows={4}
              className="w-full rounded-xl border border-white/5 bg-white/5 p-3.5 text-xs text-slate-200 placeholder-slate-500 outline-none hover:border-white/10 focus:border-cyber-purple focus:bg-white/[0.07] transition-all resize-none"
            />
          </div>
        </form>
      </Modal>

      {/* 2. Modal: Workflow Inspection Detail */}
      <Modal
        isOpen={!!selectedPipeline}
        onClose={() => setSelectedPipeline(null)}
        title={selectedPipeline ? `Audit Details - [${selectedPipeline.id}]` : ''}
        footer={
          <button
            onClick={() => setSelectedPipeline(null)}
            className="rounded-xl bg-white/5 border border-white/5 px-4 py-2 text-xs font-bold text-slate-300 hover:bg-white/10 transition-all cursor-pointer"
          >
            Close Audit
          </button>
        }
      >
        {selectedPipeline && (
          <div className="space-y-5 max-h-[70vh] overflow-y-auto pr-1">
            {/* Event Info Block */}
            <div className="glass p-4 rounded-xl border border-white/5 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Trigger Description</span>
                <span className={`text-[9px] font-bold uppercase rounded px-1.5 py-0.5 border ${
                  selectedPipeline.priority === 'High' 
                    ? 'bg-red-500/10 text-red-400 border-red-500/20' 
                    : selectedPipeline.priority === 'Medium' 
                    ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' 
                    : 'bg-white/5 text-slate-400 border-white/5'
                }`}>{selectedPipeline.priority} Priority</span>
              </div>
              <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{selectedPipeline.description}</p>
            </div>

            {/* Agent execution list */}
            <div className="space-y-3.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Agent Executions log</span>
              
              {selectedPipeline.agents.map((agent) => (
                <div key={agent.name} className="glass p-4 rounded-xl border border-white/5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5">
                      <FiCpu className="h-3.5 w-3.5 text-cyber-purple" />
                      {agent.name}
                    </span>
                    
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider">
                      <FiCheckCircle className="h-3 w-3" /> Completed
                    </span>
                  </div>
                  
                  <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide">
                    Task: <span className="text-slate-300 font-medium normal-case">{agent.task}</span>
                  </div>

                  {agent.output && (
                    <div className="mt-2.5">
                      <div className="text-[9px] font-bold text-slate-500 uppercase tracking-wide mb-1.5">Output Payload</div>
                      <pre className="text-[10px] text-slate-300 bg-black/45 p-3 rounded-lg border border-white/5 whitespace-pre-wrap font-mono leading-relaxed max-h-48 overflow-y-auto">
                        {agent.output}
                      </pre>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>

      {/* Floating Toast Notification alerts */}
      <Toast 
        toasts={toasts} 
        onClose={(id) => setToasts(prev => prev.filter(t => t.id !== id))} 
      />
    </div>
  );
};

export default LiveEvents;
