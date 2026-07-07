import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheck, FiX, FiInfo } from 'react-icons/fi';

const Toast = ({ toasts = [], onClose }) => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className={`pointer-events-auto flex items-center gap-3 rounded-2xl p-4 shadow-2xl border text-sm backdrop-blur-md ${
              toast.type === 'error' 
                ? 'bg-red-950/85 border-red-500/20 text-red-300' 
                : toast.type === 'info' 
                ? 'bg-[#0d0e19]/90 border-cyber-cyan/20 text-cyan-300' 
                : 'bg-emerald-950/85 border-emerald-500/20 text-emerald-300'
            }`}
          >
            <div className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
              toast.type === 'error' ? 'bg-red-500/20' : toast.type === 'info' ? 'bg-cyber-cyan/20' : 'bg-emerald-500/20'
            }`}>
              {toast.type === 'error' ? (
                <FiX className="h-4 w-4" />
              ) : toast.type === 'info' ? (
                <FiInfo className="h-4 w-4" />
              ) : (
                <FiCheck className="h-4 w-4" />
              )}
            </div>
            
            <p className="font-semibold">{toast.message}</p>
            
            {onClose && (
              <button 
                onClick={() => onClose(toast.id)}
                className="ml-auto text-slate-400 hover:text-white cursor-pointer"
              >
                <FiX className="h-3.5 w-3.5" />
              </button>
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default Toast;
