import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { getApprovals, approveRequest, rejectRequest } from '../services/api';
import ApprovalCard from '../components/ApprovalCard';
import Toast from '../components/Toast';
import Modal from '../components/Modal';
import Loader from '../components/Loader';
import { FiCheck, FiAlertTriangle, FiDollarSign } from 'react-icons/fi';

const HumanApproval = () => {
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Edit States
  const [editingId, setEditingId] = useState(null);
  const [editVal, setEditVal] = useState('');
  
  // Confirmation Modal States
  const [confirmItem, setConfirmItem] = useState(null);
  const [confirmAction, setConfirmAction] = useState(null); // 'approve' | 'reject'

  // Toast States
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    
    // Clear toast after 3s
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  const fetchApprovals = async (showLoading = true) => {
    if (showLoading) setLoading(true);
    try {
      const data = await getApprovals();
      setQueue(data);
      setLoading(false);
    } catch (err) {
      console.error("Failed to fetch approvals:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApprovals();
  }, []);

  const handleApproveClick = (item) => {
    setConfirmItem(item);
    setConfirmAction('approve');
  };

  const handleRejectClick = (item) => {
    setConfirmItem(item);
    setConfirmAction('reject');
  };

  const handleConfirmAction = async () => {
    if (!confirmItem || !confirmAction) return;

    try {
      if (confirmAction === 'approve') {
        await approveRequest(confirmItem.id);
        addToast(`Approved payout of ${confirmItem.amount} for ${confirmItem.customer}.`, 'success');
      } else {
        await rejectRequest(confirmItem.id);
        addToast(`Aborted transaction request for ${confirmItem.customer}.`, 'error');
      }
      
      // Refresh list from backend
      fetchApprovals(false);
    } catch (err) {
      console.error("Approval confirmation failed:", err);
      addToast("Failed to commit approval choice on server.", "error");
    }

    setConfirmItem(null);
    setConfirmAction(null);
  };

  const handleStartEdit = (id, detailsText) => {
    setEditingId(id);
    setEditVal(detailsText);
  };

  const handleSaveEdit = (id) => {
    setQueue(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, details: editVal };
      }
      return item;
    }));
    setEditingId(null);
    addToast('Workflow parameters updated successfully.', 'info');
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-20 bg-white/5 rounded-2xl w-full animate-pulse" />
        <Loader type="skeleton" />
      </div>
    );
  }

  return (
    <div className="space-y-6 relative min-h-[500px]">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 glass p-6 rounded-2xl">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
            <FiAlertTriangle className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Human Approval Queue</h3>
            <p className="text-xs text-slate-400">Review, modify payloads, and confirm AI-orchestrated transaction blocks</p>
          </div>
        </div>
        <span className="rounded-full bg-white/5 border border-white/5 px-3 py-1.5 text-xs font-bold text-slate-300">
          Queue Size: {queue.length}
        </span>
      </div>

      {/* Approvals Cards Feed Grid */}
      <div className="grid grid-cols-1 gap-6">
        <AnimatePresence mode="popLayout">
          {queue.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-3xl p-16 flex flex-col items-center justify-center text-slate-400 gap-4 border border-dashed border-white/10 bg-white/[0.01]"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-lg shadow-emerald-500/5">
                <FiCheck className="h-8 w-8" />
              </div>
              <div className="text-center">
                <h4 className="text-lg font-bold text-white">Queue Cleared</h4>
                <p className="text-sm text-slate-500 mt-1">No transaction pipelines require human review.</p>
              </div>
            </motion.div>
          ) : (
            queue.map((item) => (
              <ApprovalCard
                key={item.id}
                item={item}
                editingId={editingId}
                editVal={editVal}
                setEditVal={setEditVal}
                onApproveClick={handleApproveClick}
                onRejectClick={handleRejectClick}
                onStartEdit={handleStartEdit}
                onSaveEdit={handleSaveEdit}
                onCancelEdit={() => setEditingId(null)}
              />
            ))
          )}
        </AnimatePresence>
      </div>

      {/* Confirmation Modal Overlay */}
      <Modal
        isOpen={!!confirmItem}
        onClose={() => {
          setConfirmItem(null);
          setConfirmAction(null);
        }}
        title={confirmAction === 'approve' ? "Confirm Pipeline Execution" : "Confirm Abort Action"}
        footer={
          <>
            <button
              onClick={() => {
                setConfirmItem(null);
                setConfirmAction(null);
              }}
              className="rounded-xl border border-white/5 bg-white/5 px-4 py-2 text-xs font-bold text-slate-300 hover:bg-white/10 transition-all cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirmAction}
              className={`rounded-xl px-5 py-2 text-xs font-bold text-white shadow-lg transition-all cursor-pointer ${
                confirmAction === 'approve' 
                  ? 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/20' 
                  : 'bg-rose-600 hover:bg-rose-500 shadow-rose-600/20'
              }`}
            >
              Confirm
            </button>
          </>
        }
      >
        {confirmItem && (
          <div className="space-y-4">
            <p className="text-xs text-slate-300 leading-relaxed">
              Are you sure you want to {confirmAction} this pipeline transaction for <span className="font-bold text-white">{confirmItem.customer}</span>?
            </p>
            <div className="p-3 bg-white/5 border border-white/5 rounded-xl flex items-center justify-between text-xs">
              <span className="text-slate-400 font-semibold">{confirmItem.request}</span>
              <span className="text-emerald-400 font-bold font-mono">{confirmItem.amount}</span>
            </div>
          </div>
        )}
      </Modal>

      {/* Floating Toast Notification alerts */}
      <Toast 
        toasts={toasts} 
        onClose={(id) => setToasts(prev => prev.filter(t => t.id !== id))} 
      />
    </div>
  );
};

export default HumanApproval;
