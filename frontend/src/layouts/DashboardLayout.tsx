import { NavLink, Outlet } from 'react-router-dom';
import { Button } from '../components/Button';
import { RoleBadge } from '../components/RoleBadge';
import { useAuth } from '../hooks/useAuth';

const navBase = 'rounded-xl px-4 py-3 text-sm font-semibold transition-colors';

export function DashboardLayout() {
  const { user, logout } = useAuth();
  const role = user?.role?.name ?? 'student';

  const items = [
    { to: '/dashboard', label: 'Overview' },
    { to: '/profile', label: 'Profile' },
    { to: '/profile/edit', label: 'Edit Profile' },
    ...(role === 'administrator' ? [{ to: '/dashboard/admin', label: 'Users' }] : []),
    ...(role === 'instructor' ? [{ to: '/dashboard/instructor', label: 'Instructor View' }] : []),
    ...(role === 'student' ? [{ to: '/dashboard/student', label: 'Student View' }] : []),
  ];

  return (
    <div className="mx-auto flex min-h-screen max-w-7xl gap-6 px-4 py-6 lg:px-8">
      <aside className="hidden w-72 shrink-0 rounded-3xl border border-slate-800 bg-slate-950/80 p-5 shadow-glow backdrop-blur xl:block">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.24em] text-slate-500 uppercase">ACLE</p>
            <h2 className="mt-1 text-xl font-black text-white">Workspace</h2>
          </div>
          <RoleBadge role={role} />
        </div>

        <nav className="mt-8 space-y-2">
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/dashboard'}
              className={({ isActive }) => `${navBase} block ${isActive ? 'bg-cyan-400 text-slate-950' : 'text-slate-300 hover:bg-slate-800'}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
          <p className="text-sm font-semibold text-white">{user?.email}</p>
          <p className="mt-1 text-sm text-slate-400">{user?.is_verified ? 'Verified account' : 'Verification pending'}</p>
        </div>

        <Button variant="secondary" className="mt-6 w-full" onClick={() => void logout()}>
          Logout
        </Button>
      </aside>

      <main className="flex-1 space-y-6">
        <header className="rounded-3xl border border-slate-800 bg-slate-950/80 px-5 py-4 shadow-glow backdrop-blur sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.24em] text-slate-500 uppercase">Dashboard</p>
              <h1 className="mt-1 text-2xl font-black text-white">Phase 1 foundation</h1>
            </div>
            <div className="flex items-center gap-3">
              <RoleBadge role={role} />
              <div className="text-right">
                <p className="text-sm font-semibold text-white">{user?.email}</p>
                <p className="text-xs text-slate-400">{user?.role?.name}</p>
              </div>
            </div>
          </div>
        </header>

        <Outlet />
      </main>
    </div>
  );
}
