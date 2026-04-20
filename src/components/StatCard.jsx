export default function StatCard({ label, value, color = 'text-blue-600', icon }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
            {label}
          </p>
          <p className={`text-3xl font-bold ${color}`}>{value}</p>
        </div>
        {icon && (
          <div className="text-gray-300 text-3xl">{icon}</div>
        )}
      </div>
    </div>
  );
}
