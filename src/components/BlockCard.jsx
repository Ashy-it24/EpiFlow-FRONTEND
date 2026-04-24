import { useState } from 'react';
import StatusBadge from './StatusBadge';
import { overrideHours } from '../utils/api';

const COMPLEXITY_STYLES = {
  Simple: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  Medium: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  Complex: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  Critical: 'bg-red-500/10 text-red-400 border-red-500/20',
};

const STATUS_BORDER = {
  'Not Started': 'border-l-slate-500',
  'In Progress': 'border-l-blue-500',
  DRC: 'border-l-amber-500',
  LVS: 'border-l-orange-500',
  Review: 'border-l-purple-500',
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
      className={`bg-slate-800/60 rounded-xl border border-white/8 p-4 hover:border-white/15 hover:bg-slate-800/80 transition-all duration-200 border-l-4 ${STATUS_BORDER[block.currentStage] || 'border-l-slate-600'}`}
    >
      {/* Rejected banner */}
      {block.lastRejection && (
        <div className="mb-3 -mt-1 px-3 py-2 bg-red-500/10 border border-red-500/20 rounded-lg text-xs text-red-400 font-medium">
          <span className="font-bold">Rejected:</span>{' '}
          {block.lastRejection.comment || 'No comment provided'}
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-semibold text-white text-sm leading-tight">
          {block.blockName}
        </h3>
        <StatusBadge status={block.currentStage} />
      </div>

      {/* Tags row */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        <span className="px-2 py-0.5 bg-slate-700/60 text-slate-400 text-[10px] font-medium rounded-full border border-white/5">
          {block.blockType}
        </span>
        <span className="px-2 py-0.5 text-slate-500 text-[10px] font-medium">
          {block.techNode}
        </span>
        <span
          className={`px-2 py-0.5 text-[10px] font-semibold rounded-full border ${COMPLEXITY_STYLES[block.complexity] || ''}`}
        >
          {block.complexity}
        </span>
      </div>

      {/* Hours */}
      <div className="flex items-center gap-2 mb-3 text-xs text-slate-500">
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        {editingHours ? (
          <span className="flex items-center gap-1">
            <input
              type="number"
              value={hoursInput}
              onChange={(e) => setHoursInput(e.target.value)}
              className="w-14 px-1.5 py-0.5 bg-slate-700 border border-white/10 rounded text-xs text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder={String(hours)}
            />
            <button
              onClick={handleOverride}
              disabled={saving}
              className="text-blue-400 hover:text-blue-300 font-medium cursor-pointer disabled:opacity-50"
            >
              {saving ? '...' : '✓'}
            </button>
            <button
              onClick={() => setEditingHours(false)}
              className="text-slate-500 hover:text-slate-300 cursor-pointer"
            >
              ✕
            </button>
          </span>
        ) : (
          <span>
            {hours} hrs{' '}
            {isManager && (
              <button
                onClick={() => {
                  setHoursInput(String(hours));
                  setEditingHours(true);
                }}
                className="text-blue-400 hover:underline cursor-pointer ml-1"
              >
                edit
              </button>
            )}
          </span>
        )}
      </div>

      {/* Assigned engineer */}
      <div className="mb-3">
        {block.assignedTo ? (
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-[8px] font-bold">
              {block.assignedTo.displayName?.[0] || '?'}
            </div>
            <span className="font-medium text-slate-300">{block.assignedTo.displayName}</span>
          </div>
        ) : (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-red-500/10 text-red-400 border border-red-500/20">
            Unassigned
          </span>
        )}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-2 pt-2 border-t border-white/5">
        {isManager && (
          <button
            onClick={() => onAssign?.(block)}
            className="text-[11px] font-medium text-blue-400 hover:bg-blue-500/10 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
          >
            Assign
          </button>
        )}
        {!isManager && (showAdvance || showSubmitReview) && (
          <button
            onClick={() => onAdvance?.(block)}
            className="text-[11px] font-medium text-white bg-blue-600 hover:bg-blue-500 px-3 py-1 rounded-lg transition-colors cursor-pointer"
          >
            {showSubmitReview ? 'Submit for Review' : advanceLabel}
          </button>
        )}
        <button
          onClick={() => onViewHistory?.(block._id)}
          className="text-[11px] font-medium text-slate-500 hover:bg-slate-700/60 hover:text-slate-300 px-2.5 py-1 rounded-lg transition-colors cursor-pointer ml-auto"
        >
          History
        </button>
      </div>
    </div>
  );
}
