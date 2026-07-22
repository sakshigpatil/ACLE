const roleStyles: Record<string, string> = {
  student: 'bg-sky-500/15 text-sky-300 ring-sky-500/20',
  instructor: 'bg-amber-500/15 text-amber-300 ring-amber-500/20',
  administrator: 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/20',
};

export function RoleBadge({ role }: { role?: string | null }) {
  if (!role) {
    return null;
  }

  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ${roleStyles[role] ?? 'bg-slate-500/15 text-slate-300 ring-slate-500/20'}`}>
      {role}
    </span>
  );
}
