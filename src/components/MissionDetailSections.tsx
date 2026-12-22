import Link from "next/link";
import { getMissionCrewDelayed, getMissionUpdatesDelayed, getRelatedMissionsDelayed } from "@/lib/space-data";
import { StatusBadge } from "@/components/StatusBadge";

export async function MissionCrewSection({ crewIds }: { crewIds: string[] }) {
  const crew = await getMissionCrewDelayed(crewIds);
  return (
    <section className="rounded-xl border border-cyan-500/20 bg-[#091326] p-5">
      <h2 className="mb-3 text-lg font-semibold text-white">Assigned Crew</h2>
      <div className="space-y-2.5">
        {crew.map((member) => (
          <div key={member.id} className="flex items-center justify-between rounded-lg bg-[#0d1b36] p-3">
            <div>
              <p className="font-medium text-white">{member.name}</p>
              <p className="text-xs text-slate-400">{member.role} • {member.agency}</p>
            </div>
            <StatusBadge label={member.status} />
          </div>
        ))}
      </div>
    </section>
  );
}

export async function MissionUpdatesSection({ missionId }: { missionId: string }) {
  const updates = await getMissionUpdatesDelayed(missionId);
  return (
    <section className="rounded-xl border border-cyan-500/20 bg-[#091326] p-5">
      <h2 className="mb-3 text-lg font-semibold text-white">Flight Updates</h2>
      <div className="space-y-3">
        {updates.map((u) => (
          <div key={u.id} className="rounded-lg border border-cyan-500/15 bg-[#0d1b36] p-3">
            <div className="flex items-center justify-between">
              <p className="font-medium text-cyan-200">{u.title}</p>
              <span className="text-xs text-slate-400">{u.timestamp}</span>
            </div>
            <p className="mt-1 text-sm text-slate-300">{u.summary}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export async function RelatedMissionsSection({ relatedIds }: { relatedIds: string[] }) {
  const related = await getRelatedMissionsDelayed(relatedIds);
  return (
    <section className="rounded-xl border border-cyan-500/20 bg-[#091326] p-5">
      <h2 className="mb-3 text-lg font-semibold text-white">Related Missions</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {related.map((m) => (
          <Link
            key={m.id}
            href={`/missions/${m.id}`}
            className="rounded-lg border border-cyan-500/15 bg-[#0d1b36] p-3 transition hover:border-cyan-400/50"
          >
            <p className="font-medium text-white">{m.name}</p>
            <p className="text-xs text-slate-400">{m.code} • {m.status}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
