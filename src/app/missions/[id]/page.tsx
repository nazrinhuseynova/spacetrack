import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getMissionById } from "@/lib/space-data";
import { StatusBadge } from "@/components/StatusBadge";
import { CardGridSkeleton } from "@/components/Skeletons";
import {
  MissionCrewSection,
  MissionUpdatesSection,
  RelatedMissionsSection,
} from "@/components/MissionDetailSections";

export default async function MissionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const mission = await getMissionById(id);

  if (!mission) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-cyan-500/20 bg-[#091326] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-sm font-semibold text-cyan-300">{mission.code}</span>
          <StatusBadge label={mission.status} />
        </div>
        <h1 className="mt-2 text-3xl font-bold text-white">{mission.name}</h1>
        <p className="mt-2 text-slate-300">{mission.summary}</p>
        <div className="mt-4 grid gap-4 text-sm text-slate-300 sm:grid-cols-3">
          <div>Launch: <span className="font-semibold text-white">{mission.launchDate}</span></div>
          <div>Destination: <span className="font-semibold text-white">{mission.destination}</span></div>
          <div>Spacecraft: <span className="font-semibold text-white">{mission.spacecraft}</span></div>
        </div>
        <div className="mt-5">
          <div className="mb-1 flex justify-between text-xs text-slate-300">
            <span>Mission Progress</span>
            <span>{mission.progress}%</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
            <div className="h-full bg-cyan-400" style={{ width: `${mission.progress}%` }} />
          </div>
        </div>
      </div>

      <section className="rounded-xl border border-cyan-500/20 bg-[#091326] p-5">
        <h2 className="mb-3 text-lg font-semibold text-white">Mission Phases</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {mission.phases.map((p) => (
            <div key={p.name} className="rounded-lg border border-cyan-500/15 bg-[#0d1b36] p-3">
              <div className="flex items-center justify-between">
                <span className="font-medium text-white">{p.name}</span>
                <span className="text-xs text-cyan-300">{p.completed ? "Done" : "Pending"}</span>
              </div>
              <p className="mt-1 text-xs text-slate-400">{p.date}</p>
            </div>
          ))}
        </div>
      </section>

      <Suspense fallback={<CardGridSkeleton count={2} label="assigned crew" />}>
        <MissionCrewSection crewIds={mission.crewIds} />
      </Suspense>

      <Suspense fallback={<CardGridSkeleton count={2} label="flight updates" />}>
        <MissionUpdatesSection missionId={mission.id} />
      </Suspense>

      <Suspense fallback={<CardGridSkeleton count={2} label="related missions" />}>
        <RelatedMissionsSection relatedIds={mission.relatedMissionIds} />
      </Suspense>
    </div>
  );
}
