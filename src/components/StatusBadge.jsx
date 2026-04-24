const STATUS_STYLES = {
  'Not Started': 'bg-slate-700/50 text-slate-400 border border-slate-600/50',
  'In Progress': 'bg-blue-500/15 text-blue-400 border border-blue-500/25',
  DRC: 'bg-amber-500/15 text-amber-400 border border-amber-500/25',
  LVS: 'bg-orange-500/15 text-orange-400 border border-orange-500/25',
  Review: 'bg-purple-500/15 text-purple-400 border border-purple-500/25',
  Completed: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25',
};

export default function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wide ${STATUS_STYLES[status] || 'bg-slate-700/50 text-slate-400 border border-slate-600/50'}`}
    >
      {status}
    </span>
  );
}
