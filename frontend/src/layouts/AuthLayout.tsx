import { Link } from 'react-router-dom';
import { Outlet } from 'react-router-dom';

export function AuthLayout() {
  return (
    <div className="mx-auto grid min-h-screen max-w-6xl items-center gap-8 px-4 py-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
      <section className="space-y-8">
        <Link to="/" className="inline-flex items-center gap-3 text-lg font-extrabold tracking-[0.2em] text-cyan-300 uppercase">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-cyan-400 text-slate-950 shadow-glow">A</span>
          ACLE
        </Link>
        <div className="max-w-2xl space-y-5">
          <p className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-semibold tracking-[0.24em] text-cyan-200 uppercase">
            Phase 1 foundation
          </p>
          <h1 className="text-4xl font-black leading-tight text-white sm:text-5xl">
            Build the career learning ecosystem before the career marketplace.
          </h1>
          <p className="max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
            ACLE starts with secure identity, role-based access, and structured profiles so later phases can add learning, AI, and hiring without reworking the core.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            ['Secure auth', 'JWT, refresh rotation, password hashing'],
            ['Role control', 'Student, Instructor, Administrator'],
            ['Profile core', 'Editable identities with room to grow'],
          ].map(([title, description]) => (
            <div key={title} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 shadow-glow backdrop-blur">
              <p className="text-sm font-semibold text-white">{title}</p>
              <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-[2rem] border border-slate-800 bg-slate-950/75 p-6 shadow-glow backdrop-blur-xl sm:p-8">
        <Outlet />
      </section>
    </div>
  );
}
