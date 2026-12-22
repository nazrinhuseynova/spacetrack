import { getSatelliteCatalog } from "@/lib/space-data";
import { StatusBadge } from "@/components/StatusBadge";
import { RevalidateButton } from "@/components/RevalidateButton";

export default async function SatellitesPage() {
  const satellites = await getSatelliteCatalog();
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Satellites</h1>
          <p className="text-sm text-slate-400">Orbital relays, imaging platforms, and navigation beacons.</p>
        </div>
        <RevalidateButton tag="satellites-catalog" label="Invalidate Satellites Cache" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {satellites.map((s) => (
          <article key={s.id} className="rounded-xl border border-cyan-500/20 bg-[#0d1b36] p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-white">{s.name}</h2>
              <StatusBadge label={s.status} />
            </div>
            <p className="mt-1 text-xs text-cyan-300">{s.orbit} Orbit • {s.operator}</p>
            <div className="mt-4 space-y-1 text-xs text-slate-300">
              <p>Altitude: <span className="text-white">{s.altitudeKm.toLocaleString()} km</span></p>
              <p>Inclination: <span className="text-white">{s.inclinationDeg} deg</span></p>
              <p>Signal: <span className="text-white">{s.signalStrength}%</span></p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
