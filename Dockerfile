FROM node:22-bookworm-slim AS base
ENV CI=true
RUN npm install -g pnpm@10.10.0
WORKDIR /app

# Install workspace dependencies from the lockfile before copying source so
# source edits do not invalidate this layer.
FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml tsconfig.base.json ./
COPY apps/api/package.json apps/api/package.json
COPY apps/worker/package.json apps/worker/package.json
COPY apps/web/package.json apps/web/package.json
COPY apps/site/package.json apps/site/package.json
COPY packages/api-client/package.json packages/api-client/package.json
RUN pnpm install --frozen-lockfile

FROM deps AS build-api
COPY . .
RUN pnpm --filter @forge/api build

FROM deps AS build-web
COPY . .
ARG VITE_API_ORIGIN=""
ENV VITE_API_ORIGIN=${VITE_API_ORIGIN}
RUN pnpm --filter @forge/web build

FROM deps AS build-site
COPY . .
ARG NEXT_PUBLIC_WEB_ORIGIN=""
ENV NEXT_PUBLIC_WEB_ORIGIN=${NEXT_PUBLIC_WEB_ORIGIN}
RUN pnpm --filter @forge/site build

# API and migration runtime. Includes the API source and Drizzle config so the
# same image can run `db:migrate` before the API starts.
FROM base AS api
ENV NODE_ENV=production
COPY --from=build-api /app/package.json ./package.json
COPY --from=build-api /app/pnpm-workspace.yaml ./pnpm-workspace.yaml
COPY --from=build-api /app/pnpm-lock.yaml ./pnpm-lock.yaml
COPY --from=build-api /app/tsconfig.base.json ./tsconfig.base.json
COPY --from=build-api /app/node_modules ./node_modules
COPY --from=build-api /app/apps/api ./apps/api
COPY --from=build-api /app/packages ./packages
EXPOSE 8787
USER node
CMD ["node", "apps/api/dist/server.js"]

# Worker runtime. The worker runs TypeScript through tsx and imports
# @forge/api/worker, so it needs the API source and the workspace node_modules.
FROM base AS worker
ENV NODE_ENV=production
COPY --from=build-api /app/package.json ./package.json
COPY --from=build-api /app/pnpm-workspace.yaml ./pnpm-workspace.yaml
COPY --from=build-api /app/pnpm-lock.yaml ./pnpm-lock.yaml
COPY --from=build-api /app/tsconfig.base.json ./tsconfig.base.json
COPY --from=build-api /app/node_modules ./node_modules
COPY --from=build-api /app/apps/api ./apps/api
COPY --from=build-api /app/apps/worker ./apps/worker
COPY --from=build-api /app/packages ./packages
USER node
CMD ["pnpm", "--dir", "apps/worker", "run", "start"]

# Static web app (Vite build) served by Nginx with SPA fallback.
FROM nginx:alpine AS web
COPY deploy/docker/nginx-web.conf /etc/nginx/conf.d/default.conf
COPY --from=build-web /app/apps/web/dist /usr/share/nginx/html
EXPOSE 80

# Static marketing site (Next.js export) served by Nginx.
FROM nginx:alpine AS site
COPY deploy/docker/nginx-site.conf /etc/nginx/conf.d/default.conf
COPY --from=build-site /app/apps/site/out /usr/share/nginx/html
EXPOSE 80
