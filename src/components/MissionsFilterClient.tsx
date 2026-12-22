"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { Mission, MissionStatus } from "@/types/space";
import { StatusBadge } from "@/components/StatusBadge";

export function MissionsFilterClient({ missions }: { missions: Mission[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"All" | MissionStatus>("All");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return missions
      .filter((m) => {
        const matchesQuery = !q || m.name.toLowerCase().includes(q) || m.code.toLowerCase().includes(q);
        const matchesStatus = status === "All" || m.status === status;
        return matchesQuery && matchesStatus;
      })
      .sort((a, b) => {
        const cmp = a.launchDate.localeCompare(b.launchDate);
        return sortOrder === "asc" ? cmp : -cmp;
      });
  }, [missions, query, status, sortOrder]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 rounded-xl border border-cyan-500/20 bg-[#091326] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search mission by name or code..."
            className="w-full rounded-lg border border-cyan-500/25 bg-[#040914] py-2 pr-3 pl-9 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as "All" | MissionStatus)}
            className="rounded-lg border border-cyan-500/25 bg-[#040914] px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Upcoming">Upcoming</option>
            <option value="Completed">Completed</option>
          </select>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as "asc" | "desc")}
            className="rounded-lg border border-cyan-500/25 bg-[#040914] px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
          >
            <option value="asc">Launch Date: Oldest First</option>
            <option value="desc">Launch Date: Newest First</option>
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((mission) => (
          <article
            key={mission.id}
            className="flex flex-col justify-between rounded-xl border border-cyan-500/20 bg-[#0d1b36] p-5 transition hover:border-cyan-400/50"
          >
            <div>
              <img
                src={mission.image}
                alt={mission.name}
                className="mb-4 h-36 w-full rounded-lg object-cover"
              />
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-wider text-cyan-300">{mission.code}</span>
                <StatusBadge label={mission.status} />
              </div>
              <h2 className="text-lg font-semibold text-white">{mission.name}</h2>
              <p className="mt-1 text-xs text-slate-400">
                {mission.destination} • {mission.launchDate}
              </p>
              <div className="mt-4">
                <div className="mb-1 flex justify-between text-xs text-slate-300">
                  <span>Progress</span>
                  <span>{mission.progress}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full bg-cyan-400" style={{ width: `${mission.progress}%` }} />
                </div>
              </div>
            </div>
            <Link
              href={`/missions/${mission.id}`}
              className="mt-5 inline-flex items-center justify-center rounded-lg bg-cyan-500/20 px-4 py-2 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/30"
            >
              View Details
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
