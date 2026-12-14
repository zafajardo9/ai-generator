# Deploy on Railway

Railway runs five services plus a Postgres plugin. Build from the repository root so the pnpm workspace resolves.

| Service | Source | Build | Start |
| --- | --- | --- | --- |
| `site` | `apps/site` | `pnpm install --frozen-lockfile && pnpm --filter @forge/site build` | Static: serve `apps/site/out` |
| `web` | `apps/web` | `pnpm install --frozen-lockfile && pnpm --filter @forge/web build` | Static: serve `apps/web/dist` |
| `api` | `apps/api` | `pnpm install --frozen-lockfile && pnpm --filter @forge/api build` | `pnpm --filter @forge/api start` |
| `worker` | `apps/worker` | `pnpm install --frozen-lockfile` | `pnpm --filter @forge/worker start` |
| `postgres` | Railway plugin | - | - |

Run migrations once per deploy from the `api` service (release step or one-off):

```sh
pnpm --filter @forge/api db:migrate
```

## Environment

Set these on `api` and `worker`:

- `DATABASE_URL` — Railway Postgres connection string.
- `BETTER_AUTH_URL` — the API HTTPS origin, e.g. `https://api.example.com`.
- `BETTER_AUTH_SECRET` — 32+ random bytes.
- `WEB_ORIGIN` — the web app HTTPS origin, e.g. `https://app.example.com`.
- `CREDENTIALS_KEY` — 32+ byte secret used to encrypt stored provider keys; if unset, it derives from `BETTER_AUTH_SECRET`.
- `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET`, `R2_PUBLIC_BASE_URL` — object storage. Without these the mock connector stores inline data URLs.
- `WORKER_POLL_MS` — worker poll interval, default `2000`.

Provider keys are not set in the environment. Each user adds their provider and key in the app's **Connections** page.

Set `VITE_API_ORIGIN` on `web` at build time to the API origin, and `NEXT_PUBLIC_WEB_ORIGIN` on `site` to the web origin.

## Hosts and cookies

Use same-site HTTPS origins such as `app.example.com`, `api.example.com`, and `www.example.com` so the session cookie is sent with credentialed API requests. If `WEB_ORIGIN` is set, the API enables CORS for that exact origin.

## Health and verification

`GET /api/health` returns `{ "status": "ok" }`. After deploy, sign in, create an image, a video, and a post copy; confirm the status moves `queued → running → succeeded`. The mock connector works without any provider key; add a provider connection in **Connections** to use a real provider.

## Worker

The worker is a separate process and service. It claims queued generations with `FOR UPDATE SKIP LOCKED`, calls the configured connector, stores the result, and updates the row. Scaling the worker service increases throughput without touching the API.
