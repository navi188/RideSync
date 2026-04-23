import { Outlet } from 'react-router-dom';
import { CarFront, LogOut, MapPinned, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function AppLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen px-4 py-6 text-slate-100 sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <header className="rounded-[28px] border border-white/10 bg-white/5 px-5 py-4 shadow-panel backdrop-blur">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/20 text-blue-300">
                <CarFront className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">RideSync</p>
                <h1 className="text-2xl font-bold text-white">Real-time ride matching made simple</h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-slate-900/60 px-4 py-2 text-sm text-slate-300">
                <UserRound className="h-4 w-4 text-teal-300" />
                <span>{user?.name}</span>
                <span className="rounded-full bg-blue-500/15 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-blue-200">
                  {user?.role}
                </span>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-slate-900/60 px-4 py-2 text-sm text-slate-300">
                <MapPinned className="h-4 w-4 text-orange-300" />
                <span>{user?.city}</span>
              </div>
              <button
                type="button"
                onClick={logout}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </div>
          </div>
        </header>

        <Outlet />
      </div>
    </div>
  );
}

export default AppLayout;
