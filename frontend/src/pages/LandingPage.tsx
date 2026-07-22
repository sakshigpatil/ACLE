import { Link } from 'react-router-dom';
import { Button } from '../components/Button';

const pillars = [
  ['Identity first', 'RBAC, secure tokens, and structured profiles'],
  ['Foundation ready', 'Designed to absorb courses, AI, and job flows later'],
  ['Role aware', 'Student, Instructor, and Administrator perspectives'],
];

export function LandingPage() {
  return (
    <div className="mx-auto flex min-h-screen max-w-7xl items-center px-4 py-10 lg:px-8">
      <div className="grid w-full gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <section className="space-y-8">
          <div className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-semibold tracking-[0.24em] text-cyan-200 uppercase">
            ACLE Phase 1
          </div>
          <div className="max-w-3xl space-y-5">
            <h1 className="text-5xl font-black leading-tight text-white sm:text-6xl">
              The career learning ecosystem starts with secure identity.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-300">
              ACLE is being built from the base up: authentication, profiles, role-based access, and admin controls now, with learning, AI, and hiring phases added later without structural rework.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link to="/register">
              <Button>Start registration</Button>
            </Link>
            <Link to="/login">
              <Button variant="secondary">Login</Button>
            </Link>
            <Link to="/forgot-password">
              <Button variant="ghost">Forgot password</Button>
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {pillars.map(([title, description]) => (
              <div key={title} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5 shadow-glow backdrop-blur">
                <p className="text-sm font-semibold text-white">{title}</p>
                <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
              </div>
            ))}
          </div>
        </section>

        <aside className="rounded-[2rem] border border-slate-800 bg-slate-950/80 p-6 shadow-glow backdrop-blur-xl">
          <div className="space-y-4">
            <p className="text-xs font-semibold tracking-[0.24em] text-slate-500 uppercase">What Phase 1 enables</p>
            <div className="space-y-3 text-sm leading-7 text-slate-300">
              <p>• Student and Instructor onboarding</p>
              <p>• Admin user management and status control</p>
              <p>• JWT access tokens and refresh token rotation</p>
              <p>• Profiles that can grow into project, skill, and portfolio data</p>
            </div>
          </div>

          <div className="mt-8 grid gap-3">
            <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4">
              <p className="text-sm font-semibold text-cyan-200">Future-ready architecture</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">The backend services and repositories are already separated so future phases can add AI, courses, and jobs with minimal churn.</p>
            </div>
            <div className="rounded-2xl border border-amber-400/20 bg-amber-400/10 p-4">
              <p className="text-sm font-semibold text-amber-200">Production-minded foundation</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">Validation, password hashing, token hashing, and RBAC are present from day one instead of being retrofitted later.</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
