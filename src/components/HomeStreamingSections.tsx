import { use } from "react";
import Link from "next/link";
import {
  getActiveMissionsDelayed,
  getAstronautsDelayed,
  getSatellitesDelayed,
  getTelemetryPromise,
} from "@/lib/space-data";
import { StatusBadge } from "@/components/StatusBadge";
import { TelemetrySnapshot } from "@/types/space";

export async function ActiveMissionsSection() {
  const missions = await getActiveMissionsDelayed();
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Active Missions</h2>
        <Link href="/missions" className="text-sm font-medium text-cyan-300 hover:underline">
          All missions
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {missions.map((m) => (
          <Link
            key={m.id}
            href={`/missions/${m.id}`}
            className="rounded-xl border border-cyan-500/20 bg-[#0d1b36] p-4 transition hover:border-cyan-400/50"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold text-cyan-300">{m.code}</span>
              <StatusBadge label={m.status} />
            </div>
            <h3 className="font-semibold text-white">{m.name}</h3>
            <p className="mt-1 text-xs text-slate-400">{m.destination}</p>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div className="h-full bg-cyan-400" style={{ width: `${m.progress}%` }} />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export async function AstronautsSection() {
  const astronauts = await getAstronautsDelayed();
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Crew Roster</h2>
        <Link href="/astronauts" className="text-sm font-medium text-cyan-300 hover:underline">
          All astronauts
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {astronauts.slice(0, 3).map((a) => (
          <div key={a.id} className="rounded-xl border border-cyan-500/20 bg-[#0d1b36] p-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-white">{a.name}</h3>
              <StatusBadge label={a.status} />
            </div>
            <p className="mt-1 text-xs text-cyan-300">{a.role}</p>
            <p className="mt-1 text-xs text-slate-400">{a.country} • {a.agency}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export async function SatellitesSection() {
  const satellites = await getSatellitesDelayed();
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Satellite Info</h2>
        <Link href="/satellites" className="text-sm font-medium text-cyan-300 hover:underline">
          All satellites
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {satellites.slice(0, 3).map((s) => (
          <div key={s.id} className="rounded-xl border border-cyan-500/20 bg-[#0d1b36] p-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-white">{s.name}</h3>
              <StatusBadge label={s.status} />
            </div>
            <p className="mt-1 text-xs text-slate-400">{s.orbit} • {s.altitudeKm.toLocaleString()} km</p>
            <p className="mt-2 text-xs text-cyan-300">Signal: {s.signalStrength}%</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function TelemetryCards({ snapshotPromise }: { snapshotPromise: Promise<TelemetrySnapshot> }) {
  const data = use(snapshotPromise);
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div className="rounded-xl border border-cyan-500/20 bg-[#0d1b36] p-4">
        <p className="text-xs text-slate-400">Hull Temperature</p>
        <p className="mt-1 text-2xl font-bold text-cyan-300">{data.temperatureC} C</p>
      </div>
      <div className="rounded-xl border border-cyan-500/20 bg-[#0d1b36] p-4">
        <p className="text-xs text-slate-400">Orbital Velocity</p>
        <p className="mt-1 text-2xl font-bold text-cyan-300">{data.velocityKmh.toLocaleString()} km/h</p>
      </div>
      <div className="rounded-xl border border-cyan-500/20 bg-[#0d1b36] p-4">
        <p className="text-xs text-slate-400">Signal Level</p>
        <p className="mt-1 text-2xl font-bold text-cyan-300">{data.signalDbm} dBm</p>
      </div>
      <div className="rounded-xl border border-cyan-500/20 bg-[#0d1b36] p-4">
        <p className="text-xs text-slate-400">Power Output</p>
        <p className="mt-1 text-2xl font-bold text-cyan-300">{data.powerKw} kW</p>
      </div>
    </div>
  );
}

export function TelemetrySection() {
  const snapshotPromise = getTelemetryPromise();
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Live Telemetry</h2>
        <Link href="/dashboard/telemetry" className="text-sm font-medium text-cyan-300 hover:underline">
          Telemetry console
        </Link>
      </div>
      <TelemetryCards snapshotPromise={snapshotPromise} />
    </section>
  );
}
