# SpaceTrack — Space Mission Control

Next.js App Router homework project implementing independent Suspense streaming, Parallel Routes slots, Cache Components (`cacheComponents: true`), tag invalidation, and Partial Prerendering.

## Setup

```bash
npm install
npm run build
npm run start
```

## Verification Checklist

1. Home (`/`): Verify static header/hero renders immediately while Active Missions (2s), Crew Roster (3s), Satellite Info (4s), and Live Telemetry (6s via React `use()`) stream independently.
2. Missions (`/missions`): Test search, status filtering, launch-date sorting, and cache invalidation button.
3. Mission Detail (`/missions/[id]`): Verify isolated Suspense sections for crew, updates, and related missions; test `/missions/non-existent` for `not-found.tsx`.
4. Dashboard (`/dashboard` & `/dashboard/telemetry`): Soft-navigate to `/dashboard/telemetry`, hard-refresh to verify `default.tsx` fallbacks on `@missions` and `@crew`, and test independent slot `error.tsx` isolation.
