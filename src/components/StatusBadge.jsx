const STATUS_STYLES = {
  'Not Started': 'bg-gray-100 text-gray-600 border border-gray-300',
  'In Progress': 'bg-blue-100 text-blue-700 border border-blue-300',
  DRC: 'bg-amber-100 text-amber-700 border border-amber-300',
  LVS: 'bg-orange-100 text-orange-700 border border-orange-300',
  Review: 'bg-purple-100 text-purple-700 border border-purple-300',
  Completed: 'bg-green-100 text-green-700 border border-green-300',
};

export default function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide ${STATUS_STYLES[status] || 'bg-gray-100 text-gray-600 border border-gray-300'}`}
    >
      {status}
    </span>
  );
}
