import { getMissionCatalog } from "@/lib/space-data";
import { StatusBadge } from "@/components/StatusBadge";

export default async function MissionsSlotPage() {
  const missions = (await getMissionCatalog()).filter((m) => m.status === "Active");
  return (
    <section className="space-y-3 rounded-xl border border-cyan-500/20 bg-[#091326] p-4">
      <h2 className="text-base font-semibold text-cyan-300">Active Missions Slot</h2>
      <div className="space-y-3">
        {missions.map((m) => (
          <div key={m.id} className="rounded-lg bg-[#0d1b36] p-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-white">{m.name}</span>
              <StatusBadge label={m.status} />
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div className="h-full bg-cyan-400" style={{ width: `${m.progress}%` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
