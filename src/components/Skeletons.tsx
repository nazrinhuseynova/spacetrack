export function CardGridSkeleton({ count = 3, label }: { count?: number; label: string }) {
  return (
    <div className="space-y-3" aria-label={`Loading ${label}`}>
      <div className="h-4 w-40 animate-pulse rounded bg-cyan-500/20" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="h-44 animate-pulse rounded-xl border border-cyan-500/15 bg-[#0d1b36]/70 p-4" />
        ))}
      </div>
    </div>
  );
}

export function TelemetrySkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Loading telemetry">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="h-28 animate-pulse rounded-xl border border-cyan-500/15 bg-[#0d1b36]/70 p-4" />
      ))}
    </div>
  );
}
