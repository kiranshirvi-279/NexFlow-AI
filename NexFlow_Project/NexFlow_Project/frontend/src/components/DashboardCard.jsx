import React from 'react';
import { motion } from 'framer-motion';

const DashboardCard = ({ title, value, description, icon: Icon, color, glow }) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 15 },
        show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 85 } }
      }}
      whileHover={{ 
        y: -5, 
        scale: 1.015,
        transition: { duration: 0.2 } 
      }}
      className={`glass rounded-2xl p-6 shadow-lg ${glow} relative overflow-hidden group border border-white/5 hover:border-white/10 transition-all`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-white tracking-tight">{value}</h3>
          <p className="text-xs text-slate-500 mt-1">{description}</p>
        </div>
        <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-tr ${color} text-white shadow-md`}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent via-cyber-purple/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
    </motion.div>
  );
};

export default DashboardCard;
