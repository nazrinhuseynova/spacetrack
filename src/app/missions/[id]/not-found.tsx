import Link from "next/link";

export default function MissionNotFound() {
  return (
    <div className="rounded-2xl border border-cyan-500/25 bg-[#091326] p-8 text-center">
      <h1 className="text-2xl font-bold text-white">Mission Not Found</h1>
      <p className="mt-2 text-sm text-slate-400">The requested mission identifier does not exist in the catalog.</p>
      <Link
        href="/missions"
        className="mt-5 inline-block rounded-lg bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950"
      >
        Back to Missions
      </Link>
    </div>
  );
}
