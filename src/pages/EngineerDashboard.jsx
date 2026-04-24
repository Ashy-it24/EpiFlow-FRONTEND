import { useState, useEffect, useCallback } from 'react';
import Navbar from '../components/Navbar';
import StatCard from '../components/StatCard';
import BlockCard from '../components/BlockCard';
import BlockTimeline from '../components/BlockTimeline';
import StatusBadge from '../components/StatusBadge';
import { useAuth } from '../context/AuthContext';
import { useBlocks } from '../hooks/useBlocks';
import { useSocket } from '../hooks/useSocket';
import { advanceStage } from '../utils/api';

const TABS = ['All', 'Active', 'Completed'];

export default function EngineerDashboard() {
  const { user, logout, demoMode } = useAuth();
  const { blocks, loading, refetch: refetchBlocks } = useBlocks();
  const { socket } = useSocket();

  const [activeTab, setActiveTab] = useState('All');
  const [timelineBlockId, setTimelineBlockId] = useState(null);
  const [toasts, setToasts] = useState([]);

  // Toast system
  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4000);
  }, []);

  // Socket events
  useEffect(() => {
    if (!socket) return;
    const onStatusUpdated = () => refetchBlocks();
    const onApprovalResolved = (data) => {
      refetchBlocks();
      if (data?.action === 'rejected') {
        addToast(
          `Block "${data?.blockName || ''}" was rejected: ${data?.comment || ''}`,
          'error'
        );
      } else if (data?.action === 'approved') {
        addToast(`Block "${data?.blockName || ''}" completed!`, 'success');
      }
    };

    socket.on('block:statusUpdated', onStatusUpdated);
    socket.on('approval:resolved', onApprovalResolved);
    return () => {
      socket.off('block:statusUpdated', onStatusUpdated);
      socket.off('approval:resolved', onApprovalResolved);
    };
  }, [socket, refetchBlocks, addToast]);

  // My blocks
  const myBlocks = blocks.filter(
    (b) => b.assignedTo?._id === user?._id || b.assignedTo === user?._id
  );
  const activeBlocks = myBlocks.filter((b) => b.currentStage !== 'Completed');
  const completedBlocks = myBlocks.filter((b) => b.currentStage === 'Completed');
  const totalHours = myBlocks.reduce(
    (sum, b) => sum + (b.actualHours ?? b.estimatedHours ?? 0),
    0
  );

  const filteredBlocks =
    activeTab === 'Active'
      ? activeBlocks
      : activeTab === 'Completed'
        ? completedBlocks
        : myBlocks;

  const handleAdvance = async (block) => {
    if (!demoMode) await advanceStage(block._id);
    refetchBlocks();
    addToast(`"${block.blockName}" stage advanced`, 'success');
  };

  const TOAST_COLORS = {
    success: 'bg-emerald-600',
    warning: 'bg-amber-500',
    info: 'bg-blue-600',
    error: 'bg-red-600',
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar user={user} onLogout={logout} />

      <main className="max-w-[1200px] mx-auto px-6 py-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <StatCard
            label="My Active Blocks"
            value={activeBlocks.length}
            color="text-blue-400"
          />
          <StatCard
            label="Completed"
            value={completedBlocks.length}
            color="text-emerald-400"
          />
          <StatCard
            label="Hours Logged"
            value={totalHours}
            color="text-amber-400"
          />
        </div>

        {/* My Blocks */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-400" />
              My Assignments
            </h2>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mb-4 bg-slate-800/60 rounded-xl p-1 w-fit border border-white/5">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                  activeTab === tab
                    ? 'bg-slate-700 text-white shadow-sm'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {tab}
                {tab === 'Active' && (
                  <span className="ml-1.5 text-[10px] px-1.5 py-0.5 rounded-full bg-blue-500/20 text-blue-400">
                    {activeBlocks.length}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Block grid */}
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : filteredBlocks.length === 0 ? (
            <div className="bg-slate-900/50 rounded-xl border border-white/5 p-12 text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-slate-800 flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-slate-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                  />
                </svg>
              </div>
              <p className="text-sm font-medium text-slate-500">
                No blocks in this view
              </p>
              <p className="text-xs text-slate-600 mt-1">
                {activeTab === 'Active'
                  ? 'All your blocks are completed!'
                  : activeTab === 'Completed'
                    ? 'No blocks completed yet.'
                    : 'No blocks assigned to you yet.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredBlocks.map((block) => (
                <BlockCard
                  key={block._id}
                  block={block}
                  isManager={false}
                  onAdvance={handleAdvance}
                  onViewHistory={(id) => setTimelineBlockId(id)}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Timeline Modal */}
      {timelineBlockId && (
        <BlockTimeline
          blockId={timelineBlockId}
          onClose={() => setTimelineBlockId(null)}
        />
      )}

      {/* Toasts */}
      <div className="fixed bottom-6 right-6 z-[100] space-y-2">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`${TOAST_COLORS[toast.type]} text-white text-sm font-medium px-4 py-3 rounded-xl shadow-lg`}
            style={{ animation: 'slideIn 0.3s ease-out' }}
          >
            {toast.message}
          </div>
        ))}
      </div>
    </div>
  );
}
