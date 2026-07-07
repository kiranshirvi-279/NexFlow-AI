import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiSearch, FiLayout, FiRadio, FiCpu, FiCheckSquare, FiClock, FiSettings, FiCornerDownLeft } from 'react-icons/fi';

const CommandSearch = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const commandItems = [
    { category: 'Navigation', name: 'Go to Dashboard', icon: FiLayout, action: () => navigate('/') },
    { category: 'Navigation', name: 'Go to Live Events', icon: FiRadio, action: () => navigate('/live-events') },
    { category: 'Navigation', name: 'Go to Agent Monitor', icon: FiCpu, action: () => navigate('/agent-monitor') },
    { category: 'Navigation', name: 'Go to Human Approval', icon: FiCheckSquare, action: () => navigate('/human-approval') },
    { category: 'Navigation', name: 'Go to Event History', icon: FiClock, action: () => navigate('/event-history') },
    { category: 'Navigation', name: 'Go to Settings', icon: FiSettings, action: () => navigate('/settings') },
  ];

  const filteredCommands = commandItems.filter(item => 
    item.name.toLowerCase().includes(query.toLowerCase()) || 
    item.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % filteredCommands.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + filteredCommands.length) % filteredCommands.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredCommands[selectedIndex]) {
          filteredCommands[selectedIndex].action();
          onClose();
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredCommands, selectedIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 backdrop-blur-md pt-24 px-4">
      {/* Backdrop Click */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Search Card Panel */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: -10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: -10 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-xl rounded-2xl border border-white/10 bg-[#0d0e19] shadow-2xl overflow-hidden"
      >
        {/* Search Input block */}
        <div className="relative border-b border-white/5 px-4 py-4">
          <FiSearch className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Type a command or search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent pl-10 pr-4 text-sm text-slate-200 outline-none placeholder-slate-500"
            autoFocus
          />
        </div>

        {/* Categories / Commands List */}
        <div className="max-h-[300px] overflow-y-auto p-2.5 space-y-1">
          {filteredCommands.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-500">
              No commands found for "{query}"
            </div>
          ) : (
            filteredCommands.map((cmd, idx) => {
              const Icon = cmd.icon;
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={cmd.name}
                  onClick={() => {
                    cmd.action();
                    onClose();
                  }}
                  className={`w-full flex items-center justify-between rounded-xl px-3.5 py-3 text-xs font-semibold transition-all text-left cursor-pointer ${
                    isSelected 
                      ? 'bg-gradient-to-r from-cyber-purple/15 to-cyber-blue/5 text-white border border-cyber-purple/20' 
                      : 'text-slate-400 border border-transparent hover:bg-white/[0.02] hover:text-slate-200'
                  }`}
                  onMouseEnter={() => setSelectedIndex(idx)}
                >
                  <div className="flex items-center gap-3.5">
                    <Icon className={`h-4.5 w-4.5 ${isSelected ? 'text-cyber-purple' : 'text-slate-500'}`} />
                    <span>{cmd.name}</span>
                  </div>
                  
                  {isSelected ? (
                    <span className="flex items-center gap-1 text-[10px] text-cyber-purple font-mono bg-cyber-purple/10 border border-cyber-purple/20 rounded px-1.5 py-0.5">
                      <FiCornerDownLeft className="h-3 w-3" /> enter
                    </span>
                  ) : (
                    <span className="text-[10px] text-slate-600 font-medium uppercase tracking-wider">{cmd.category}</span>
                  )}
                </button>
              );
            })
          )}
        </div>

        {/* Footer shortcuts helper */}
        <div className="flex items-center justify-between border-t border-white/5 bg-[#0a0b12] px-4 py-3 text-[10px] text-slate-500">
          <div className="flex gap-4">
            <span>Use <kbd className="bg-white/5 border border-white/10 px-1 rounded">↑↓</kbd> to navigate</span>
            <span><kbd className="bg-white/5 border border-white/10 px-1 rounded">↵</kbd> to select</span>
          </div>
          <span><kbd className="bg-white/5 border border-white/10 px-1 rounded">ESC</kbd> to close</span>
        </div>
      </motion.div>
    </div>
  );
};

export default CommandSearch;
