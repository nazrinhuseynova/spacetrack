export type MissionStatus = "Active" | "Upcoming" | "Completed";

export interface MissionPhase {
  name: string;
  completed: boolean;
  date: string;
}

export interface MissionUpdate {
  id: string;
  title: string;
  timestamp: string;
  summary: string;
}

export interface Mission {
  id: string;
  name: string;
  code: string;
  launchDate: string;
  destination: string;
  status: MissionStatus;
  progress: number;
  spacecraft: string;
  image: string;
  summary: string;
  crewIds: string[];
  phases: MissionPhase[];
  updates: MissionUpdate[];
  relatedMissionIds: string[];
}

export interface Astronaut {
  id: string;
  name: string;
  country: string;
  role: string;
  agency: string;
  status: "On Orbit" | "In Training" | "Assigned";
  flights: number;
  hoursInSpace: number;
  avatar: string;
  bio: string;
}

export interface Satellite {
  id: string;
  name: string;
  orbit: "LEO" | "MEO" | "GEO" | "SSO" | "Lunar";
  status: "Nominal" | "Standby" | "Maneuvering";
  altitudeKm: number;
  inclinationDeg: number;
  operator: string;
  signalStrength: number;
}

export interface TelemetrySnapshot {
  timestamp: string;
  temperatureC: number;
  velocityKmh: number;
  signalDbm: number;
  powerKw: number;
  activeLinks: number;
}
