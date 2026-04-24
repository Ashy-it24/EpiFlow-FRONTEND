import BlockCard from './BlockCard';

const STAGES = ['Not Started', 'In Progress', 'DRC', 'LVS', 'Review', 'Completed'];

const COLUMN_ACCENTS = {
  'Not Started': 'border-t-slate-400',
  'In Progress': 'border-t-blue-500',
  DRC: 'border-t-amber-500',
  LVS: 'border-t-orange-500',
  Review: 'border-t-indigo-500',
  Completed: 'border-t-emerald-500',
};

const HEADER_BG = {
  'Not Started': 'bg-slate-100/80',
  'In Progress': 'bg-blue-50/80',
  DRC: 'bg-amber-50/80',
  LVS: 'bg-orange-50/80',
  Review: 'bg-indigo-50/80',
  Completed: 'bg-emerald-50/80',
};

const HEADER_TEXT = {
  'Not Started': 'text-slate-700',
  'In Progress': 'text-blue-800',
  DRC: 'text-amber-800',
  LVS: 'text-orange-800',
  Review: 'text-indigo-800',
  Completed: 'text-emerald-800',
};

const COUNT_BADGE = {
  'Not Started': 'bg-slate-200/80 text-slate-700',
  'In Progress': 'bg-blue-200/80 text-blue-800',
  DRC: 'bg-amber-200/80 text-amber-800',
  LVS: 'bg-orange-200/80 text-orange-800',
  Review: 'bg-indigo-200/80 text-indigo-800',
  Completed: 'bg-emerald-200/80 text-emerald-800',
};

export default function KanbanBoard({
  blocks,
  isManager,
  onAssign,
  onAdvance,
  onViewHistory,
}) {
  return (
    <div className="overflow-x-auto pb-6 custom-scrollbar">
      <div className="flex gap-5" style={{ minWidth: '1400px' }}>
        {STAGES.map((stage) => {
          const stageBlocks = blocks.filter((b) => b.currentStage === stage);
          return (
            <div
              key={stage}
              className={`flex-1 min-w-[230px] rounded-2xl border border-slate-200/60 bg-white/40 backdrop-blur-md shadow-sm border-t-4 ${COLUMN_ACCENTS[stage]} flex flex-col`}
            >
              {/* Column header */}
              <div
                className={`px-5 py-3.5 rounded-t-xl backdrop-blur-sm border-b border-slate-200/50 ${HEADER_BG[stage]}`}
              >
                <div className="flex items-center justify-between">
                  <h3
                    className={`text-[13px] font-bold uppercase tracking-wider ${HEADER_TEXT[stage]}`}
                  >
                    {stage}
                  </h3>
                  <span
                    className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full shadow-sm ${COUNT_BADGE[stage]}`}
                  >
                    {stageBlocks.length}
                  </span>
                </div>
              </div>

              {/* Cards */}
              <div className="p-3.5 space-y-3.5 flex-1 max-h-[calc(100vh-280px)] overflow-y-auto">
                {stageBlocks.length === 0 ? (
                  <div className="h-full flex items-center justify-center py-10 opacity-60">
                    <div className="text-center">
                      <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-slate-100 flex items-center justify-center">
                        <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" /></svg>
                      </div>
                      <p className="text-xs font-medium text-slate-500">No blocks</p>
                    </div>
                  </div>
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
