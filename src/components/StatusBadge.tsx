export function StatusBadge({ label }: { label: string }) {
  const styles: Record<string, string> = {
    Active: "border-cyan-400/40 bg-cyan-500/15 text-cyan-300",
    Nominal: "border-emerald-400/40 bg-emerald-500/15 text-emerald-300",
    "On Orbit": "border-cyan-400/40 bg-cyan-500/15 text-cyan-300",
    Upcoming: "border-sky-400/40 bg-sky-500/15 text-sky-300",
    Assigned: "border-sky-400/40 bg-sky-500/15 text-sky-300",
    Maneuvering: "border-amber-400/40 bg-amber-500/15 text-amber-300",
    "In Training": "border-amber-400/40 bg-amber-500/15 text-amber-300",
    Standby: "border-slate-400/40 bg-slate-500/15 text-slate-300",
    Completed: "border-indigo-400/40 bg-indigo-500/15 text-indigo-300",
  };
  const cls = styles[label] ?? "border-cyan-500/30 bg-slate-800/60 text-slate-200";
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${cls}`}>
      {label}
    </span>
  );
}
