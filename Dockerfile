# Production image for self-hosting (VPS). Two targets: api and web.
FROM node:24-slim AS build
WORKDIR /app
RUN corepack enable
COPY . .
# The workspace file excludes non-linux-x64 binaries; this image targets linux/amd64 (glibc).
RUN pnpm install --frozen-lockfile
ARG VITE_CLERK_PUBLISHABLE_KEY
ENV NODE_ENV=production PORT=3000 BASE_PATH=/ VITE_CLERK_PUBLISHABLE_KEY=$VITE_CLERK_PUBLISHABLE_KEY
RUN pnpm --filter @workspace/api-server run build && pnpm --filter @workspace/beaver-data-group run build

FROM build AS api
ENV PORT=8080
USER node
CMD ["node", "--enable-source-maps", "artifacts/api-server/dist/index.mjs"]

FROM build AS web
ENV PORT=3000 PROXY_API=true INTERNAL_API_URL=http://api:8080
USER node
CMD ["node", "artifacts/beaver-data-group/server/index.mjs"]
