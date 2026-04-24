import { useAuth } from '../context/AuthContext';

export default function PendingApproval() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Ambient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-amber-600/8 blur-[100px]" />
        <div className="absolute -bottom-32 -right-32 w-[400px] h-[400px] rounded-full bg-orange-600/8 blur-[100px]" />
      </div>

      <div className="relative bg-slate-900 rounded-2xl border border-white/10 p-8 max-w-md w-full text-center shadow-2xl shadow-black/50">
        {/* Icon */}
        <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-amber-500/15 border border-amber-500/20 flex items-center justify-center">
          <svg
            className="w-8 h-8 text-amber-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>

        <h1 className="text-2xl font-bold text-white mb-2">
          Access Pending
        </h1>
        <p className="text-sm text-slate-400 mb-6 leading-relaxed">
          Your account has been created successfully. Please wait for an admin to assign your role to get started.
        </p>

        {/* User info */}
        <div className="bg-slate-800/60 border border-white/8 rounded-xl p-4 mb-6 text-left space-y-3">
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest w-12">Name</span>
            <span className="text-sm text-white font-medium">
              {user?.displayName}
            </span>
          </div>
          <div className="h-px bg-white/5" />
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest w-12">Email</span>
            <span className="text-sm text-slate-300">{user?.email}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-amber-500/8 border border-amber-500/15 mb-6">
          <svg className="w-4 h-4 text-amber-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-xs text-amber-400">You&apos;ll receive access once an admin reviews your account.</p>
        </div>

        <button
          onClick={logout}
          className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 border border-white/8 hover:border-white/15 text-slate-300 text-sm font-medium rounded-xl transition-all cursor-pointer"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
