import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiActivity, FiSearch, FiBell, FiSettings, FiLogOut } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ onSearchClick, onNotificationClick, user, onLogout }) => {
  const { timeSaved } = useAuth();
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);

  return (
    <header className="relative z-30 flex h-16 w-full items-center justify-between px-6 border-b border-white/5 bg-[#080912]/80 backdrop-blur-md">
      {/* Left Side: Logo & Company Name */}
      <div className="flex items-center gap-6">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-cyber-purple to-cyber-blue shadow-lg shadow-cyber-purple/20">
            <FiActivity className="h-4.5 w-4.5 text-white" />
          </div>
          <span className="font-extrabold text-base tracking-wide bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            NexFlow <span className="text-cyber-purple font-semibold">AI</span>
          </span>
        </Link>
        
        <div className="h-4 w-[1px] bg-white/10 hidden sm:block" />
        
        <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors cursor-pointer bg-white/5 border border-white/5 px-2.5 py-1 rounded-lg">
          <span className="h-1.5 w-1.5 rounded-full bg-cyber-cyan" />
          <span>nexflow-production</span>
        </div>
      </div>

      {/* Center: Search Field Trigger */}
      <div className="flex-1 max-w-md mx-6 hidden md:block">
        <button 
          onClick={onSearchClick}
          className="w-full flex items-center justify-between rounded-xl border border-white/5 bg-white/5 py-2 px-3.5 text-xs text-slate-400 hover:border-white/10 hover:bg-white/[0.07] transition-all cursor-pointer text-left"
        >
          <div className="flex items-center gap-2.5">
            <FiSearch className="h-4 w-4" />
            <span>Search or command...</span>
          </div>
          <kbd className="hidden sm:flex items-center gap-0.5 rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[9px] text-slate-500 font-bold uppercase">
            Ctrl K
          </kbd>
        </button>
      </div>

      {/* Right Side: Actions & Profile */}
      <div className="flex items-center gap-4">
        {/* Global Live Ticker */}
        <div className="hidden lg:flex items-center gap-2 rounded-xl bg-cyber-cyan/10 px-3 py-1.5 text-[10px] font-bold text-cyber-cyan border border-cyber-cyan/20">
          <span>LIVE SAVINGS:</span>
          <span className="font-mono text-xs">{timeSaved.hours}h {timeSaved.minutes}m {timeSaved.seconds}s</span>
        </div>

        <div className="hidden lg:flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-400 border border-emerald-500/10">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Live
        </div>

        <button 
          onClick={onSearchClick}
          className="md:hidden rounded-xl border border-white/5 bg-white/5 p-2.5 text-slate-400 hover:border-white/10 hover:text-white transition-all cursor-pointer"
        >
          <FiSearch className="h-4 w-4" />
        </button>

        <div className="relative">
          <button 
            onClick={() => setShowNotifDropdown(prev => !prev)}
            className="relative rounded-xl border border-white/5 bg-white/5 p-2.5 text-slate-400 hover:border-white/10 hover:text-white transition-all cursor-pointer"
          >
            <FiBell className="h-4 w-4" />
            <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-cyber-purple" />
          </button>

          <AnimatePresence>
            {showNotifDropdown && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowNotifDropdown(false)} />
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 z-20 w-72 rounded-2xl border border-white/10 bg-[#0d0e19] p-1.5 shadow-2xl overflow-hidden"
                >
                  <div className="px-3 py-2.5 border-b border-white/5">
                    <h5 className="text-[10px] text-slate-500 uppercase tracking-wider font-extrabold">Replica Alerts Feed</h5>
                  </div>
                  <div className="p-1 space-y-1 max-h-[220px] overflow-y-auto">
                    <div className="rounded-xl bg-white/5 p-2.5 border border-white/5">
                      <p className="text-[10px] font-bold text-red-400 uppercase">Agent failed</p>
                      <p className="text-xs text-slate-300 mt-0.5 leading-snug">HR Agent node database write timed out.</p>
                      <p className="text-[9px] text-slate-500 mt-1">10 mins ago</p>
                    </div>
                    <div className="rounded-xl bg-white/5 p-2.5 border border-white/5">
                      <p className="text-[10px] font-bold text-amber-400 uppercase">human review needed</p>
                      <p className="text-xs text-slate-300 mt-0.5 leading-snug">Globex Corp payout requires supervisor verification.</p>
                      <p className="text-[9px] text-slate-500 mt-1">24 mins ago</p>
                    </div>
                    <div className="rounded-xl bg-white/5 p-2.5 border border-white/5">
                      <p className="text-[10px] font-bold text-emerald-400 uppercase">replica sync</p>
                      <p className="text-xs text-slate-300 mt-0.5 leading-snug">Warehouse stocks compression synced successfully.</p>
                      <p className="text-[9px] text-slate-500 mt-1">45 mins ago</p>
                    </div>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        <div className="h-6 w-[1px] bg-white/5" />

        <div className="relative">
          <button 
            onClick={() => setShowProfileDropdown(prev => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800 border border-white/10 text-sm font-semibold text-white hover:border-cyber-purple transition-all cursor-pointer overflow-hidden"
          >
            {user?.name?.[0] || 'V'}
          </button>

          <AnimatePresence>
            {showProfileDropdown && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowProfileDropdown(false)} />
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 z-20 w-52 rounded-2xl border border-white/10 bg-[#0d0e19] p-1.5 shadow-2xl overflow-hidden"
                >
                  <div className="px-3 py-2.5 border-b border-white/5">
                    <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">User Role</p>
                    <p className="text-xs font-bold text-slate-200 mt-0.5 truncate">{user?.name || 'Vivaswath'}</p>
                    <p className="text-[10px] text-slate-400 truncate">{user?.email || 'admin@nexflow.ai'}</p>
                  </div>
                  <div className="p-1 space-y-0.5">
                    <Link 
                      to="/settings" 
                      onClick={() => setShowProfileDropdown(false)}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-bold text-slate-400 hover:bg-white/5 hover:text-white transition-colors"
                    >
                      <FiSettings className="h-4 w-4" />
                      Settings Configuration
                    </Link>
                    <button
                      onClick={() => {
                        setShowProfileDropdown(false);
                        onLogout();
                      }}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-bold text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors cursor-pointer"
                    >
                      <FiLogOut className="h-4 w-4" />
                      Sign Out
                    </button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
