# CraveRadar

Real-time geospatial street-food discovery — the intersection of Uber (live
location), Zomato (reviews) and Instagram (media feeds), built for vendors who
**don't stay in one place**.

This repository is a **Turborepo monorepo** with strict OOP / Domain-Driven
boundaries so web, mobile, and the API can share one type system.

## Structure

```
crave-radar/
├── apps/
│   ├── web/          # Next.js 15 (App Router) — landing page [DEPLOYABLE]
│   └── api/          # Node + Express OOP skeleton (vendor module) [scaffold]
├── packages/
│   ├── types/        # @crave-radar/types — shared domain model (the source of truth)
│   └── config/       # @crave-radar/config — shared tsconfig presets
├── turbo.json
├── pnpm-workspace.yaml
└── vercel.json       # web app deploy config
```

> Future: `apps/mobile/` (React Native + Expo) plugs in here and reuses
> `packages/types` and a shared `packages/ui`.

## Prerequisites

- Node `>= 20` (`.nvmrc` pins 20)
- pnpm `>= 9` (`corepack enable` if you don't have it)

## Getting started

```bash
pnpm install          # install every workspace
pnpm dev              # run all apps in dev (web :3000, api :4000)
pnpm build            # production build of everything
pnpm --filter @crave-radar/web dev   # run just the web app
```

Copy the env templates before running the API:

```bash
cp apps/web/.env.example apps/web/.env.local
cp apps/api/.env.example apps/api/.env
```

## Deploying the landing page (Vercel)

The dummy deploy is the **web** app only.

1. Import this repo in Vercel.
2. Vercel auto-detects `vercel.json` — leave the **Root Directory** as the repo
   root (the config filters the build to `@crave-radar/web`).
3. Set `NEXT_PUBLIC_SITE_URL` to your production domain.
4. Deploy. 🚀

## Architecture notes

- **OOP everywhere on the backend.** Controllers depend on services, services
  depend on a repository *interface* (`IRepository`), not on a datastore — see
  `apps/api/src/modules/vendor`. Swap the in-memory repo for Mongoose/Redis
  without touching business logic.
- **One domain model.** `@crave-radar/types` is imported by both web and api so a
  `Vendor` means the same thing everywhere.
- **Planned scale enablers** (per the architecture blueprint): Redis GEO for live
  vendor positions, Socket.io for location streaming, Kafka for fan-out events,
  S3/R2 + CDN for media. These are not yet wired up.

## ⚠️ Security note

The previous prototype committed a live MongoDB connection string in `db.js`.
That file has been removed and credentials now come from `MONGODB_URI` (env only,
gitignored). **Rotate that database password in MongoDB Atlas** — anything once
committed to git history should be considered compromised.
