import React from 'react';

const Table = ({ headers, data, renderRow, children, footer }) => {
  return (
    <div className="glass rounded-2xl overflow-hidden border border-white/5 bg-[#080912]/30">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-white/5 bg-white/[0.01] text-xs font-semibold uppercase tracking-wider text-slate-400">
              {headers.map((h, i) => (
                <th key={i} className="px-6 py-4">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-xs text-slate-300 font-medium">
            {children ? children : (
              data && data.length > 0 ? (
                data.map((item, idx) => renderRow(item, idx))
              ) : (
                <tr>
                  <td colSpan={headers.length} className="px-6 py-12 text-center text-slate-500">
                    No rows to display.
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>

      {footer && (
        <div className="border-t border-white/5 bg-white/[0.01]">
          {footer}
        </div>
      )}
    </div>
  );
};

export default Table;
