import React from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiInfo, FiTrendingUp, FiEdit, FiTrash, FiCheck, FiDollarSign } from 'react-icons/fi';

const ApprovalCard = ({ 
  item, 
  editingId, 
  editVal, 
  setEditVal, 
  onApproveClick, 
  onRejectClick, 
  onStartEdit, 
  onSaveEdit, 
  onCancelEdit 
}) => {
  const isEditing = editingId === item.id;
  const highConfidence = parseFloat(item.confidence) > 90;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="glass rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between border border-white/5 hover:border-white/10 transition-all"
      layout
    >
      <div>
        {/* Card Upper: Customer & Amount Badge */}
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/5 pb-4 mb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-slate-500 font-mono">[{item.id}]</span>
              <h4 className="text-sm font-extrabold text-white flex items-center gap-1.5">
                <FiUser className="h-4 w-4 text-slate-500" />
                {item.customer}
              </h4>
            </div>
            <p className="text-xs text-slate-400 font-semibold">{item.request}</p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Amount</span>
            <span className="text-sm font-extrabold text-cyber-cyan bg-cyber-cyan/10 border border-cyber-cyan/15 rounded-xl px-3 py-1 flex items-center gap-0.5">
              <FiDollarSign className="h-3.5 w-3.5 shrink-0" />
              {item.amount.replace('$', '')}
            </span>
          </div>
        </div>

        {/* Card Middle: Reason & Recommendation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5 text-xs">
          <div className="bg-white/5 rounded-xl p-3 border border-white/5">
            <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Flag Reason</p>
            <p className="text-slate-300 font-medium mt-1 leading-normal">{item.reason}</p>
          </div>

          <div className={`rounded-xl p-3 border ${
            highConfidence 
              ? 'bg-emerald-500/5 border-emerald-500/10' 
              : 'bg-amber-500/5 border-amber-500/10'
          }`}>
            <div className="flex items-center justify-between gap-2 mb-1">
              <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">AI Recommendation</p>
              <span className={`text-[10px] font-bold uppercase tracking-wide flex items-center gap-1 ${
                highConfidence ? 'text-emerald-400' : 'text-amber-400'
              }`}>
                <FiTrendingUp className="h-3.5 w-3.5" />
                {item.confidence}
              </span>
            </div>
            <p className={`font-semibold ${
              highConfidence ? 'text-emerald-400' : 'text-amber-400'
            }`}>
              {item.recommendation}
            </p>
          </div>
        </div>

        {/* Card Lower: Payload Parameters (Editable Area) */}
        {item.details && (
          <div className="mb-6 font-mono text-xs">
            <p className="text-[9px] text-slate-500 uppercase tracking-wider mb-2 font-sans font-bold flex items-center justify-between">
              Workflow Parameters JSON
              {!isEditing && (
                <button 
                  onClick={() => onStartEdit(item.id, item.details)}
                  className="flex items-center gap-1.5 text-cyber-cyan hover:underline cursor-pointer lowercase"
                >
                  <FiEdit className="h-3 w-3" />
                  Modify Payload
                </button>
              )}
            </p>

            {isEditing ? (
              <div className="space-y-3">
                <textarea
                  rows={5}
                  value={editVal}
                  onChange={(e) => setEditVal(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#0d0e18] p-4 text-xs font-mono text-slate-200 outline-none focus:border-cyber-purple focus:ring-1 focus:ring-cyber-purple transition-all"
                />
                <div className="flex justify-end gap-2 font-sans">
                  <button
                    onClick={onCancelEdit}
                    className="rounded-lg bg-white/5 px-3 py-1.5 text-xs font-bold text-slate-400 hover:bg-white/10 hover:text-white transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => onSaveEdit(item.id)}
                    className="rounded-lg bg-cyber-purple px-3 py-1.5 text-xs font-bold text-white hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            ) : (
              <pre className="rounded-xl bg-[#090a10] border border-white/5 p-4 text-slate-300 overflow-x-auto whitespace-pre-wrap leading-relaxed max-h-[140px] select-text">
                {item.details}
              </pre>
            )}
          </div>
        )}
      </div>

      {/* Action Footer Buttons */}
      <div className="flex items-center justify-end gap-3 border-t border-white/5 pt-4">
        {/* Edit Button */}
        {!isEditing && item.details && (
          <button
            onClick={() => onStartEdit(item.id, item.details)}
            className="flex items-center gap-1.5 rounded-xl border border-white/5 bg-white/5 px-4 py-2.5 text-xs font-bold text-slate-300 hover:border-white/10 hover:bg-white/10 transition-all cursor-pointer"
          >
            <FiEdit className="h-4 w-4" />
            Edit
          </button>
        )}

        {/* Reject Button */}
        <button
          onClick={() => onRejectClick(item)}
          className="flex items-center gap-1.5 rounded-xl border border-white/5 bg-white/5 px-4 py-2.5 text-xs font-bold text-slate-300 hover:border-red-500/20 hover:bg-red-500/10 hover:text-red-400 transition-all cursor-pointer"
        >
          <FiTrash className="h-4 w-4" />
          Reject
        </button>

        {/* Approve Button */}
        <button
          onClick={() => onApproveClick(item)}
          className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyber-purple to-cyber-blue px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-cyber-purple/10 hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
        >
          <FiCheck className="h-4 w-4" />
          Approve
        </button>
      </div>
    </motion.div>
  );
};

export default ApprovalCard;
