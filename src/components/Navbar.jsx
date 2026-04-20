export default function Navbar({ user, onLogout }) {
  const rolePill =
    user?.role === 'manager'
      ? 'bg-purple-100 text-purple-700'
      : 'bg-teal-100 text-teal-700';

  const initials = user?.displayName
    ? user.displayName
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
    : '??';

  return (
    <nav className="bg-white border-b border-gray-200 h-14 flex items-center px-6 sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          EpiFlow
        </span>
        <span
          className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${rolePill}`}
        >
          {user?.role}
        </span>
      </div>

      <div className="ml-auto flex items-center gap-4">
        <div className="flex items-center gap-2">
          {user?.photos?.[0]?.value ? (
            <img
              src={user.photos[0].value}
              alt=""
              className="w-8 h-8 rounded-full ring-2 ring-gray-200"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
              {initials}
            </div>
          )}
          <span className="text-sm font-medium text-gray-700 hidden sm:inline">
            {user?.displayName}
          </span>
        </div>
        <button
          onClick={onLogout}
          className="text-xs font-medium text-gray-500 hover:text-red-600 transition-colors cursor-pointer px-3 py-1.5 rounded-lg hover:bg-red-50"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
