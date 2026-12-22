import { getAstronautCatalog } from "@/lib/space-data";
import { StatusBadge } from "@/components/StatusBadge";

export default async function CrewSlotPage() {
  const crew = await getAstronautCatalog();
  return (
    <section className="space-y-3 rounded-xl border border-cyan-500/20 bg-[#091326] p-4">
      <h2 className="text-base font-semibold text-cyan-300">Crew Slot</h2>
      <div className="space-y-2.5">
        {crew.map((member) => (
          <div key={member.id} className="flex items-center justify-between rounded-lg bg-[#0d1b36] p-3">
            <div>
              <p className="text-sm font-medium text-white">{member.name}</p>
              <p className="text-xs text-slate-400">{member.role}</p>
            </div>
            <StatusBadge label={member.status} />
          </div>
        ))}
      </div>
    </section>
  );
}
