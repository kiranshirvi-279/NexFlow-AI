import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { FiMail, FiLock, FiActivity, FiAlertCircle } from 'react-icons/fi';

const Login = () => {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@nexflow.ai');
  const [password, setPassword] = useState('password');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    const result = await login(email, password);
    if (result.success) {
      navigate('/');
    } else {
      setError(result.error || 'Authentication failed.');
    }
  };

  return (
    <div className="w-full">
      {/* Brand Icon & Heading */}
      <div className="flex flex-col items-center mb-8 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-cyber-purple to-cyber-blue shadow-lg shadow-cyber-purple/20 mb-4">
          <FiActivity className="h-7 w-7 text-white" />
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-white m-0">Welcome to NexFlow AI</h2>
        <p className="mt-2 text-sm text-slate-400">Autonomous workflow orchestration dashboard</p>
      </div>

      {error && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-5 flex items-center gap-2.5 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400"
        >
          <FiAlertCircle className="h-5 w-5 shrink-0" />
          <span>{error}</span>
        </motion.div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
            Email Address
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-4 flex items-center text-slate-500">
              <FiMail className="h-5 w-5" />
            </span>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g., admin@nexflow.ai"
              className="w-full rounded-xl border border-white/5 bg-white/5 py-3 pl-12 pr-4 text-sm text-slate-200 placeholder-slate-500 outline-none hover:border-white/10 focus:border-cyber-purple focus:bg-white/[0.07] focus:ring-1 focus:ring-cyber-purple transition-all"
              required
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
              Password
            </label>
            <a href="#" className="text-xs text-cyber-cyan hover:underline transition-all">
              Forgot password?
            </a>
          </div>
          <div className="relative">
            <span className="absolute inset-y-0 left-4 flex items-center text-slate-500">
              <FiLock className="h-5 w-5" />
            </span>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-white/5 bg-white/5 py-3 pl-12 pr-4 text-sm text-slate-200 placeholder-slate-500 outline-none hover:border-white/10 focus:border-cyber-purple focus:bg-white/[0.07] focus:ring-1 focus:ring-cyber-purple transition-all"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-cyber-purple to-cyber-blue py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyber-purple/20 hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50 disabled:pointer-events-none cursor-pointer mt-2"
        >
          {loading ? (
            <div className="flex items-center justify-center gap-2">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              <span>Authenticating...</span>
            </div>
          ) : (
            'Access Dashboard'
          )}
        </button>
      </form>

      {/* Footer Info */}
      <div className="mt-8 text-center text-xs text-slate-500 border-t border-white/5 pt-6">
        <p>Demo credentials: <span className="text-slate-400 font-medium">admin@nexflow.ai</span> / <span className="text-slate-400 font-medium">password</span></p>
      </div>
    </div>
  );
};

export default Login;
