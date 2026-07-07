import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const Sidebar = ({ collapsed, onToggleCollapse, menuItems, user }) => {
  return (
    <motion.aside 
      animate={{ width: collapsed ? '70px' : '240px' }}
      transition={{ duration: 0.25, ease: 'easeInOut' }}
      className="relative z-20 flex h-full flex-col border-r border-white/5 bg-[#07080f]/80 backdrop-blur-md shrink-0"
    >
      {/* Sidebar Chevron controller */}
      <div className="flex justify-end p-3 border-b border-white/5">
        <button 
          onClick={onToggleCollapse}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-white/5 hover:text-white transition-all cursor-pointer"
          title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          {collapsed ? <FiChevronRight className="h-4.5 w-4.5" /> : <FiChevronLeft className="h-4.5 w-4.5" />}
        </button>
      </div>

      {/* Links Menu list */}
      <motion.nav 
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: { staggerChildren: 0.04 }
          }
        }}
        initial="hidden"
        animate="show"
        className="flex-1 space-y-1 px-2.5 py-4 overflow-y-auto"
      >
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.path}
              variants={{
                hidden: { opacity: 0, x: -10 },
                show: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 120 } }
              }}
            >
              <NavLink
                to={item.path}
                className={({ isActive }) => `
                  group relative flex items-center gap-3.5 rounded-xl px-3 py-3 font-semibold transition-all duration-300
                  ${isActive 
                    ? 'bg-gradient-to-r from-cyber-purple/15 to-cyber-blue/5 text-white border border-cyber-purple/15 shadow-[inset_0_1px_1px_rgba(255,255,255,0.03)]' 
                    : 'text-slate-400 border border-transparent hover:bg-white/5 hover:text-white'
                  }
                `}
              >
                <Icon className="h-4.5 w-4.5 shrink-0" />
                {!collapsed && (
                  <motion.span 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-xs tracking-wide"
                  >
                    {item.name}
                  </motion.span>
                )}
                
                {/* Counter badges */}
                {!collapsed && item.count !== undefined && (
                  <span className="ml-auto flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-cyber-purple/20 px-1 text-[9px] font-bold text-cyber-purple border border-cyber-purple/30">
                    {item.count}
                  </span>
                )}
                {!collapsed && item.badge && (
                  <span className="ml-auto rounded bg-cyan-500/10 px-1.5 py-0.5 text-[8px] font-bold tracking-wider text-cyber-cyan border border-cyber-cyan/20 animate-pulse-slow">
                    {item.badge}
                  </span>
                )}

                {/* Tooltips on collapsed */}
                {collapsed && (
                  <div className="absolute left-16 z-30 scale-0 rounded-lg bg-[#0d0e19] border border-white/10 px-2.5 py-1.5 text-[10px] text-white shadow-xl transition-all duration-200 group-hover:scale-100 whitespace-nowrap">
                    {item.name}
                    {item.count && ` (${item.count})`}
                  </div>
                )}
              </NavLink>
            </motion.div>
          );
        })}
      </motion.nav>

      {/* Bottom Profile Details */}
      <div className="p-3 border-t border-white/5 bg-[#05060a]/50">
        <div className={`flex items-center ${collapsed ? 'justify-center' : 'gap-3'} rounded-xl p-1.5 hover:bg-white/5 transition-colors cursor-pointer`}>
          <div className="h-7 w-7 rounded-lg bg-cyber-purple/20 border border-cyber-purple/20 text-xs font-bold text-cyber-purple flex items-center justify-center shrink-0">
            {user?.name?.[0] || 'V'}
          </div>
          {!collapsed && (
            <div className="flex-1 overflow-hidden">
              <p className="text-xs font-bold text-slate-200 truncate leading-none">{user?.name || 'Vivaswath'}</p>
              <p className="text-[10px] text-slate-500 truncate mt-1">Prod Supervisor</p>
            </div>
          )}
        </div>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
