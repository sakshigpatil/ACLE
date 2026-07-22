import { Link } from 'react-router-dom';
import { Button } from '../components/Button';

export function NotFoundPage() {
  return (
    <div className="mx-auto grid min-h-screen max-w-2xl place-items-center px-4 py-10 text-center">
      <div className="rounded-[2rem] border border-slate-800 bg-slate-950/80 p-8 shadow-glow backdrop-blur">
        <p className="text-xs font-semibold tracking-[0.24em] text-slate-500 uppercase">404</p>
        <h2 className="mt-3 text-3xl font-black text-white">Page not found</h2>
        <p className="mt-3 text-sm leading-7 text-slate-400">The requested route does not exist in the Phase 1 ACLE shell.</p>
        <Link to="/" className="mt-6 inline-block">
          <Button>Go home</Button>
        </Link>
      </div>
    </div>
  );
}
