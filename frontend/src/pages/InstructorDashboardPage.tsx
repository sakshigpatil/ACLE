export function InstructorDashboardPage() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-glow backdrop-blur">
        <p className="text-sm font-semibold text-white">Instructor profile focus</p>
        <p className="mt-3 text-sm leading-7 text-slate-400">Fill in your professional bio, skills, and social links so the platform can later surface your credibility across future course and mentoring features.</p>
      </div>
      <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-glow backdrop-blur">
        <p className="text-sm font-semibold text-white">Foundation only</p>
        <p className="mt-3 text-sm leading-7 text-slate-400">Course creation, assessments, and teaching tools are intentionally out of scope for Phase 1.</p>
      </div>
    </div>
  );
}
