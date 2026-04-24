export default function Navbar({ user, onLogout }) {
  const isManager = user?.role === 'manager';

  const rolePill = isManager
    ? 'bg-purple-500/15 text-purple-400 border border-purple-500/25'
    : 'bg-teal-500/15 text-teal-400 border border-teal-500/25';

  const initials = user?.displayName
    ? user.displayName
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : '??';

  return (
    <nav className="bg-slate-900/80 backdrop-blur-md border-b border-white/8 h-14 flex items-center px-6 sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-md shadow-blue-500/20">
          <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <span className="text-base font-extrabold tracking-tight text-white">
          EpiFlow
        </span>
        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${rolePill}`}>
          {user?.role}
        </span>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <div className="flex items-center gap-2.5">
          {user?.photos?.[0]?.value ? (
            <img
              src={user.photos[0].value}
              alt=""
              className="w-7 h-7 rounded-full ring-2 ring-white/10"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-[10px] font-bold">
              {initials}
            </div>
          )}
          <span className="text-sm font-medium text-slate-300 hidden sm:inline">
            {user?.displayName}
          </span>
        </div>
        <div className="w-px h-4 bg-white/10" />
        <button
          onClick={onLogout}
          className="text-xs font-medium text-slate-500 hover:text-red-400 transition-colors cursor-pointer px-3 py-1.5 rounded-lg hover:bg-red-500/10 flex items-center gap-1.5"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Logout
        </button>
      </div>
    </nav>
  );
}
