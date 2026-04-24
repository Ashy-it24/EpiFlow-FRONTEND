export default function StatCard({ label, value, color = 'text-blue-400', icon }) {
  return (
    <div className="bg-slate-800/50 rounded-xl border border-white/8 p-5 hover:border-white/15 transition-all duration-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            {label}
          </p>
          <p className={`text-3xl font-black ${color}`}>{value}</p>
        </div>
        {icon && (
          <div className="text-slate-700 text-3xl">{icon}</div>
        )}
      </div>
    </div>
  );
}
