import { useState, useEffect, useCallback } from 'react';
import Navbar from '../components/Navbar';
import StatCard from '../components/StatCard';
import ApprovalPanel from '../components/ApprovalPanel';
import KanbanBoard from '../components/KanbanBoard';
import CreateBlockModal from '../components/CreateBlockModal';
import AssignEngineerModal from '../components/AssignEngineerModal';
import BlockTimeline from '../components/BlockTimeline';
import { useAuth } from '../context/AuthContext';
import { useBlocks } from '../hooks/useBlocks';
import { useApprovals } from '../hooks/useApprovals';
import { useSocket } from '../hooks/useSocket';
import { getEngineers, advanceStage } from '../utils/api';
import { MOCK_ENGINEERS } from '../utils/mockData';

export default function ManagerDashboard() {
  const { user, logout, demoMode } = useAuth();
  const { blocks, loading, refetch: refetchBlocks } = useBlocks();
  const { approvals, refetch: refetchApprovals } = useApprovals();
  const { socket } = useSocket();

  const [engineers, setEngineers] = useState([]);
  const [showCreate, setShowCreate] = useState(false);
  const [assignBlock, setAssignBlock] = useState(null);
  const [timelineBlockId, setTimelineBlockId] = useState(null);
  const [toasts, setToasts] = useState([]);

  // Fetch engineers
  useEffect(() => {
    if (demoMode) {
      setEngineers(MOCK_ENGINEERS);
      return;
    }
    getEngineers()
      .then((data) => setEngineers(Array.isArray(data) ? data : []))
      .catch(() => {});
  }, [demoMode]);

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
    const onApprovalRequested = (data) => {
      refetchApprovals();
      addToast(`New approval request: ${data?.blockName || 'Block'}`, 'info');
    };
    const onApprovalResolved = () => refetchBlocks();

    socket.on('block:statusUpdated', onStatusUpdated);
    socket.on('approval:requested', onApprovalRequested);
    socket.on('approval:resolved', onApprovalResolved);
    return () => {
      socket.off('block:statusUpdated', onStatusUpdated);
      socket.off('approval:requested', onApprovalRequested);
      socket.off('approval:resolved', onApprovalResolved);
    };
  }, [socket, refetchBlocks, refetchApprovals, addToast]);

  // Stats
  const totalBlocks = blocks.length;
  const completed = blocks.filter((b) => b.currentStage === 'Completed').length;
  const pendingCount = approvals.length;
  const totalHours = blocks.reduce(
    (sum, b) => sum + (b.managerOverrideHours ?? b.estimatedHours ?? 0),
    0
  );

  const handleApprovalAction = () => {
    refetchBlocks();
    refetchApprovals();
  };

  const handleAdvance = async (block) => {
    if (!demoMode) await advanceStage(block._id);
    refetchBlocks();
    addToast(`"${block.blockName}" advanced`, 'success');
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

      <main className="max-w-[1600px] mx-auto px-6 py-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Total Blocks" value={totalBlocks} color="text-blue-400" />
          <StatCard label="Completed" value={completed} color="text-emerald-400" />
          <StatCard
            label="Pending Approvals"
            value={pendingCount}
            color="text-purple-400"
          />
          <StatCard label="Total Est. Hours" value={totalHours} color="text-amber-400" />
        </div>

        {/* Approvals */}
        {pendingCount > 0 && (
          <section>
            <h2 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-purple-400" />
              Pending Approvals
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-purple-500/15 text-purple-400 border border-purple-500/20">
                {pendingCount}
              </span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              <ApprovalPanel
                approvals={approvals}
                onAction={handleApprovalAction}
              />
            </div>
          </section>
        )}

        {/* Kanban */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-400" />
              All Blocks
            </h2>
            <button
              onClick={() => setShowCreate(true)}
              className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white text-sm font-semibold rounded-xl transition-all duration-200 cursor-pointer shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30"
            >
              + Create Block
            </button>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <KanbanBoard
              blocks={blocks}
              isManager={true}
              onAssign={(block) => setAssignBlock(block)}
              onAdvance={handleAdvance}
              onViewHistory={(id) => setTimelineBlockId(id)}
            />
          )}
        </section>
      </main>

      {/* Modals */}
      {showCreate && (
        <CreateBlockModal
          engineers={engineers}
          onClose={() => setShowCreate(false)}
          onCreated={() => {
            refetchBlocks();
            addToast('Block created successfully', 'success');
          }}
        />
      )}

      {assignBlock && (
        <AssignEngineerModal
          block={assignBlock}
          engineers={engineers}
          onClose={() => setAssignBlock(null)}
          onAssigned={() => {
            refetchBlocks();
            addToast('Engineer assigned', 'success');
          }}
        />
      )}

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
