import BlockCard from './BlockCard';

const STAGES = ['Not Started', 'In Progress', 'DRC', 'LVS', 'Review', 'Completed'];

const COLUMN_ACCENTS = {
  'Not Started': 'border-t-gray-400',
  'In Progress': 'border-t-blue-500',
  DRC: 'border-t-amber-500',
  LVS: 'border-t-orange-500',
  Review: 'border-t-purple-500',
  Completed: 'border-t-green-500',
};

const HEADER_BG = {
  'Not Started': 'bg-gray-50',
  'In Progress': 'bg-blue-50',
  DRC: 'bg-amber-50',
  LVS: 'bg-orange-50',
  Review: 'bg-purple-50',
  Completed: 'bg-green-50',
};

const HEADER_TEXT = {
  'Not Started': 'text-gray-700',
  'In Progress': 'text-blue-700',
  DRC: 'text-amber-700',
  LVS: 'text-orange-700',
  Review: 'text-purple-700',
  Completed: 'text-green-700',
};

const COUNT_BADGE = {
  'Not Started': 'bg-gray-200 text-gray-600',
  'In Progress': 'bg-blue-200 text-blue-700',
  DRC: 'bg-amber-200 text-amber-700',
  LVS: 'bg-orange-200 text-orange-700',
  Review: 'bg-purple-200 text-purple-700',
  Completed: 'bg-green-200 text-green-700',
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
      <div className="flex gap-4" style={{ minWidth: '1380px' }}>
        {STAGES.map((stage) => {
          const stageBlocks = blocks.filter((b) => b.currentStage === stage);
          return (
            <div
              key={stage}
              className={`flex-1 min-w-[220px] rounded-xl border border-gray-200 bg-gray-50/50 border-t-4 ${COLUMN_ACCENTS[stage]}`}
            >
              {/* Column header */}
              <div
                className={`px-4 py-3 rounded-t-lg ${HEADER_BG[stage]}`}
              >
                <div className="flex items-center justify-between">
                  <h3
                    className={`text-sm font-bold ${HEADER_TEXT[stage]}`}
                  >
                    {stage}
                  </h3>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${COUNT_BADGE[stage]}`}
                  >
                    {stageBlocks.length}
                  </span>
                </div>
              </div>

              {/* Cards */}
              <div className="p-3 space-y-3 max-h-[calc(100vh-320px)] overflow-y-auto">
                {stageBlocks.length === 0 ? (
                  <p className="text-xs text-gray-400 text-center py-8 italic">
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
