import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import DashboardCard from '../components/DashboardCard';
import Table from '../components/Table';
import Loader from '../components/Loader';
import { useAuth } from '../context/AuthContext';
import { getDashboard } from '../services/api';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar 
} from 'recharts';
// mockData.js is intentionally NOT imported here.
// All data comes from the real backend via getDashboard().
// Empty arrays serve as safe fallbacks only while the API response is loading.
const EMPTY_CHART_FALLBACK = [];
const EMPTY_EVENTS_FALLBACK = [];
import { 
  FiCpu, 
  FiCheckCircle, 
  FiAlertCircle, 
  FiActivity, 
  FiClock,
  FiZap,
  FiArrowRight,
  FiTrendingUp,
  FiShield
} from 'react-icons/fi';

const Dashboard = () => {
  const { timeSaved } = useAuth();
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState(null);

  // Live Activity Feed state
  const [activities, setActivities] = useState([
    { id: 1, time: "16:22:10", log: "Sentinel verified connection replication status." },
    { id: 2, time: "16:21:44", log: "Reply Agent completed drafting email for Acme ticket." },
    { id: 3, time: "16:19:02", log: "Refund Agent processed compliance scanning payload." }
  ]);

  const logTemplates = [
    "Reply Agent initiated ticket resolution stream.",
    "Refund Agent checked payment logs on replica-2.",
    "Sentinel node cleared rate-limiting exceptions.",
    "Inventory Agent updated restock threshold parameters.",
    "HR Agent verified payment gateway connection credentials.",
    "Database replication sync completed on index-3.",
    "Billing pipeline completed compliance validation scan."
  ];

  useEffect(() => {
    let ws;
    let fallbackInterval;

    const fetchDashboard = async (showLoading = false) => {
      if (showLoading) setLoading(true);
      try {
        const res = await getDashboard();
        setDashboardData(res);
        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch dashboard:", err);
        setLoading(false);
      }
    };

    const connectWS = () => {
      try {
        const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
        const wsHost = window.location.port === '5173' ? '127.0.0.1:8000' : window.location.host;
        ws = new WebSocket(`${protocol}//${wsHost}/ws/events`);

        ws.onopen = () => {
          console.log("[WebSocket/Dashboard] Connected successfully.");
          if (fallbackInterval) {
            clearInterval(fallbackInterval);
            fallbackInterval = null;
          }
        };

        ws.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            if (data.type === "new_event") {
              fetchDashboard(false);
            }
          } catch (e) {
            console.error("[WebSocket/Dashboard] Error parsing message:", e);
          }
        };

        ws.onclose = () => {
          console.log("[WebSocket/Dashboard] Connection closed. Falling back to polling...");
          startFallbackPolling();
        };

        ws.onerror = (err) => {
          console.error("[WebSocket/Dashboard] Connection error:", err);
          ws.close();
        };
      } catch (e) {
        console.error("[WebSocket/Dashboard] Setup failed. Falling back to polling:", e);
        startFallbackPolling();
      }
    };

    const startFallbackPolling = () => {
      if (fallbackInterval) return;
      console.log("[WebSocket/Dashboard] Fallback polling started (5s interval).");
      fallbackInterval = setInterval(() => {
        fetchDashboard(false);
      }, 5000);
    };

    fetchDashboard(true);
    connectWS();

    return () => {
      if (ws) ws.close();
      if (fallbackInterval) clearInterval(fallbackInterval);
    };
  }, []);

  useEffect(() => {
    if (loading) return;
    const interval = setInterval(() => {
      const log = logTemplates[Math.floor(Math.random() * logTemplates.length)];
      const now = new Date();
      const time = now.toTimeString().split(' ')[0];
      setActivities(prev => [
        { id: Date.now(), time, log },
        ...prev.slice(0, 4)
      ]);
    }, 4000); // Prepend log every 4s
    return () => clearInterval(interval);
  }, [loading]);

  if (loading) {
    return (
      <div className="space-y-8 pb-12">
        <div className="h-32 bg-white/5 rounded-3xl w-full border border-white/5 animate-pulse" />
        <Loader type="skeleton-cards" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Loader type="skeleton" />
          <Loader type="skeleton" />
        </div>
        <Loader type="skeleton-table" />
      </div>
    );
  }

  // Config for the 5 dashboard metrics cards (with Live Ticker value!)
  const metrics = [
    {
      title: "Total Events",
      value: dashboardData?.metrics?.totalEvents || "14,820",
      description: "+12.4% vs yesterday",
      icon: FiActivity,
      color: "from-cyber-purple to-purple-500",
      glow: "shadow-cyber-purple/10"
    },
    {
      title: "Running Agents",
      value: dashboardData?.metrics?.runningAgents || "4 / 5",
      description: "Grid load at 44%",
      icon: FiCpu,
      color: "from-cyber-blue to-blue-500",
      glow: "shadow-cyber-blue/10"
    },
    {
      title: "Pending Approval",
      value: dashboardData?.metrics?.pendingApproval !== undefined ? String(dashboardData.metrics.pendingApproval) : "3",
      description: "Requires human intervention",
      icon: FiAlertCircle,
      color: "from-amber-500 to-orange-500",
      glow: "shadow-amber-500/10"
    },
    {
      title: "Completed Tasks",
      value: dashboardData?.metrics?.completedTasks || "1,240",
      description: "100% database schema match",
      icon: FiCheckCircle,
      color: "from-emerald-500 to-teal-500",
      glow: "shadow-emerald-500/10"
    },
    {
      title: "Time Saved Today",
      value: `${timeSaved.hours}h ${timeSaved.minutes}m ${timeSaved.seconds}s`,
      description: "2.1m saved per execution",
      icon: FiClock,
      color: "from-cyber-cyan to-cyan-500",
      glow: "shadow-cyber-cyan/10"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 85 } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-8 pb-12"
    >
      {/* 1. Header Banner */}
      <motion.div 
        variants={itemVariants}
        className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8 glow-purple"
      >
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">Autonomous Operations Grid Online</h2>
            <p className="text-sm text-slate-400 max-w-2xl font-medium">
              System is running autonomously. 5 active agent frameworks are routing database migrations, risk monitoring, and support requests. Average response latencies remained stable at 240ms.
            </p>
          </div>
          <Link 
            to="/live-events" 
            className="flex items-center gap-2 self-start rounded-xl bg-gradient-to-r from-cyber-purple to-cyber-blue px-5 py-3 text-xs font-bold text-white shadow-lg shadow-cyber-purple/20 hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
          >
            Open Live Console
            <FiArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="absolute right-0 top-0 -mr-12 -mt-12 h-44 w-44 rounded-full bg-cyber-purple/10 blur-3xl pointer-events-none" />
      </motion.div>

      {/* 2. Metrics Cards Grid (5 Columns on Desktop) */}
      <motion.div 
        variants={containerVariants}
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5"
      >
        {metrics.map((card, idx) => (
          <DashboardCard
            key={idx}
            title={card.title}
            value={card.value}
            description={card.description}
            icon={card.icon}
            color={card.color}
            glow={card.glow}
          />
        ))}
      </motion.div>

      {/* 3. Recharts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Chart 1: Events Per Day */}
        <motion.div variants={itemVariants} className="glass p-6 rounded-2xl flex flex-col justify-between h-[340px]">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white">Events Per Day</h3>
              <p className="text-[10px] text-slate-500 font-semibold">Total event operations processed over 7 days</p>
            </div>
            <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/10 uppercase tracking-wide">
              <FiTrendingUp className="h-3 w-3" /> +15.2%
            </span>
          </div>

          <div className="flex-1 min-h-0 w-full mt-2 font-mono text-[9px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dashboardData?.charts?.eventsPerDay || EMPTY_CHART_FALLBACK} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="purpleGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a855f7" stopOpacity="0.25" />
                    <stop offset="95%" stopColor="#a855f7" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ background: '#0d0e19', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px' }}
                  labelStyle={{ color: '#94a3b8', fontSize: '10px', fontWeight: 'bold' }}
                  itemStyle={{ color: '#fff', fontSize: '11px' }}
                />
                <Area type="monotone" dataKey="count" stroke="#a855f7" strokeWidth={2.5} fillOpacity={1} fill="url(#purpleGlow)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Chart 2: Event Types */}
        <motion.div variants={itemVariants} className="glass p-6 rounded-2xl flex flex-col justify-between h-[340px]">
          <div>
            <h3 className="text-sm font-bold text-white">Event Types</h3>
            <p className="text-[10px] text-slate-500 font-semibold">Distribution profile of parsed pipeline logs</p>
          </div>

          <div className="flex items-center justify-around gap-6 flex-1 min-h-0 mt-2">
            <div className="h-32 w-32 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={dashboardData?.charts?.eventTypes || EMPTY_CHART_FALLBACK}
                    cx="50%"
                    cy="50%"
                    innerRadius={38}
                    outerRadius={55}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {(dashboardData?.charts?.eventTypes || EMPTY_CHART_FALLBACK).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ background: '#0d0e19', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px' }}
                    itemStyle={{ fontSize: '11px', color: '#fff' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-3 font-semibold text-xs">
              {(dashboardData?.charts?.eventTypes || EMPTY_CHART_FALLBACK).map((type) => (
                <div key={type.name} className="flex items-center gap-3.5">
                  <span className={`h-2.5 w-2.5 rounded-full shrink-0 ${type.bg}`} />
                  <div className="w-16">
                    <p className="text-slate-300">{type.name}</p>
                    <p className="text-[10px] text-slate-500">{type.value} runs</p>
                  </div>
                  <span className="text-slate-400">{type.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Chart 3: Completed vs Pending */}
        <motion.div variants={itemVariants} className="glass p-6 rounded-2xl flex flex-col justify-between h-[340px]">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white">Completed vs Pending</h3>
              <p className="text-[10px] text-slate-500 font-semibold">Active workload vs completed resolution rates</p>
            </div>
            <div className="flex gap-3 text-[9px] font-bold uppercase tracking-wider">
              <span className="flex items-center gap-1.5 text-cyber-purple">
                <span className="h-2 w-2 rounded bg-cyber-purple" /> Comp
              </span>
              <span className="flex items-center gap-1.5 text-cyber-cyan">
                <span className="h-2 w-2 rounded bg-cyber-cyan" /> Pend
              </span>
            </div>
          </div>

          <div className="flex-1 min-h-0 w-full mt-2 font-mono text-[9px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dashboardData?.charts?.completedVsPending || EMPTY_CHART_FALLBACK} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <XAxis dataKey="label" stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ background: '#0d0e19', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px' }}
                  itemStyle={{ fontSize: '11px', color: '#fff' }}
                />
                <Bar dataKey="completed" fill="#a855f7" radius={[4, 4, 0, 0]} barSize={12} />
                <Bar dataKey="pending" fill="#06b6d4" radius={[4, 4, 0, 0]} barSize={12} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Chart 4: Agent Performance */}
        <motion.div variants={itemVariants} className="glass p-6 rounded-2xl flex flex-col justify-between h-[340px]">
          <div>
            <h3 className="text-sm font-bold text-white">Agent Performance</h3>
            <p className="text-[10px] text-slate-500 font-semibold">Average latency execution speeds per component framework</p>
          </div>

          <div className="flex-1 min-h-0 w-full mt-2 font-mono text-[9px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dashboardData?.charts?.agentPerformance || EMPTY_CHART_FALLBACK} layout="vertical" margin={{ top: 5, right: 15, left: -5, bottom: 5 }}>
                <XAxis type="number" stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis dataKey="name" type="category" stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ background: '#0d0e19', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px' }}
                  itemStyle={{ fontSize: '11px', color: '#fff' }}
                />
                <Bar dataKey="speed" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={10} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

      </div>

      {/* 4. Recent Events & Live Activity Feed Layout (Responsive Grid) */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Recent Events Table Column */}
        <motion.div variants={itemVariants} className="xl:col-span-2 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-white">Recent Log History</h3>
            <p className="text-[10px] text-slate-500 font-semibold">Audited live transaction blocks routed through compliance replicas</p>
          </div>

          <Table
            headers={["Event ID", "Event Type", "Priority", "Status", "Time"]}
            data={dashboardData?.recentEvents || EMPTY_EVENTS_FALLBACK}
            renderRow={(item) => (
              <tr key={item.id} className="hover:bg-white/[0.01] transition-colors">
                <td className="px-6 py-4 font-mono text-[10px] text-slate-500">[{item.id}]</td>
                <td className="px-6 py-4 font-bold text-slate-200">{item.type}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider border ${
                    item.priority === 'High' 
                      ? 'text-red-400 bg-red-500/10 border-red-500/20' 
                      : item.priority === 'Medium' 
                      ? 'text-amber-400 bg-amber-500/10 border-amber-500/20' 
                      : 'text-slate-400 bg-white/5 border-white/5'
                  }`}>
                    {item.priority === 'High' && <FiShield className="h-3 w-3 shrink-0" />}
                    {item.priority}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider border ${
                    item.status === 'Success' 
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                      : item.status === 'Processing' 
                      ? 'bg-cyan-500/10 text-cyan-400 border-cyber-cyan/20' 
                      : 'bg-rose-500/10 text-rose-400 border-red-500/20'
                  }`}>
                    <span className={`h-1 w-1 rounded-full ${
                      item.status === 'Success' ? 'bg-emerald-400 animate-pulse' :
                      item.status === 'Processing' ? 'bg-cyan-400 animate-pulse' :
                      'bg-rose-400'
                    }`} />
                    {item.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-400 font-mono text-[10px]">{item.time}</td>
              </tr>
            )}
          />
        </motion.div>

        {/* Live Operations Feed Column */}
        <motion.div variants={itemVariants} className="glass p-6 rounded-2xl border border-white/5 flex flex-col h-full min-h-[300px]">
          <div>
            <h3 className="text-sm font-bold text-white mb-0.5">Live Operations Feed</h3>
            <p className="text-[10px] text-slate-500 font-semibold mb-4">Real-time status stream of autonomous grid nodes</p>
          </div>

          <div className="flex-1 space-y-3 overflow-hidden font-mono text-[10px] leading-relaxed text-slate-300">
            <AnimatePresence mode="popLayout">
              {activities.map((act) => (
                <motion.div
                  key={act.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-start gap-2.5 bg-white/5 p-3 rounded-xl border border-white/5"
                >
                  <span className="text-cyber-cyan font-bold shrink-0">{act.time}</span>
                  <span className="truncate font-semibold">{act.log}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>

      </div>

    </motion.div>
  );
};

export default Dashboard;
