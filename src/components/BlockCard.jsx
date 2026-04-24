import { useState } from 'react';
import StatusBadge from './StatusBadge';
import { overrideHours } from '../utils/api';

const COMPLEXITY_STYLES = {
  Simple: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Medium: 'bg-blue-50 text-blue-700 border-blue-200',
  Complex: 'bg-amber-50 text-amber-700 border-amber-200',
  Critical: 'bg-rose-50 text-rose-700 border-rose-200',
};

const STATUS_BORDER = {
  'Not Started': 'border-l-slate-400',
  'In Progress': 'border-l-blue-500',
  DRC: 'border-l-amber-500',
  LVS: 'border-l-orange-500',
  Review: 'border-l-indigo-500',
  Completed: 'border-l-emerald-500',
};

export default function BlockCard({
  block,
  isManager,
  onAssign,
  onAdvance,
  onViewHistory,
}) {
  const [editingHours, setEditingHours] = useState(false);
  const [hoursInput, setHoursInput] = useState('');
  const [saving, setSaving] = useState(false);

  const hours =
    block.managerOverrideHours ?? block.estimatedHours ?? '—';

  const handleOverride = async () => {
    if (!hoursInput || isNaN(Number(hoursInput))) return;
    setSaving(true);
    await overrideHours(block._id, Number(hoursInput));
    setEditingHours(false);
    setSaving(false);
  };

  const advanceLabel =
    block.currentStage === 'Review' ? 'Submit for Review' : 'Advance Stage';
  const showAdvance =
    block.currentStage !== 'Completed' && block.currentStage !== 'Review';
  const showSubmitReview = block.currentStage === 'Review';

  return (
    <div
      className={`bg-white rounded-2xl border border-slate-200/60 shadow-sm p-4.5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 border-l-4 ${STATUS_BORDER[block.currentStage] || 'border-l-slate-300'} group`}
    >
      {/* Rejected banner */}
      {block.lastRejection && (
        <div className="mb-4 -mt-1 px-3 py-2 bg-rose-50 border border-rose-100 rounded-xl text-xs text-rose-700 font-medium flex items-start gap-2 shadow-sm">
          <svg className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
          <div>
            <span className="font-bold">Rejected:</span>{' '}
            {block.lastRejection.comment || 'No comment provided'}
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between mb-3.5 gap-2">
        <h3 className="font-bold text-slate-900 text-[15px] leading-snug group-hover:text-blue-700 transition-colors">
          {block.blockName}
        </h3>
        <StatusBadge status={block.currentStage} />
      </div>

      {/* Tags row */}
      <div className="flex flex-wrap gap-2 mb-4">
        <span className="px-2.5 py-1 bg-slate-100/80 text-slate-600 text-[10px] font-semibold rounded-lg border border-slate-200/60 shadow-sm">
          {block.blockType}
        </span>
        <span className="px-2.5 py-1 bg-slate-50 text-slate-500 text-[10px] font-semibold rounded-lg border border-slate-100 shadow-sm">
          {block.techNode}
        </span>
        <span
          className={`px-2.5 py-1 text-[10px] font-bold rounded-lg border shadow-sm ${COMPLEXITY_STYLES[block.complexity] || ''}`}
        >
          {block.complexity}
        </span>
      </div>

      {/* Hours */}
      <div className="flex items-center gap-2 mb-4 text-xs font-medium text-slate-500">
        <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        {editingHours ? (
          <span className="flex items-center gap-1.5">
            <input
              type="number"
              value={hoursInput}
              onChange={(e) => setHoursInput(e.target.value)}
              className="w-16 px-2 py-1 border border-slate-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-sm transition-all"
              placeholder={String(hours)}
            />
            <button
              onClick={handleOverride}
              disabled={saving}
              className="text-blue-600 hover:text-blue-800 font-bold cursor-pointer disabled:opacity-50 bg-blue-50 hover:bg-blue-100 p-1 rounded-md transition-colors"
            >
              {saving ? '...' : '✓'}
            </button>
            <button
              onClick={() => setEditingHours(false)}
              className="text-slate-400 hover:text-slate-600 font-bold cursor-pointer bg-slate-50 hover:bg-slate-100 p-1 rounded-md transition-colors"
            >
              ✕
            </button>
          </span>
        ) : (
          <span className="flex items-center gap-1">
            <span className="text-slate-700">{hours} hrs</span>
            {isManager && (
              <button
                onClick={() => {
                  setHoursInput(String(hours));
                  setEditingHours(true);
                }}
                className="text-[10px] font-semibold text-blue-500 hover:text-blue-700 hover:bg-blue-50 px-1.5 py-0.5 rounded transition-colors cursor-pointer ml-1 opacity-0 group-hover:opacity-100"
              >
                edit
              </button>
            )}
          </span>
        )}
      </div>

      {/* Assigned engineer */}
      <div className="mb-4">
        {block.assignedTo ? (
          <div className="flex items-center gap-2 text-xs text-slate-700">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center text-white text-[10px] font-bold shadow-sm ring-2 ring-white">
              {block.assignedTo.displayName?.[0] || '?'}
            </div>
            <span className="font-semibold">{block.assignedTo.displayName}</span>
          </div>
        ) : (
          <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-bold bg-rose-50 text-rose-600 border border-rose-200 shadow-sm">
            Unassigned
          </span>
        )}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-2 pt-3.5 border-t border-slate-100">
        {isManager && (
          <button
            onClick={() => onAssign?.(block)}
            className="text-[11px] font-semibold text-indigo-600 hover:text-white bg-indigo-50 hover:bg-indigo-600 px-3 py-1.5 rounded-lg transition-all shadow-sm active:scale-95 cursor-pointer"
          >
            Assign
          </button>
        )}
        {!isManager && (showAdvance || showSubmitReview) && (
          <button
            onClick={() => onAdvance?.(block)}
            className="text-[11px] font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 px-4 py-1.5 rounded-lg transition-all shadow-sm shadow-blue-500/20 active:scale-95 cursor-pointer"
          >
            {showSubmitReview ? 'Submit for Review' : advanceLabel}
          </button>
        )}
        <button
          onClick={() => onViewHistory?.(block._id)}
          className="text-[11px] font-semibold text-slate-600 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-lg transition-all shadow-sm active:scale-95 cursor-pointer ml-auto border border-slate-200/60"
        >
          History
        </button>
      </div>
    </div>
  );
}
