import React from 'react';
import { motion } from 'framer-motion';
import { FiCpu, FiClock, FiCheckSquare, FiPercent, FiTerminal, FiPlay, FiPause, FiRotateCw } from 'react-icons/fi';

const AgentCard = ({ agent, onToggleStatus, onRestart }) => {
  const isRunning = agent.status === 'running';
  const isIdle = agent.status === 'idle';
  const isFailed = agent.status === 'failed';

  return (
    <motion.div
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`glass rounded-2xl p-6 relative overflow-hidden group flex flex-col justify-between border ${
        isRunning ? 'border-emerald-500/10 glow-green' : 
        isFailed ? 'border-red-500/10 glow-red' : 
        'border-white/5'
      }`}
      layout
    >
      {/* Upper info block */}
      <div>
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 text-slate-400 group-hover:text-cyber-purple transition-colors ${
              isRunning ? 'animate-pulse' : ''
            }`}>
              <FiCpu className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">{agent.name}</h4>
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wide">AI Component Node</span>
            </div>
          </div>

          {/* Status Indicators (Green/Yellow/Red) */}
          <div className="flex items-center gap-2">
            <span className={`h-2.5 w-2.5 rounded-full ${
              isRunning ? 'bg-emerald-500 shadow-[0_0_8px_#10b981] animate-ping' : 
              isIdle ? 'bg-amber-500 shadow-[0_0_8px_#f59e0b]' :
              'bg-red-500 shadow-[0_0_8px_#ef4444]'
            }`} />
            <span className={`text-[10px] font-bold uppercase tracking-wider ${
              isRunning ? 'text-emerald-400' :
              isIdle ? 'text-amber-400' :
              'text-red-400'
            }`}>
              {agent.status}
            </span>
          </div>
        </div>

        {/* Current Task Detail */}
        <div className="rounded-xl bg-[#090a10] border border-white/5 p-3.5 mb-5 space-y-1">
          <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Current Task</p>
          <p className="text-xs text-slate-300 font-medium leading-relaxed truncate">
            {agent.currentTask}
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-4 mb-6">
          <div className="flex items-center gap-2">
            <FiClock className="h-4 w-4 text-slate-500" />
            <div>
              <p className="text-[9px] text-slate-500 uppercase tracking-wider font-semibold">Last Run</p>
              <p className="text-xs font-bold text-slate-300">{agent.lastRun}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <FiPercent className="h-4 w-4 text-slate-500" />
            <div>
              <p className="text-[9px] text-slate-500 uppercase tracking-wider font-semibold">Success Rate</p>
              <p className="text-xs font-bold text-slate-300">{agent.successRate}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <FiCheckSquare className="h-4 w-4 text-slate-500" />
            <div>
              <p className="text-[9px] text-slate-500 uppercase tracking-wider font-semibold">Completed Today</p>
              <p className="text-xs font-bold text-slate-300">{agent.completedToday} runs</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <FiTerminal className="h-4 w-4 text-slate-500" />
            <div>
              <p className="text-[9px] text-slate-500 uppercase tracking-wider font-semibold">Response Time</p>
              <p className="text-xs font-bold text-slate-300 font-mono">{agent.responseTime}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex items-center justify-between gap-3 border-t border-white/5 pt-4">
        <span className="text-[9px] text-slate-500 font-mono">ID: {agent.id}</span>
        
        <div className="flex gap-2">
          {/* Cycle Status Button */}
          <button 
            onClick={() => onToggleStatus(agent.id)}
            className={`rounded-lg p-2 text-xs font-bold transition-all cursor-pointer ${
              isRunning 
                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500/20' 
                : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20'
            }`}
            title={isRunning ? 'Pause Agent (Idle)' : 'Start Agent (Running)'}
          >
            {isRunning ? <FiPause className="h-4 w-4" /> : <FiPlay className="h-4 w-4" />}
          </button>

          {/* Rerun / Cycle Error State Trigger */}
          <button 
            onClick={() => onRestart(agent.id)}
            className="rounded-lg p-2 bg-white/5 text-slate-300 border border-white/5 hover:bg-white/10 hover:text-white transition-all cursor-pointer"
            title="Restart Node"
          >
            <FiRotateCw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Top indicator bar for running agents */}
      {isRunning && (
        <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-emerald-500 to-teal-400 animate-pulse" />
      )}
    </motion.div>
  );
};

export default AgentCard;
