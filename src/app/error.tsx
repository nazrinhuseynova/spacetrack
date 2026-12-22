"use client";

export default function RootError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="rounded-xl border border-rose-500/30 bg-rose-950/30 p-6 text-rose-200">
      <h2 className="text-lg font-semibold">Mission Control Error</h2>
      <p className="mt-1 text-sm text-rose-300">{error.message || "Unexpected rendering error."}</p>
      <button
        type="button"
        onClick={reset}
        className="mt-4 rounded-lg bg-rose-500/20 px-4 py-2 text-sm font-semibold text-rose-100 hover:bg-rose-500/30"
      >
        Retry
      </button>
    </div>
  );
}
