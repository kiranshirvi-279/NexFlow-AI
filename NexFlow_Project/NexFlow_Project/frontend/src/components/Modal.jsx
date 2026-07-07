import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX } from 'react-icons/fi';

const Modal = ({ isOpen, onClose, title, children, footer }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          {/* Backdrop Click */}
          <div className="absolute inset-0" onClick={onClose} />

          {/* Modal Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="glass max-w-lg w-full rounded-2xl p-6 relative z-10 overflow-hidden bg-[#0d0e19]"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4 border-b border-white/5 pb-4">
              <h4 className="text-base font-bold text-white mt-1">{title}</h4>
              <button
                onClick={onClose}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-white/5 hover:text-white transition-all cursor-pointer"
              >
                <FiX className="h-5 w-5" />
              </button>
            </div>

            {/* Content Body */}
            <div className="my-4">
              {children}
            </div>

            {/* Footer */}
            {footer && (
              <div className="flex gap-3 justify-end border-t border-white/5 pt-4 mt-6">
                {footer}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
