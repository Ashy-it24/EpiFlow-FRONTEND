import { useState } from 'react';
import StatusBadge from './StatusBadge';
import { overrideHours } from '../utils/api';

const COMPLEXITY_STYLES = {
  Simple: 'bg-green-50 text-green-700 border-green-200',
  Medium: 'bg-blue-50 text-blue-700 border-blue-200',
  Complex: 'bg-amber-50 text-amber-700 border-amber-200',
  Critical: 'bg-red-50 text-red-700 border-red-200',
};

const STATUS_BORDER = {
  'Not Started': 'border-l-gray-400',
  'In Progress': 'border-l-blue-500',
  DRC: 'border-l-amber-500',
  LVS: 'border-l-orange-500',
  Review: 'border-l-purple-500',
  Completed: 'border-l-green-500',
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
      className={`bg-white rounded-xl border border-gray-200 shadow-sm p-4 hover:shadow-md transition-all duration-200 border-l-4 ${STATUS_BORDER[block.currentStage] || 'border-l-gray-300'}`}
    >
      {/* Rejected banner */}
      {block.lastRejection && (
        <div className="mb-3 -mt-1 px-3 py-2 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700 font-medium">
          <span className="font-bold">Rejected:</span>{' '}
          {block.lastRejection.comment || 'No comment provided'}
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-bold text-gray-900 text-sm leading-tight">
          {block.blockName}
        </h3>
        <StatusBadge status={block.currentStage} />
      </div>

      {/* Tags row */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-[10px] font-medium rounded-full border border-gray-200">
          {block.blockType}
        </span>
        <span className="px-2 py-0.5 text-gray-500 text-[10px] font-medium">
          {block.techNode}
        </span>
        <span
          className={`px-2 py-0.5 text-[10px] font-semibold rounded-full border ${COMPLEXITY_STYLES[block.complexity] || ''}`}
        >
          {block.complexity}
        </span>
      </div>

      {/* Hours */}
      <div className="flex items-center gap-2 mb-3 text-xs text-gray-500">
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        {editingHours ? (
          <span className="flex items-center gap-1">
            <input
              type="number"
              value={hoursInput}
              onChange={(e) => setHoursInput(e.target.value)}
              className="w-14 px-1.5 py-0.5 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-blue-400"
              placeholder={String(hours)}
            />
            <button
              onClick={handleOverride}
              disabled={saving}
              className="text-blue-600 hover:text-blue-800 font-medium cursor-pointer disabled:opacity-50"
            >
              {saving ? '...' : '✓'}
            </button>
            <button
              onClick={() => setEditingHours(false)}
              className="text-gray-400 hover:text-gray-600 cursor-pointer"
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
                className="text-blue-500 hover:underline cursor-pointer ml-1"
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
          <div className="flex items-center gap-1.5 text-xs text-gray-600">
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center text-white text-[8px] font-bold">
              {block.assignedTo.displayName?.[0] || '?'}
            </div>
            <span className="font-medium">{block.assignedTo.displayName}</span>
          </div>
        ) : (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-red-50 text-red-600 border border-red-200">
            Unassigned
          </span>
        )}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-100">
        {isManager && (
          <button
            onClick={() => onAssign?.(block)}
            className="text-[11px] font-medium text-blue-600 hover:bg-blue-50 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
          >
            Assign
          </button>
        )}
        {!isManager && (showAdvance || showSubmitReview) && (
          <button
            onClick={() => onAdvance?.(block)}
            className="text-[11px] font-medium text-white bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded-lg transition-colors cursor-pointer"
          >
            {showSubmitReview ? 'Submit for Review' : advanceLabel}
          </button>
        )}
        <button
          onClick={() => onViewHistory?.(block._id)}
          className="text-[11px] font-medium text-gray-500 hover:bg-gray-100 px-2.5 py-1 rounded-lg transition-colors cursor-pointer ml-auto"
        >
          History
        </button>
      </div>
    </div>
  );
}
