import Link from "next/link";
import { Compass, Radio, ShieldCheck, Users } from "lucide-react";

const pillars = [
  {
    icon: Compass,
    title: "Mission Coordination",
    description:
      "Tracks active, upcoming, and completed orbital and deep-space missions with clear timelines, milestones, and spacecraft details.",
  },
  {
    icon: Users,
    title: "Crew Readiness",
    description:
      "Centralizes astronaut assignments, flight experience, agency affiliations, and current orbital status across partner programs.",
  },
  {
    icon: Radio,
    title: "Orbital Telemetry",
    description:
      "Monitors live-style spacecraft diagnostics including hull temperature, velocity, signal strength, and power generation.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Operations",
    description:
      "Separates stable catalog records from dynamic operational feeds so critical updates load independently without blocking navigation.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10">
      <section className="rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0a1933] via-[#071226] to-[#040914] p-6 sm:p-10">
        <p className="text-xs font-semibold tracking-widest text-cyan-300 uppercase">
          Platform Overview
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          About SpaceTrack
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
          SpaceTrack is a unified mission control interface designed to give operators, researchers,
          and space enthusiasts a clear view of ongoing orbital activity. From lunar gateway
          preparations and deep-space probes to satellite relay networks, the platform brings
          mission schedules, crew rosters, and spacecraft health together in one place.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/missions"
            className="rounded-lg bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            Explore Missions
          </Link>
          <Link
            href="/dashboard"
            className="rounded-lg border border-cyan-400/35 px-4 py-2 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/10"
          >
            Open Control Panel
          </Link>
        </div>
      </section>

      <section className="grid gap-5 sm:grid-cols-2">
        {pillars.map(({ icon: Icon, title, description }) => (
          <article
            key={title}
            className="rounded-xl border border-cyan-500/20 bg-[#091326] p-6 transition hover:border-cyan-400/45"
          >
            <div className="mb-3 inline-flex rounded-lg border border-cyan-500/25 bg-cyan-500/10 p-2.5 text-cyan-300">
              <Icon className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-semibold text-white">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{description}</p>
          </article>
        ))}
      </section>

      <section className="rounded-xl border border-cyan-500/20 bg-[#091326] p-6 sm:p-8">
        <h2 className="text-xl font-semibold text-white">Our Purpose</h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          Modern spaceflight spans multiple agencies, orbits, and overlapping mission windows.
          SpaceTrack simplifies that complexity into a fast, structured workspace where flight
          status, crew assignments, and telemetry metrics remain easy to scan across desktop and
          mobile screens.
        </p>
      </section>
    </div>
  );
}