import { useState } from 'react';
import { assignEngineer } from '../utils/api';

export default function AssignEngineerModal({ block, engineers = [], onClose, onAssigned }) {
  const [selected, setSelected] = useState(block.assignedTo?._id || '');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!selected) return;
    setSubmitting(true);
    try {
      await assignEngineer(block._id, selected);
      onAssigned?.();
      onClose();
    } catch {
      // handle silently
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-slate-900 border border-white/10 rounded-2xl shadow-2xl w-full max-w-md mx-4"
        onClick={(e) => e.stopPropagation()}
        style={{ animation: 'modalIn 0.2s ease-out' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/8">
          <div>
            <h2 className="font-bold text-white">Assign Engineer</h2>
            <p className="text-xs text-slate-500 mt-0.5">{block.blockName}</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-800 hover:text-slate-300 transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="px-6 py-5 space-y-4">
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2">
            Select Engineer
          </label>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {engineers.map((eng) => (
              <label
                key={eng._id}
                className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                  selected === eng._id
                    ? 'border-blue-500/50 bg-blue-500/10'
                    : 'border-white/8 hover:bg-slate-800/60 hover:border-white/15'
                }`}
              >
                <input
                  type="radio"
                  name="engineer"
                  value={eng._id}
                  checked={selected === eng._id}
                  onChange={() => setSelected(eng._id)}
                  className="accent-blue-500"
                />
                <div>
                  <p className="text-sm font-medium text-white">
                    {eng.displayName}
                  </p>
                  <p className="text-xs text-slate-500">{eng.email}</p>
                </div>
              </label>
            ))}
            {engineers.length === 0 && (
              <p className="text-sm text-slate-600 text-center py-4">
                No engineers available
              </p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-white/8 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-400 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!selected || submitting}
            className="px-5 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? 'Assigning…' : 'Assign'}
          </button>
        </div>
      </div>
    </div>
  );
}
