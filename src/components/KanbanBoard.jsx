import BlockCard from './BlockCard';

const STAGES = ['Not Started', 'In Progress', 'DRC', 'LVS', 'Review', 'Completed'];

const COLUMN_ACCENTS = {
  'Not Started': 'border-t-slate-500',
  'In Progress': 'border-t-blue-500',
  DRC: 'border-t-amber-500',
  LVS: 'border-t-orange-500',
  Review: 'border-t-purple-500',
  Completed: 'border-t-emerald-500',
};

const HEADER_TEXT = {
  'Not Started': 'text-slate-400',
  'In Progress': 'text-blue-400',
  DRC: 'text-amber-400',
  LVS: 'text-orange-400',
  Review: 'text-purple-400',
  Completed: 'text-emerald-400',
};

const COUNT_BADGE = {
  'Not Started': 'bg-slate-700/60 text-slate-400',
  'In Progress': 'bg-blue-500/15 text-blue-400',
  DRC: 'bg-amber-500/15 text-amber-400',
  LVS: 'bg-orange-500/15 text-orange-400',
  Review: 'bg-purple-500/15 text-purple-400',
  Completed: 'bg-emerald-500/15 text-emerald-400',
};

export default function KanbanBoard({
  blocks,
  isManager,
  onAssign,
  onAdvance,
  onViewHistory,
}) {
  return (
    <div className="overflow-x-auto pb-4">
      <div className="flex gap-3" style={{ minWidth: '1380px' }}>
        {STAGES.map((stage) => {
          const stageBlocks = blocks.filter((b) => b.currentStage === stage);
          return (
            <div
              key={stage}
              className={`flex-1 min-w-[220px] rounded-xl border border-white/8 bg-slate-900/60 border-t-2 ${COLUMN_ACCENTS[stage]}`}
            >
              {/* Column header */}
              <div className="px-4 py-3">
                <div className="flex items-center justify-between">
                  <h3 className={`text-xs font-bold uppercase tracking-wider ${HEADER_TEXT[stage]}`}>
                    {stage}
                  </h3>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${COUNT_BADGE[stage]}`}>
                    {stageBlocks.length}
                  </span>
                </div>
              </div>

              {/* Cards */}
              <div className="p-3 space-y-3 max-h-[calc(100vh-320px)] overflow-y-auto">
                {stageBlocks.length === 0 ? (
                  <p className="text-xs text-slate-700 text-center py-8 italic">
                    No blocks
                  </p>
                ) : (
                  stageBlocks.map((block) => (
                    <BlockCard
                      key={block._id}
                      block={block}
                      isManager={isManager}
                      onAssign={onAssign}
                      onAdvance={onAdvance}
                      onViewHistory={onViewHistory}
                    />
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
