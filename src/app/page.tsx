import { Suspense } from "react";
import Link from "next/link";
import { getAstronautCatalog, getMissionCatalog, getSatelliteCatalog } from "@/lib/space-data";
import {
  ActiveMissionsSection,
  AstronautsSection,
  SatellitesSection,
  TelemetrySection,
} from "@/components/HomeStreamingSections";
import { CardGridSkeleton, TelemetrySkeleton } from "@/components/Skeletons";
import { StatusBadge } from "@/components/StatusBadge";

export default async function HomePage() {
  const [missions, astronauts, satellites] = await Promise.all([
    getMissionCatalog(),
    getAstronautCatalog(),
    getSatelliteCatalog(),
  ]);

  const featured = missions[0];
  const upcoming = missions.filter((m) => m.status === "Upcoming").slice(0, 3);

  return (
    <div className="space-y-10">
      <section className="rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0a1933] via-[#071226] to-[#040914] p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-widest text-cyan-300 uppercase">Featured Mission</p>
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{featured.name}</h1>
            <p className="text-sm text-slate-300 sm:text-base">{featured.summary}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href={`/missions/${featured.id}`}
                className="rounded-lg bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                Inspect Mission
              </Link>
              <Link
                href="/dashboard"
                className="rounded-lg border border-cyan-400/35 px-4 py-2 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/10"
              >
                Open Dashboard
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl border border-cyan-500/20 bg-[#0d1b36]/80 px-4 py-3">
              <p className="text-2xl font-bold text-cyan-300">{missions.length}</p>
              <p className="text-xs text-slate-400">Missions</p>
            </div>
            <div className="rounded-xl border border-cyan-500/20 bg-[#0d1b36]/80 px-4 py-3">
              <p className="text-2xl font-bold text-cyan-300">{astronauts.length}</p>
              <p className="text-xs text-slate-400">Astronauts</p>
            </div>
            <div className="rounded-xl border border-cyan-500/20 bg-[#0d1b36]/80 px-4 py-3">
              <p className="text-2xl font-bold text-cyan-300">{satellites.length}</p>
              <p className="text-xs text-slate-400">Satellites</p>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-white">Upcoming Launches</h2>
          <Link href="/missions" className="text-sm font-medium text-cyan-300 hover:underline">
            View schedule
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {upcoming.map((m) => (
            <Link
              key={m.id}
              href={`/missions/${m.id}`}
              className="rounded-xl border border-cyan-500/20 bg-[#091326] p-4 transition hover:border-cyan-400/50"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs text-cyan-300">{m.launchDate}</span>
                <StatusBadge label={m.status} />
              </div>
              <h3 className="font-semibold text-white">{m.name}</h3>
              <p className="mt-1 text-xs text-slate-400">{m.destination}</p>
            </Link>
          ))}
        </div>
      </section>

      <Suspense fallback={<CardGridSkeleton count={3} label="active missions" />}>
        <ActiveMissionsSection />
      </Suspense>

      <Suspense fallback={<CardGridSkeleton count={3} label="astronauts" />}>
        <AstronautsSection />
      </Suspense>

      <Suspense fallback={<CardGridSkeleton count={3} label="satellites" />}>
        <SatellitesSection />
      </Suspense>

      <Suspense fallback={<TelemetrySkeleton />}>
        <TelemetrySection />
      </Suspense>
    </div>
  );
}
