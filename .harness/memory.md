# Project memory

Durable, user-confirmed conventions for `ai-generator`. One bullet per entry with the date it was locked. This file was corrected on 2026-12-14 after an initial stale read reported the repo as empty; the entries below match the observed source.

- **Workspace (observed 2026-12-14):** pnpm 10.10 + Turborepo monorepo. `apps/site` (Next.js 16 App Router, static export) is the public site. `apps/web` (React 19 + Vite + TanStack Router + TanStack Query SPA) is the signed-in product app. `apps/api` (Hono 4 + Drizzle + PostgreSQL) is the API and auth. `packages/api-client` is the typed client via `hono/client` and the exported `AppType`.
- **Auth (existing, 2026-12-14):** email + password via `better-auth` + Drizzle on PostgreSQL; sessions at `/api/auth`; project reads and writes are scoped by `ownerId`.
- **Hosting (locked 2026-12-14):** Railway, one service per app plus a Railway Postgres; generated media goes to an S3-compatible bucket (e.g. Cloudflare R2). The current `deploy/` Nginx + compose setup is local/single-host only and is not the Railway topology.
- **Generation (locked 2026-12-14):** async job model — creating a generation returns a job id, a worker processes it and writes output to object storage, and the client polls or listens on SSE. Connectors implement one `GenerationConnector` interface (`generateImage`, `generateVideo`, `generateText`). No worker, generation routes, or connector seam exist yet.
- **Queue (locked 2026-12-14):** start with `pg-boss` (Postgres-backed, no extra service); move to Redis + BullMQ only if throughput demands it.
- **Design scope (locked 2026-12-14):** `DESIGN.md` documents the public site and, from this date, a proposed product-app AI generation workspace. Motion standards apply to both surfaces.
- **Open (not locked):** product scope (approved "simple chatbot" homepage vs an AI image/video content generator), which AI provider(s) the connectors wrap, connector credential ownership, and media storage. These are recorded as open decisions in `DESIGN.md`.
