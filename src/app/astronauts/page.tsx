import { getAstronautCatalog } from "@/lib/space-data";
import { StatusBadge } from "@/components/StatusBadge";
import { RevalidateButton } from "@/components/RevalidateButton";

export default async function AstronautsPage() {
  const astronauts = await getAstronautCatalog();
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Astronauts</h1>
          <p className="text-sm text-slate-400">Active flight crews and mission specialists.</p>
        </div>
        <RevalidateButton tag="astronauts-catalog" label="Invalidate Astronauts Cache" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {astronauts.map((a) => (
          <article key={a.id} className="rounded-xl border border-cyan-500/20 bg-[#0d1b36] p-5">
            <div className="flex items-center gap-3">
              <img src={a.avatar} alt={a.name} className="h-12 w-12 rounded-full border border-cyan-400/40" />
              <div>
                <h2 className="font-semibold text-white">{a.name}</h2>
                <p className="text-xs text-cyan-300">{a.role}</p>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
              <span>{a.country} • {a.agency}</span>
              <StatusBadge label={a.status} />
            </div>
            <p className="mt-3 text-sm text-slate-300">{a.bio}</p>
            <div className="mt-4 flex gap-4 border-t border-cyan-500/15 pt-3 text-xs text-slate-300">
              <span>Flights: <strong className="text-white">{a.flights}</strong></span>
              <span>Hours: <strong className="text-white">{a.hoursInSpace}</strong></span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
