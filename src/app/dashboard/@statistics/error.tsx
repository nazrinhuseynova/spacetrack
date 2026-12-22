"use client";

export default function StatisticsSlotError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="rounded-xl border border-rose-500/30 bg-rose-950/30 p-4 text-sm text-rose-200">
      <p className="font-semibold">Statistics Slot Error</p>
      <p className="mt-1 text-xs">{error.message}</p>
      <button type="button" onClick={reset} className="mt-3 rounded bg-rose-500/20 px-3 py-1 text-xs">
        Retry
      </button>
    </div>
  );
}
