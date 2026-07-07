import React from 'react';
import { motion } from 'framer-motion';

const Loader = ({ type = 'spinner', size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'h-4 w-4 border-2',
    md: 'h-8 w-8 border-2',
    lg: 'h-12 w-12 border-3',
  };

  const currentSize = sizeClasses[size] || sizeClasses.md;

  const skeletonContainer = {
    show: {
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const skeletonItem = {
    show: {
      opacity: [0.25, 0.5, 0.25],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: 'easeInOut'
      }
    }
  };

  if (type === 'full') {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#06070c]/80 backdrop-blur-md">
        <div className="flex flex-col items-center gap-4">
          <div className={`animate-spin rounded-full border-t-transparent border-cyber-purple ${currentSize}`} />
          <p className="text-xs font-semibold text-slate-400 animate-pulse">Loading NexFlow autonomous grid...</p>
        </div>
      </div>
    );
  }

  if (type === 'skeleton') {
    return (
      <motion.div 
        variants={skeletonContainer}
        initial="hidden"
        animate="show"
        className={`space-y-4 ${className}`}
      >
        <motion.div variants={skeletonItem} className="h-4 bg-white/5 rounded-lg w-1/3" />
        <motion.div variants={skeletonItem} className="h-28 bg-white/5 rounded-2xl w-full" />
        <motion.div variants={skeletonItem} className="h-28 bg-white/5 rounded-2xl w-full" />
      </motion.div>
    );
  }

  if (type === 'skeleton-cards') {
    return (
      <motion.div 
        variants={skeletonContainer}
        initial="hidden"
        animate="show"
        className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ${className}`}
      >
        {[0, 1, 2, 3].map((i) => (
          <motion.div 
            key={i}
            variants={skeletonItem} 
            className="h-24 bg-white/5 rounded-2xl border border-white/5 p-6 space-y-3"
          >
            <div className="h-3 bg-white/5 rounded w-1/2" />
            <div className="h-6 bg-white/10 rounded w-1/3" />
          </motion.div>
        ))}
      </motion.div>
    );
  }

  if (type === 'skeleton-table') {
    return (
      <motion.div 
        variants={skeletonContainer}
        initial="hidden"
        animate="show"
        className={`space-y-4 ${className}`}
      >
        <motion.div variants={skeletonItem} className="h-10 bg-white/5 rounded-xl w-full border border-white/5" />
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.div 
            key={i}
            variants={skeletonItem} 
            className="h-12 bg-white/5 rounded-xl w-full border border-white/5 flex items-center justify-between px-6"
          >
            <div className="h-3.5 bg-white/5 rounded w-1/6" />
            <div className="h-3.5 bg-white/5 rounded w-1/3" />
            <div className="h-3.5 bg-white/5 rounded w-1/12" />
            <div className="h-3.5 bg-white/5 rounded w-1/6" />
          </motion.div>
        ))}
      </motion.div>
    );
  }

  if (type === 'dots') {
    return (
      <div className={`flex gap-1.5 justify-center items-center ${className}`}>
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            animate={{ y: [0, -6, 0] }}
            transition={{
              duration: 0.6,
              repeat: Infinity,
              delay: i * 0.15,
              ease: 'easeInOut'
            }}
            className="h-1.5 w-1.5 bg-cyber-purple rounded-full"
          />
        ))}
      </div>
    );
  }

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className={`animate-spin rounded-full border-t-transparent border-cyber-purple ${currentSize}`} />
    </div>
  );
};

export default Loader;
