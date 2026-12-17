# Deploy on Railway

Railway runs four application services, a daily cleanup job and Postgres. Build from the repository root so the pnpm workspace resolves.

## Provisioning

[Forge infrastructure](../.railway/railway.ts) defines these resources using [Railway Infrastructure as Code](https://docs.railway.com/infrastructure-as-code). Its GitHub source is `zafajardo9/ai-generator` on `main`. Confirm that branch contains the release and grant Railway access to the repository before deploying.

1. Sign in with the Railway CLI and link this directory to the intended Forge project and environment. The project name in the file does not select the destination.
2. Set the shared variables `API_ORIGIN`, `WEB_ORIGIN`, `BETTER_AUTH_SECRET`, `CREDENTIALS_KEY`, the two Replicate values and all five R2 values described below. Use same-site HTTPS origins. The definition maps the origins to each service and references the provisioned database directly.
3. Run `railway config plan` and inspect the target and changes before `railway config apply`. Configure public domains for site, web and API matching the chosen origins. Keep the worker and Postgres private.
4. Check the API migration and health probe before testing Studio. The API runs `pnpm db:migrate` as its pre-deploy command. Do not run a second migration step for the same release.

For a local rehearsal, set `TEST_DATABASE_URL` to an isolated local PostgreSQL database named `forge_test` and run `pnpm test:deploy`. This builds all four services from the current checkout and exercises registration and a mock job in Chromium. It uses local ports 4173, 4174 and 18787. Live provider settings are disabled for this test.

## Service commands

| Service | Source | Build | Start |
| --- | --- | --- | --- |
| `site` | `apps/site` | `pnpm install --frozen-lockfile && pnpm --filter @forge/site build` | `pnpm exec serve --no-clipboard apps/site/out` |
| `web` | `apps/web` | `pnpm install --frozen-lockfile && pnpm --filter @forge/web build` | `pnpm exec serve --no-clipboard --single apps/web/dist` |
| `api` | `apps/api` | `pnpm install --frozen-lockfile && pnpm --filter @forge/api build` | `pnpm --filter @forge/api start` |
| `worker` | `apps/worker` | `pnpm install --frozen-lockfile && pnpm --filter @forge/worker build` | `pnpm --filter @forge/worker start` |
| `postgres` | Railway plugin | - | - |

## Environment

Set these on `api` and `worker`:

- `DATABASE_URL` — Railway Postgres connection string.
- `BETTER_AUTH_URL` — the API HTTPS origin, e.g. `https://api.example.com`.
- `BETTER_AUTH_SECRET` — 32+ random bytes.
- `WEB_ORIGIN` — the web app HTTPS origin, e.g. `https://app.example.com`.
- `CREDENTIALS_KEY` — 32+ byte secret used to encrypt stored provider keys; if unset, it derives from `BETTER_AUTH_SECRET`.
- `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET`, `R2_PUBLIC_BASE_URL` — object storage. Without these the mock connector stores inline data URLs.
- `WORKER_POLL_MS` — worker poll interval, default `2000`.

Users add their text and image keys in **Connections**. To enable shared Replicate video for all signed-in users, set `REPLICATE_API_TOKEN` and `REPLICATE_VIDEO_VERSION` on both API and worker. Choose a version accepting a prompt and returning a video URL. Set all five R2 variables for real media. Incomplete configuration rejects uploads and the inline fallback rejects files over 1 MiB.

Set `VITE_API_ORIGIN` on `web` at build time to the API origin, and `NEXT_PUBLIC_WEB_ORIGIN` on `site` to the web origin.

## Worker operations

Apply migrations before rolling out the API and worker. Each user can have five active jobs. Jobs have three attempts with one and two seconds of backoff. Each attempt times out after 15 minutes. Workers reclaim abandoned claims after 20 minutes. Manual retry starts a fresh cycle. A provider may still charge for an interrupted request.

Filter Railway logs for `generation.claimed`, `generation.retry_scheduled`, `generation.succeeded` and `generation.failed`. Set `WORKER_FAILURE_WEBHOOK` on the worker for a JSON POST on terminal failure. Alert delivery is best effort. Check `worker.alert_failed` if delivery fails.

## Retention

Keep completed generations for 30 days. The `cleanup` Railway service runs `pnpm --filter @forge/api cleanup` on `0 3 * * *` (daily at 03:00 UTC). It deletes succeeded and failed rows older than 30 days since their last update, including prompts, text and inline results. Queued and running rows remain.

Merge [the Forge rule](r2-lifecycle.json) into the bucket's existing [R2 lifecycle configuration](https://developers.cloudflare.com/api/r2/buckets/lifecycle/methods/replace/). Preserve unrelated rules when replacing the configuration. Confirm the enabled prefix is `generations/` and the age is 2,592,000 seconds. This expires uploads after 30 days, including objects left by failed attempts or removed accounts. Older keys outside this prefix need separate review. Verify the scheduled job logs `retention.completed` and a removal count.

## Hosts and cookies

Use same-site HTTPS origins such as `app.example.com`, `api.example.com`, and `www.example.com` so the session cookie is sent with credentialed API requests. If `WEB_ORIGIN` is set, the API enables CORS for that exact origin.

## Health and verification

`GET /api/health` returns `{ "status": "ok" }`. After deploy, sign in, create an image, a video, and a post copy; confirm the status moves `queued → running → succeeded`. The mock connector works without any provider key; add a provider connection in **Connections** to use a real provider.

## Worker

The worker is a separate process and service. It claims queued generations with `FOR UPDATE SKIP LOCKED`, calls the configured connector, stores the result, and updates the row. Scaling the worker service increases throughput without touching the API.
