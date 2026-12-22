import Link from "next/link";

export default function DashboardLayout({
  children,
  missions,
  crew,
  statistics,
}: {
  children: React.ReactNode;
  missions: React.ReactNode;
  crew: React.ReactNode;
  statistics: React.ReactNode;
}) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-cyan-500/20 pb-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Mission Control Dashboard</h1>
          <p className="text-sm text-slate-400">Parallel slots for missions, crew, and telemetry statistics.</p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/dashboard"
            className="rounded-lg border border-cyan-500/30 bg-[#091326] px-3.5 py-2 text-sm font-medium text-cyan-200 hover:bg-cyan-500/15"
          >
            Overview
          </Link>
          <Link
            href="/dashboard/telemetry"
            className="rounded-lg bg-cyan-400 px-3.5 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-300"
          >
            Telemetry
          </Link>
        </div>
      </div>

      {children}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="min-w-0">{missions}</div>
        <div className="min-w-0">{crew}</div>
        <div className="min-w-0">{statistics}</div>
      </div>
    </div>
  );
}
