import React from 'react';
import { motion } from 'framer-motion';

const EventCard = ({ event, onInspect }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0 }}
      className="group flex gap-3 p-2 rounded-lg hover:bg-white/[0.03] transition-colors items-start"
    >
      <span className="text-slate-500 select-none font-mono">{event.timestamp}</span>
      <span className={`font-bold select-none uppercase tracking-wider text-[10px] shrink-0 mt-0.5 ${
        event.level === 'error' ? 'text-red-400' :
        event.level === 'warning' ? 'text-amber-400' :
        'text-cyber-cyan'
      }`}>{event.level}</span>
      <span className="text-slate-400 font-medium shrink-0 font-mono">[{event.agentName.split(' ')[0]}]</span>
      <span className="text-slate-300 flex-1 break-all font-mono">{event.message}</span>
      
      {onInspect && (
        <button 
          onClick={() => onInspect(event)}
          className="opacity-0 group-hover:opacity-100 rounded bg-white/5 hover:bg-cyber-purple hover:text-white px-2 py-0.5 text-[10px] text-slate-400 transition-all cursor-pointer font-sans"
        >
          Inspect
        </button>
      )}
    </motion.div>
  );
};

export default EventCard;
