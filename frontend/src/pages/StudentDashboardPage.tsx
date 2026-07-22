export function StudentDashboardPage() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {[
        ['Starter profile', 'Complete your identity, profile picture, and summary first.'],
        ['Phase 2 ready', 'This area will later host learning paths, projects, and AI support.'],
        ['Career runway', 'The base is prepared for future skill verification and job matching.'],
      ].map(([title, description]) => (
        <div key={title} className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-glow backdrop-blur">
          <p className="text-sm font-semibold text-white">{title}</p>
          <p className="mt-3 text-sm leading-7 text-slate-400">{description}</p>
        </div>
      ))}
    </div>
  );
}
