import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { RoleBadge } from '../components/RoleBadge';
import { useAuth } from '../hooks/useAuth';

export function DashboardPage() {
  const { user } = useAuth();
  const role = user?.role?.name ?? 'student';

  const links = {
    student: '/dashboard/student',
    instructor: '/dashboard/instructor',
    administrator: '/dashboard/admin',
  } as const;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <section className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-glow backdrop-blur">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.24em] text-slate-500 uppercase">Dashboard overview</p>
            <h2 className="mt-2 text-3xl font-black text-white">Welcome to ACLE</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
              This is the Phase 1 control center. It will later expand into the learning, AI, project, and hiring ecosystem, but right now it focuses on secure user and profile foundations.
            </p>
          </div>
          <RoleBadge role={role} />
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            ['Identity', 'JWT auth, refresh tokens, and password hashing'],
            ['Profiles', 'Student and instructor profile management'],
            ['Administration', 'Search, activate, and delete users'],
          ].map(([title, description]) => (
            <div key={title} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
              <p className="text-sm font-semibold text-white">{title}</p>
              <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <aside className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-glow backdrop-blur">
        <p className="text-xs font-semibold tracking-[0.24em] text-slate-500 uppercase">Quick actions</p>
        <div className="mt-4 space-y-3">
          <Link to={links[role as keyof typeof links]}>
            <Button className="w-full">Open {role} dashboard</Button>
          </Link>
          <Link to="/profile">
            <Button variant="secondary" className="w-full">View profile</Button>
          </Link>
          <Link to="/profile/edit">
            <Button variant="ghost" className="w-full">Edit profile</Button>
          </Link>
        </div>
      </aside>
    </div>
  );
}
