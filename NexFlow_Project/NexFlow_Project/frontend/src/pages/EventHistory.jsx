import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getEvents } from '../services/api';
import Table from '../components/Table';
import Loader from '../components/Loader';
import { 
  FiClock, 
  FiSearch, 
  FiFilter, 
  FiCheckCircle, 
  FiXCircle, 
  FiDownload, 
  FiChevronLeft, 
  FiChevronRight,
  FiChevronUp,
  FiChevronDown
} from 'react-icons/fi';

const EventHistory = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  
  // Sort States
  const [sortKey, setSortKey] = useState('date');
  const [sortDirection, setSortDirection] = useState('desc'); // 'asc' | 'desc'
  
  // Pagination States
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const data = await getEvents();
        setHistory(data);
        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch event history:", err);
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  // 1. Search and status filters
  const filteredHistory = history.filter(item => {
    const matchesSearch = (item.event || "").toLowerCase().includes(search.toLowerCase()) || 
                          (item.id || "").toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || (item.status || "").toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  // 2. Sort execution logic
  const sortedHistory = [...filteredHistory].sort((a, b) => {
    let aVal = a[sortKey];
    let bVal = b[sortKey];

    // Special parsing for Time Saved duration sorts (e.g. converting "4.5m" or "1.5h" to minutes)
    if (sortKey === 'timeSaved') {
      const parseDuration = (val) => {
        if (!val || val === '0m') return 0;
        if (val.includes('h')) {
          return parseFloat(val.replace('h', '')) * 60;
        }
        return parseFloat(val.replace('m', ''));
      };
      aVal = parseDuration(aVal);
      bVal = parseDuration(bVal);
    }

    if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  // 3. Pagination slice calculations
  const totalPages = Math.ceil(sortedHistory.length / itemsPerPage);
  const paginatedHistory = sortedHistory.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortKey(key);
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
    setCurrentPage(1); // Reset page on sort change
  };

  // Client-side CSV Exporter
  const handleExportCSV = () => {
    if (filteredHistory.length === 0) return;

    // Headers
    const headers = ['Event ID', 'Event Name', 'Date', 'Status', 'Time Saved'];
    
    // Rows parsing
    const rows = filteredHistory.map(item => [
      item.id,
      `"${(item.event || '').replace(/"/g, '""')}"`, // Quote CSV escape strings
      item.date,
      item.status.toUpperCase(),
      item.timeSaved
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(e => e.join(','))
    ].join('\n');

    // Trigger local download link
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'nexflow_event_history.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Columns header sorting widgets wrapper
  const renderSortHeader = (label, key) => {
    const isCurrent = sortKey === key;
    return (
      <button 
        onClick={() => handleSort(key)}
        className="flex items-center gap-1 hover:text-white transition-colors uppercase tracking-wider font-semibold cursor-pointer"
      >
        <span>{label}</span>
        {isCurrent ? (
          sortDirection === 'asc' ? <FiChevronUp className="h-3 w-3 text-cyber-purple shrink-0" /> : <FiChevronDown className="h-3 w-3 text-cyber-purple shrink-0" />
        ) : (
          <FiChevronDown className="h-3 w-3 text-slate-600 opacity-50 shrink-0" />
        )}
      </button>
    );
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-20 bg-white/5 rounded-2xl w-full animate-pulse" />
        <Loader type="skeleton-table" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Search, Filter & Export CSV action bar */}
      <div className="glass p-5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <span className="absolute inset-y-0 left-3.5 flex items-center text-slate-400">
            <FiSearch className="h-4 w-4" />
          </span>
          <input
            type="text"
            placeholder="Search events by name or ID..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1); // Reset page on query change
            }}
            className="w-full rounded-xl border border-white/5 bg-white/5 py-2.5 pl-10 pr-4 text-xs text-slate-200 placeholder-slate-400 outline-none hover:border-white/10 focus:border-cyber-purple focus:bg-white/[0.07] focus:ring-1 focus:ring-cyber-purple transition-all"
          />
        </div>

        {/* Filters and Actions */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Status Filter */}
          <div className="flex items-center gap-2 bg-white/5 border border-white/5 rounded-xl px-3 py-1.5">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1">
              <FiFilter className="h-3.5 w-3.5" /> Status:
            </span>
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-transparent text-xs font-bold text-slate-200 outline-none cursor-pointer"
            >
              <option value="all" className="bg-[#0d0e19]">All Runs</option>
              <option value="success" className="bg-[#0d0e19]">Success</option>
              <option value="failed" className="bg-[#0d0e19]">Failed</option>
            </select>
          </div>

          {/* Export CSV Button */}
          <button
            onClick={handleExportCSV}
            disabled={filteredHistory.length === 0}
            className="flex items-center gap-2 rounded-xl bg-white/5 border border-white/5 px-4 py-2.5 text-xs font-bold text-slate-300 hover:bg-white/10 active:scale-[0.98] disabled:opacity-40 disabled:pointer-events-none transition-all cursor-pointer"
          >
            <FiDownload className="h-4 w-4" />
            Export CSV
          </button>
        </div>
      </div>

      {/* History Logs Table Card */}
      <div className="glass rounded-2xl overflow-hidden border border-white/5">
        <Table
          headers={[
            renderSortHeader("Event ID", "id"),
            renderSortHeader("Pipeline Execution Run", "event"),
            renderSortHeader("Date & Time", "date"),
            renderSortHeader("Audit Status", "status"),
            renderSortHeader("Time Saved", "timeSaved")
          ]}
          data={paginatedHistory}
          renderRow={(item) => (
            <tr key={item.id} className="hover:bg-white/[0.01] transition-colors border-b border-white/5 last:border-0">
              <td className="px-6 py-4 font-mono text-[10px] text-slate-500">[{item.id}]</td>
              <td className="px-6 py-4 font-bold text-slate-200 max-w-xs truncate">{item.event}</td>
              <td className="px-6 py-4 text-xs text-slate-400 font-semibold">{item.date}</td>
              <td className="px-6 py-4">
                <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider border ${
                  item.status === 'success' 
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                    : 'bg-rose-500/10 text-rose-400 border-red-500/20'
                }`}>
                  <span className={`h-1 w-1 rounded-full ${item.status === 'success' ? 'bg-emerald-400' : 'bg-rose-400'}`} />
                  {item.status}
                </span>
              </td>
              <td className="px-6 py-4 font-bold text-xs text-cyber-cyan">{item.timeSaved}</td>
            </tr>
          )}
        />

        {/* Pagination Card Footer */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-white/5 px-6 py-4 bg-white/[0.01] text-xs font-semibold text-slate-400">
            <p>
              Showing <span className="text-slate-200">{(currentPage - 1) * itemsPerPage + 1}</span> to{' '}
              <span className="text-slate-200">{Math.min(currentPage * itemsPerPage, sortedHistory.length)}</span> of{' '}
              <span className="text-slate-200">{sortedHistory.length}</span> records
            </p>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="p-1.5 rounded-lg border border-white/5 bg-white/5 text-slate-300 hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
              >
                <FiChevronLeft className="h-4 w-4" />
              </button>
              
              <span className="font-mono text-slate-300 font-bold px-1.5">
                {currentPage} / {totalPages}
              </span>

              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="p-1.5 rounded-lg border border-white/5 bg-white/5 text-slate-300 hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
              >
                <FiChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EventHistory;
