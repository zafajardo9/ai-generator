# Forge

Forge is an internal marketing workspace. A signed-in team member describes what they need and generates campaign **images**, short **video**, or **post copy** through a pluggable AI connector, then reuses the result in a post draft.

The public site is the front door, the product app is the workspace behind sign-in, and a background worker runs the long jobs that video and image generation need.

## What the system does

- Generates images, short video, and post copy from a prompt.
- Lets the team pick a connector per generation, so the AI provider is a configuration choice, not a rewrite.
- Runs generation asynchronously: a job is queued, a worker processes it, and the workspace shows `queued → running → succeeded` (or `failed`, with retry).
- Stores generated media in object storage and scopes every generation to the signed-in account.
- Hosts on Railway with separate services for the site, app, API, worker, and PostgreSQL.

Out of scope for now: billing, per-member provider keys, roles and teams, scheduling, and a rewrite of the public homepage.

## Workspace layout

| Path | Role |
| --- | --- |
| `apps/site` | Public Next.js site, static export. |
| `apps/web` | Signed-in React + Vite + TanStack Router workspace: **Studio** and **Projects**. |
| `apps/api` | Hono API on Node: better-auth accounts and sessions at `/api/auth`, projects, connectors, and generations. |
| `apps/worker` | Background service that claims and processes queued generations. |
| `packages/api-client` | Typed Hono RPC client shared with the web app. |
| `deploy/` | Local Postgres compose file, Nginx config, and the [Railway guide](deploy/railway.md). |

## How a generation flows

1. The workspace calls `POST /api/generations` with `type`, `connector` (a saved connection id or `mock`), and `prompt`.
2. The API validates input, checks the connector supports the type, inserts a `generation` row as `queued`, and returns it.
3. The worker claims queued rows with `FOR UPDATE SKIP LOCKED`, marks the row `running`, and calls the connector.
4. The worker stores the result (object storage or an inline fallback) and marks the row `succeeded` with the media URL or text, or `failed` with an error.
5. The workspace polls while a job is active, shows the status, and offers retry for failures.

## Provider connections

Each signed-in user adds their own AI provider connection in the app's **Connections** page: provider, API key, and optional base URL and model overrides. Different users can use different providers.

- Keys are encrypted at rest with AES-256-GCM using `CREDENTIALS_KEY` (falling back to `BETTER_AUTH_SECRET`) and are never returned by the API.
- The Studio lists the user's connections plus the always-available `mock` connector.
- The worker resolves the connection by owner when it processes a job, so a connection cannot be used by another account.

| Provider | Capabilities | Notes |
| --- | --- | --- |
| OpenAI | image, text | Default base `https://api.openai.com/v1`. |
| Anthropic | text | Default base `https://api.anthropic.com`. |
| DeepSeek | text | OpenAI-compatible, default base `https://api.deepseek.com`. |
| Custom | image, text | OpenAI-compatible; base URL required. |
| Mock | image, video, text | No credentials; useful for local development. |

Connectors implement one `GenerationConnector` interface, so adding a provider is an adapter rather than a fork.

## Storage

Generated media goes to an S3-compatible bucket (Cloudflare R2) when `R2_*` is configured. Without it, the mock connector stores inline data URLs, which is fine for development.

## Requirements

Node.js 22 or later, pnpm 10.10.0, and PostgreSQL.

## Develop locally

Run from the repository root.

```sh
pnpm install --frozen-lockfile
docker compose -f deploy/compose.yaml up -d --wait
```

Copy the env examples and set a secret and database URL:

```sh
cp apps/api/.env.example apps/api/.env
cp apps/worker/.env.example apps/worker/.env
node -p "require('node:crypto').randomBytes(32).toString('hex')"
```

Set `BETTER_AUTH_SECRET` in both files to the generated value. Keep the same `DATABASE_URL` in the worker and the API. `CREDENTIALS_KEY` is optional; if empty, it derives from `BETTER_AUTH_SECRET`. Add provider connections inside the app; the mock connector works without a key.

```sh
pnpm db:migrate
pnpm dev
```

`pnpm dev` starts site, web, api, and worker in Turbo's TUI: a left list of the four services where selecting one shows its logs. Use `pnpm dev:stream` for plain interleaved logs (for example in CI).

The worker runs as part of `pnpm dev`. To run only the worker:

```sh
pnpm --filter @forge/worker start
```

Open `http://localhost:3000`, follow **Open the app**, and create an account to reach the Studio. Vite runs on port 5173 and proxies `/api/*` to Hono on port 8787.

After changing the Drizzle schema, run `pnpm db:generate` and commit the generated migration.

## Checks

```sh
pnpm check   # type checks across the workspace
pnpm build   # production outputs for site, web, API, and worker
```

## Deployment

The primary target is Railway. [deploy/railway.md](deploy/railway.md) lists the services, build and start commands, environment variables, and the migrate-on-deploy step.

For a single host, build the workspace and copy `apps/site/out` and `apps/web/dist` to the directories in the [Nginx configuration](deploy/nginx.conf). Configure HTTPS for the public hostname, set `BETTER_AUTH_URL` to that HTTPS origin, provide the production database URL and auth secret, run `pnpm db:migrate`, and start Hono with `pnpm --filter @forge/api start`.

For separate origins, set `NEXT_PUBLIC_WEB_ORIGIN` on the site and `VITE_API_ORIGIN` on the web app at build time. Configure the web host to serve its SPA entry point for app routes. Set `BETTER_AUTH_URL` to the API origin and `WEB_ORIGIN` to the web origin on the API. Use same-site HTTPS origins such as `app.example.com` and `api.example.com` so the browser can send the session cookie with credentialed API requests.
