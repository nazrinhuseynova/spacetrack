import { Suspense } from "react";
import { getTelemetryPromise } from "@/lib/space-data";
import { TelemetrySkeleton } from "@/components/Skeletons";
import { use } from "react";
import { TelemetrySnapshot } from "@/types/space";

function TelemetryMetrics({ promise }: { promise: Promise<TelemetrySnapshot> }) {
  const t = use(promise);
  return (
    <div className="space-y-2.5 text-sm">
      <div className="rounded-lg bg-[#0d1b36] p-3 flex justify-between">
        <span className="text-slate-400">Temperature</span>
        <span className="font-semibold text-cyan-300">{t.temperatureC} C</span>
      </div>
      <div className="rounded-lg bg-[#0d1b36] p-3 flex justify-between">
        <span className="text-slate-400">Velocity</span>
        <span className="font-semibold text-cyan-300">{t.velocityKmh.toLocaleString()} km/h</span>
      </div>
      <div className="rounded-lg bg-[#0d1b36] p-3 flex justify-between">
        <span className="text-slate-400">Signal</span>
        <span className="font-semibold text-cyan-300">{t.signalDbm} dBm</span>
      </div>
      <div className="rounded-lg bg-[#0d1b36] p-3 flex justify-between">
        <span className="text-slate-400">Power</span>
        <span className="font-semibold text-cyan-300">{t.powerKw} kW</span>
      </div>
      <p className="text-xs text-slate-400">Updated: {t.timestamp}</p>
    </div>
  );
}

export default function StatisticsTelemetryPage() {
  const telemetryPromise = getTelemetryPromise();
  return (
    <section className="space-y-3 rounded-xl border border-cyan-400/40 bg-[#091326] p-4">
      <h2 className="text-base font-semibold text-cyan-300">Live Telemetry Slot</h2>
      <Suspense fallback={<TelemetrySkeleton />}>
        <TelemetryMetrics promise={telemetryPromise} />
      </Suspense>
    </section>
  );
}
