# syntax=docker/dockerfile:1
# Images de production : `api` (API, migrations, outil d'administration) et `web` (rendu serveur, fichiers statiques).
FROM node:24.22.3-bookworm-slim AS base
ENV PNPM_HOME=/pnpm COREPACK_ENABLE_DOWNLOAD_PROMPT=0 CI=true
ENV PATH=$PNPM_HOME:$PATH
WORKDIR /app
RUN corepack enable && corepack prepare pnpm@10.30.1 --activate

FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY artifacts/api-server/package.json artifacts/api-server/
COPY artifacts/beaver-data-group/package.json artifacts/beaver-data-group/
COPY lib/api-client-react/package.json lib/api-client-react/
COPY lib/api-spec/package.json lib/api-spec/
COPY lib/api-zod/package.json lib/api-zod/
COPY lib/content/package.json lib/content/
COPY lib/db/package.json lib/db/
COPY scripts/package.json scripts/
RUN --mount=type=cache,id=bdg-pnpm,target=/pnpm/store pnpm install --frozen-lockfile --child-concurrency=2

FROM deps AS build
COPY . .
ENV NODE_ENV=production NODE_OPTIONS=--max-old-space-size=1536
# L'un après l'autre : le serveur est partagé avec d'autres applications.
RUN pnpm --filter @workspace/api-server run build
RUN pnpm --filter @workspace/beaver-data-group run build
# Dépendances d'exécution seules, isolées par service.
RUN --mount=type=cache,id=bdg-pnpm,target=/pnpm/store \
    pnpm --filter @workspace/api-server deploy --prod --legacy /out/api && \
    pnpm --filter @workspace/beaver-data-group deploy --prod --legacy /out/web

FROM node:24.22.3-bookworm-slim AS runtime
ENV NODE_ENV=production
RUN rm -rf /usr/local/lib/node_modules /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack /opt/yarn-*
WORKDIR /app

FROM runtime AS api
ENV PORT=8080 MIGRATIONS_DIR=/app/migrations NODE_OPTIONS=--enable-source-maps
COPY --from=build --chown=root:root /out/api/node_modules ./node_modules
COPY --from=build --chown=root:root /app/artifacts/api-server/dist ./dist
COPY --chown=root:root lib/db/migrations ./migrations
USER node
EXPOSE 8080
CMD ["node", "dist/index.mjs"]

FROM runtime AS web
ENV PORT=3000 INTERNAL_API_URL=http://beaverdatagroup-api:8080
COPY --from=build --chown=root:root /out/web/node_modules ./node_modules
COPY --from=build --chown=root:root /app/artifacts/beaver-data-group/dist ./dist
COPY --chown=root:root artifacts/beaver-data-group/server ./server
COPY --chown=root:root artifacts/beaver-data-group/package.json ./
USER node
EXPOSE 3000
CMD ["node", "server/index.mjs"]
