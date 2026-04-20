import { useState, useEffect } from 'react';
import { getBlockHistory } from '../utils/api';
import { timeAgo } from '../utils/api';
import { MOCK_HISTORY } from '../utils/mockData';
import { useAuth } from '../context/AuthContext';

export default function BlockTimeline({ blockId, onClose }) {
  const { demoMode } = useAuth();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (demoMode) {
      setHistory(MOCK_HISTORY);
      setLoading(false);
      return;
    }
    getBlockHistory(blockId)
      .then((data) => setHistory(Array.isArray(data) ? data : []))
      .catch(() => setHistory([]))
      .finally(() => setLoading(false));
  }, [blockId, demoMode]);

  const getEntryStyle = (entry) => {
    if (entry.action === 'rejected' || entry.toStage === 'Rejected')
      return { dot: 'bg-red-500', line: 'border-red-200', bg: 'bg-red-50' };
    if (entry.action === 'approved' || entry.toStage === 'Completed')
      return { dot: 'bg-green-500', line: 'border-green-200', bg: 'bg-green-50' };
    return { dot: 'bg-blue-500', line: 'border-blue-200', bg: 'bg-white' };
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 max-h-[80vh] flex flex-col animate-in"
        onClick={(e) => e.stopPropagation()}
        style={{ animation: 'modalIn 0.2s ease-out' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-bold text-gray-900 text-lg">Block Timeline</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Timeline */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : history.length === 0 ? (
            <p className="text-center text-gray-400 py-12 text-sm">
              No history entries yet
            </p>
          ) : (
            <div className="relative">
              <div className="absolute left-3 top-0 bottom-0 w-px bg-gray-200" />
              {[...history].reverse().map((entry, i) => {
                const style = getEntryStyle(entry);
                return (
                  <div key={i} className="relative pl-10 pb-6 last:pb-0">
                    <div
                      className={`absolute left-1.5 top-1.5 w-3 h-3 rounded-full ring-4 ring-white ${style.dot}`}
                    />
                    <div
                      className={`rounded-lg border p-3 ${style.bg} ${style.line}`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-gray-800">
                          {entry.fromStage} → {entry.toStage}
                        </span>
                        <span className="text-[10px] text-gray-400">
                          {timeAgo(entry.timestamp || entry.createdAt)}
                        </span>
                      </div>
                      {entry.performedBy && (
                        <p className="text-[11px] text-gray-500">
                          by{' '}
                          <span className="font-medium text-gray-700">
                            {entry.performedBy?.displayName || 'System'}
                          </span>
                        </p>
                      )}
                      {entry.comment && (
                        <p className="text-xs text-gray-600 mt-1.5 italic border-l-2 border-gray-300 pl-2">
                          {entry.comment}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
