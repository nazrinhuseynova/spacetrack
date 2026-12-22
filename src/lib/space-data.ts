import { cacheLife, cacheTag } from "next/cache";
import { connection } from "next/server";
import { MISSIONS } from "@/data/missions";
import { ASTRONAUTS } from "@/data/astronauts";
import { SATELLITES } from "@/data/satellites";
import { Astronaut, Mission, Satellite, TelemetrySnapshot } from "@/types/space";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getMissionCatalog(): Promise<Mission[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("missions-catalog");
  return MISSIONS;
}

export async function getMissionById(id: string): Promise<Mission | undefined> {
  "use cache";
  cacheLife("hours");
  cacheTag("missions-catalog");
  return MISSIONS.find((m) => m.id === id);
}

export async function getAstronautCatalog(): Promise<Astronaut[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("astronauts-catalog");
  return ASTRONAUTS;
}

export async function getSatelliteCatalog(): Promise<Satellite[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("satellites-catalog");
  return SATELLITES;
}

export async function getActiveMissionsDelayed(): Promise<Mission[]> {
  await connection();
  await delay(2000);
  return MISSIONS.filter((m) => m.status === "Active");
}

export async function getAstronautsDelayed(): Promise<Astronaut[]> {
  await connection();
  await delay(3000);
  return ASTRONAUTS;
}

export async function getSatellitesDelayed(): Promise<Satellite[]> {
  await connection();
  await delay(4000);
  return SATELLITES;
}

export async function getTelemetryPromise(): Promise<TelemetrySnapshot> {
  await connection();
  await delay(6000);
  const now = new Date();
  const jitter = (now.getSeconds() % 10) * 0.4;
  return {
    timestamp: now.toISOString().replace("T", " ").slice(0, 19) + " UTC",
    temperatureC: Number((21.4 + jitter).toFixed(1)),
    velocityKmh: Number((27580 + jitter * 12).toFixed(0)),
    signalDbm: Number((-64.2 - jitter * 0.15).toFixed(1)),
    powerKw: Number((118.5 + jitter * 0.8).toFixed(1)),
    activeLinks: 14 + (now.getSeconds() % 4),
  };
}

export async function getMissionCrewDelayed(crewIds: string[]): Promise<Astronaut[]> {
  await connection();
  await delay(1200);
  return ASTRONAUTS.filter((a) => crewIds.includes(a.id));
}

export async function getMissionUpdatesDelayed(missionId: string) {
  await connection();
  await delay(1800);
  const mission = MISSIONS.find((m) => m.id === missionId);
  return mission ? mission.updates : [];
}

export async function getRelatedMissionsDelayed(relatedIds: string[]): Promise<Mission[]> {
  await connection();
  await delay(2400);
  return MISSIONS.filter((m) => relatedIds.includes(m.id));
}
