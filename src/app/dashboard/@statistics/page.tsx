import { getMissionCatalog, getAstronautCatalog, getSatelliteCatalog } from "@/lib/space-data";

export default async function StatisticsSlotPage() {
  const [missions, astronauts, satellites] = await Promise.all([
    getMissionCatalog(),
    getAstronautCatalog(),
    getSatelliteCatalog(),
  ]);

  return (
    <section className="space-y-3 rounded-xl border border-cyan-500/20 bg-[#091326] p-4">
      <h2 className="text-base font-semibold text-cyan-300">Statistics Slot</h2>
      <div className="grid grid-cols-1 gap-3">
        <div className="rounded-lg bg-[#0d1b36] p-3">
          <p className="text-xs text-slate-400">Total Missions</p>
          <p className="text-2xl font-bold text-white">{missions.length}</p>
        </div>
        <div className="rounded-lg bg-[#0d1b36] p-3">
          <p className="text-xs text-slate-400">Total Astronauts</p>
          <p className="text-2xl font-bold text-white">{astronauts.length}</p>
        </div>
        <div className="rounded-lg bg-[#0d1b36] p-3">
          <p className="text-xs text-slate-400">Total Satellites</p>
          <p className="text-2xl font-bold text-white">{satellites.length}</p>
        </div>
      </div>
    </section>
  );
}
