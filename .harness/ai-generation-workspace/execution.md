# Execution record: AI generation workspace

Revision: 2026-12-14. Stage: execute (implementation handoff; QA is a separate invocation).

- Spec: [context-spec.md](context-spec.md), SHA-256 `2e23a898dd9d719bf879b08b809296132be6871fc4f9de39b4e16310bb5c5bf9` — approved.
- Workflow: [workflow.md](workflow.md), SHA-256 `5720261337f5742f39f270567d4b3f553e5f77bf64d9dc79ef8868d0740dc7ea` — approved.
- Design: [AI generation workspace](../../DESIGN.md#ai-generation-workspace), SHA-256 `9dcf27c3c92206d7f3135ca3227ee6fa0ed730c7f15262340ffbc2dc69674d18` — matches.
- Environment: Windows, Node 22, pnpm 10.10.0. Docker daemon is not running and no PostgreSQL is reachable, so database-backed checks are blocked.

## Changes by requirement

| Requirement | Change | Key files |
| --- | --- | --- |
| [REQ-1] Create a generation | Zod input, session-scoped `POST /api/generations`, project ownership check, 201 response | `apps/api/src/generations/schema.ts`, `apps/api/src/generations/controllers/generations.ts`, `apps/api/src/generations/index.ts` |
| [REQ-2] Process asynchronously | `generation` table, `FOR UPDATE SKIP LOCKED` claim, process and retry, separate worker process | `apps/api/src/db/schema.ts`, `apps/api/src/generations/process.ts`, `apps/api/src/generations/worker.ts`, `apps/worker/src/index.ts` |
| [REQ-3] Pluggable connectors | `GenerationConnector` interface, mock connector, OpenAI-compatible connector, Replicate video connector, registry | `apps/api/src/generations/connectors/types.ts`, `mock.ts`, `openai.ts`, `replicate.ts`, `index.ts` |
| [REQ-4] Store and serve media | `MediaStorage` with R2 (`aws4fetch`) and inline data-URL fallback; owner-scoped keys and reads | `apps/api/src/storage/index.ts`, `apps/api/src/generations/process.ts` |
| [REQ-5] Workspace UI | Studio with connector select, type tabs, prompt, live status, result gallery, post draft, retry | `apps/web/src/features/generation/Workspace.tsx`, `api.ts`, `types.ts`, `apps/web/src/main.tsx` |
| [REQ-6] Accessibility and motion | Token layer, focus-visible, 44px targets, `aria-live`, alt text, reduced-motion branch, 30ms stagger, success pulse | `apps/web/src/styles.css` |
| [REQ-7] Deploy on Railway | Service commands, env, migrate-on-deploy, health, worker notes; env examples and Turbo env passthrough | `deploy/railway.md`, `apps/api/.env.example`, `apps/worker/.env.example`, `turbo.json` |

Also: `apps/api/package.json` exports `./worker`; `apps/api/src/app.ts` mounts `/api/generations`; `apps/api/src/env.ts` adds provider, storage, and worker env; `apps/api/drizzle/0001_wooden_shape.sql` adds the table.

## Verification

| Check | Requirement | Status | Evidence |
| --- | --- | --- | --- |
| V1 Type check | [REQ-1]–[REQ-7] | Pass | `pnpm check`: 5 successful, 5 total across api, web, site, worker, api-client. Re-run after the env and redirect fixes: still 5/5. |
| V2 Build | [REQ-1]–[REQ-7] | Pass | `pnpm build`: api `dist/server.js` 19.81 KB; web `dist` (CSS 4.72 KB, JS 375 KB); site static export; worker `tsc --noEmit`. Re-run after fixes: still passes. Turbo warns that the worker build emits no files (type-check only). |
| V3 Migration | [REQ-2], [REQ-4] | Blocked | `pnpm db:generate` created `apps/api/drizzle/0001_wooden_shape.sql` with the table, both FKs, and both indexes. `pnpm db:migrate` was not run: Docker daemon unavailable and no local PostgreSQL. |
| V4 Mock flow | [REQ-1], [REQ-2], [REQ-3], [REQ-5] | Blocked (partial) | API `GET /api/health` → `200 {"status":"ok"}`; `/api/generations` and `/api/generations/connectors` → `401` unauthenticated. Mock connector returned image and video SVG (943 bytes) and text; inline storage returned a `data:image/svg+xml;base64,…` URL. Full queued→running→succeeded flow needs the database. |
| V5 Ownership | [REQ-2], [REQ-4] | Blocked | `ownerId` filters every read and the retry update; not exercised without a database. |
| V6 Retry | [REQ-2] | Blocked | `POST /api/generations/:id/retry` implemented with a `failed`-only guard; not exercised. |
| V7 UI access | [REQ-5], [REQ-6] | Blocked | Web builds; keyboard, 360/768/1280 widths, and reduced motion were not verified in a browser because the stack was not running. |
| V8 Railway | [REQ-7] | Skipped | Not deployed. Worker entry resolves and starts; the loop attempted the claim query and logged `ECONNREFUSED` against the missing database, then stopped on abort as expected. |

## Notes and deviations

- The DB claim loop replaces `pg-boss`, matching the spec's recorded default; move to `pg-boss` only if retries or scheduling are needed.
- R2 uses `aws4fetch` (added dependency). Without R2 env the inline adapter stores data URLs.
- The app root and post-sign-in now land on `/workspace` instead of `/dashboard`; `Projects` remains at `/dashboard`.
- The worker runs on `tsx` (no emitted bundle); its `build` script is a type check.
- Empty optional environment values (for example `OPENAI_API_KEY=`) are treated as unset, so a copied `.env.example` starts without provider keys.
- The public homepage (`apps/site`) is untouched and still carries the prior "AI projects" copy; the approved chatbot-homepage workflow remains unexecuted and is outside this spec.

## QA handoff

Start PostgreSQL (for example `docker compose -f deploy/compose.yaml up -d --wait`), copy `apps/api/.env.example` to `.env`, set `BETTER_AUTH_SECRET`, run `pnpm db:migrate`, then `pnpm dev` plus `pnpm --filter @forge/worker start`. Run V3–V7, then deploy to Railway for V8.
