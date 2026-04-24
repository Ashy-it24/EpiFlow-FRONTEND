export default function Navbar({ user, onLogout }) {
  const rolePill =
    user?.role === 'manager'
      ? 'bg-purple-100/80 text-purple-700 border border-purple-200'
      : 'bg-teal-100/80 text-teal-700 border border-teal-200';

  const initials = user?.displayName
    ? user.displayName
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
    : '??';

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200/60 shadow-sm h-16 flex items-center px-6 sticky top-0 z-50 transition-all duration-300">
      <div className="flex items-center gap-3">
        <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent hover:opacity-90 transition-opacity cursor-pointer">
          EpiFlow
        </span>
        <span
          className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-full shadow-sm ${rolePill}`}
        >
          {user?.role}
        </span>
      </div>

      <div className="ml-auto flex items-center gap-5">
        <div className="flex items-center gap-3 group cursor-pointer">
          {user?.photos?.[0]?.value ? (
            <img
              src={user.photos[0].value}
              alt=""
              className="w-9 h-9 rounded-full ring-2 ring-transparent group-hover:ring-blue-200 transition-all duration-300 object-cover shadow-sm"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold shadow-sm group-hover:shadow-md group-hover:scale-105 transition-all duration-300">
              {initials}
            </div>
          )}
          <span className="text-sm font-semibold text-slate-700 hidden sm:inline group-hover:text-slate-900 transition-colors">
            {user?.displayName}
          </span>
        </div>
        <div className="h-6 w-px bg-slate-200 hidden sm:block"></div>
        <button
          onClick={onLogout}
          className="text-xs font-semibold text-slate-500 hover:text-red-600 transition-all duration-200 cursor-pointer px-4 py-2 rounded-lg hover:bg-red-50 hover:shadow-sm active:scale-95"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
