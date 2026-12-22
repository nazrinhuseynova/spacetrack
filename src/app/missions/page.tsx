import { getMissionCatalog } from "@/lib/space-data";
import { MissionsFilterClient } from "@/components/MissionsFilterClient";
import { RevalidateButton } from "@/components/RevalidateButton";

export default async function MissionsPage() {
  const missions = await getMissionCatalog();
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Missions</h1>
          <p className="text-sm text-slate-400">Search, filter, and inspect orbital and deep-space missions.</p>
        </div>
        <RevalidateButton tag="missions-catalog" label="Invalidate Missions Cache" />
      </div>
      <MissionsFilterClient missions={missions} />
    </div>
  );
}
