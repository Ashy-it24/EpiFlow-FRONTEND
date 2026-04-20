import { useState } from 'react';
import { approveBlock, rejectBlock } from '../utils/api';
import { timeAgo } from '../utils/api';

export default function ApprovalPanel({ approvals = [], onAction }) {
  const [rejectingId, setRejectingId] = useState(null);
  const [comment, setComment] = useState('');
  const [loadingId, setLoadingId] = useState(null);

  const handleApprove = async (approval) => {
    setLoadingId(approval._id);
    try {
      await approveBlock(approval._id);
      onAction?.();
    } catch {
      // silent
    } finally {
      setLoadingId(null);
    }
  };

  const handleReject = async (approval) => {
    if (!comment.trim()) return;
    setLoadingId(approval._id);
    try {
      await rejectBlock(approval._id, comment);
      setRejectingId(null);
      setComment('');
      onAction?.();
    } catch {
      // silent
    } finally {
      setLoadingId(null);
    }
  };

  if (approvals.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
        <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-green-100 flex items-center justify-center">
          <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <p className="text-sm font-medium text-gray-500">No pending approvals</p>
        <p className="text-xs text-gray-400 mt-1">You&apos;re all caught up!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {approvals.map((approval) => {
        const isRejecting = rejectingId === approval._id;
        const isLoading = loadingId === approval._id;
        return (
          <div
            key={approval._id}
            className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <h4 className="font-bold text-gray-900 text-sm">
                  {approval.block?.blockName || 'Unknown Block'}
                </h4>
                <p className="text-xs text-gray-500 mt-0.5">
                  Submitted by{' '}
                  <span className="font-medium text-gray-700">
                    {approval.requestedBy?.displayName || 'Unknown'}
                  </span>
                </p>
              </div>
              <span className="text-[10px] text-gray-400">
                {timeAgo(approval.createdAt)}
              </span>
            </div>

            {isRejecting ? (
              <div className="mt-3 space-y-2">
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Rejection reason (required)..."
                  className="w-full px-3 py-2 border border-red-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-300 resize-none bg-red-50"
                  rows={2}
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => handleReject(approval)}
                    disabled={!comment.trim() || isLoading}
                    className="px-3 py-1.5 text-xs font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? 'Rejecting…' : 'Confirm Reject'}
                  </button>
                  <button
                    onClick={() => {
                      setRejectingId(null);
                      setComment('');
                    }}
                    className="px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => handleApprove(approval)}
                  disabled={isLoading}
                  className="flex-1 px-3 py-2 text-xs font-medium text-white bg-green-600 hover:bg-green-700 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                >
                  {isLoading ? 'Approving…' : '✓ Approve'}
                </button>
                <button
                  onClick={() => setRejectingId(approval._id)}
                  disabled={isLoading}
                  className="flex-1 px-3 py-2 text-xs font-medium text-white bg-red-500 hover:bg-red-600 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                >
                  ✕ Reject
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
