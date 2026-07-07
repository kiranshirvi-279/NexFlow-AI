import React from 'react';
import { motion } from 'framer-motion';
import { FiX, FiBell, FiAlertTriangle, FiCheckCircle, FiInfo } from 'react-icons/fi';

const NotificationDrawer = ({ isOpen, onClose }) => {
  const alerts = [
    {
      id: 1,
      title: 'High Deviation Warning',
      description: 'Sentinel flagged transaction of $8,500.00 for user #0821.',
      time: '12m ago',
      type: 'warning',
    },
    {
      id: 2,
      title: 'Database replica timed out',
      description: 'Insertion replication failed for connection pool replica-1.',
      time: '24m ago',
      type: 'error',
    },
    {
      id: 3,
      title: 'Campaign Content Generated',
      description: 'Marketing writer compiled draft hooks for Summer Launch campaign.',
      time: '1h ago',
      type: 'success',
    },
    {
      id: 4,
      title: 'RAG Ingestion Synced',
      description: 'Ingestion batch #4012 parsed; 45 document vectors indexed.',
      time: '2h ago',
      type: 'info',
    }
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end overflow-hidden">
      {/* Backdrop overlay */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      {/* Drawer Panel */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 220 }}
        className="relative z-10 w-full max-w-sm border-l border-white/5 bg-[#0a0b12]/90 backdrop-blur-md h-full flex flex-col justify-between shadow-2xl"
      >
        {/* Header section */}
        <div className="flex h-20 items-center justify-between px-6 border-b border-white/5 bg-[#0d0e19]/40">
          <div className="flex items-center gap-2.5">
            <FiBell className="h-4.5 w-4.5 text-cyber-purple" />
            <h3 className="text-sm font-bold text-white">System Notifications</h3>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/5 hover:text-white transition-all cursor-pointer"
          >
            <FiX className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {alerts.map((alert) => {
            return (
              <div
                key={alert.id}
                className="group flex gap-3.5 p-3.5 rounded-xl border border-white/5 bg-white/5 hover:border-white/10 transition-colors"
              >
                <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                  alert.type === 'error' ? 'bg-red-500/10 text-red-400 border border-red-500/10' :
                  alert.type === 'warning' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/10' :
                  alert.type === 'success' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/10' :
                  'bg-cyber-cyan/10 text-cyber-cyan border border-cyber-cyan/10'
                }`}>
                  {alert.type === 'error' || alert.type === 'warning' ? (
                    <FiAlertTriangle className="h-4.5 w-4.5" />
                  ) : alert.type === 'success' ? (
                    <FiCheckCircle className="h-4.5 w-4.5" />
                  ) : (
                    <FiInfo className="h-4.5 w-4.5" />
                  )}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-xs font-bold text-slate-200 line-clamp-1">{alert.title}</h4>
                    <span className="text-[9px] text-slate-500 font-medium shrink-0">{alert.time}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-normal">{alert.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer controls */}
        <div className="p-4 border-t border-white/5 bg-[#08090f]/60 flex items-center justify-between">
          <button 
            onClick={onClose}
            className="w-full text-center py-2.5 rounded-xl border border-white/5 bg-white/5 text-xs font-bold text-slate-300 hover:bg-white/10 transition-all cursor-pointer"
          >
            Mark all as read
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default NotificationDrawer;
