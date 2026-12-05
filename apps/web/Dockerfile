# Build from the repo root (the web app depends on packages/shared):
#   docker build -f apps/web/Dockerfile -t barakahfi-web .
FROM node:24-alpine AS base
RUN npm install -g pnpm@12.18.0
WORKDIR /repo

FROM base AS build
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./
COPY apps/web/package.json apps/web/
COPY apps/api/package.json apps/api/
COPY packages/shared/package.json packages/shared/
COPY packages/tsconfig/package.json packages/tsconfig/
RUN pnpm install --frozen-lockfile --ignore-scripts
COPY packages packages
COPY apps/web apps/web
# Next.js bakes these in at build time (the /api rewrite and the WebSocket address).
ARG API_URL=http://localhost:4000
ARG NEXT_PUBLIC_WS_URL=http://localhost:4000
ENV API_URL=$API_URL NEXT_PUBLIC_WS_URL=$NEXT_PUBLIC_WS_URL \
    BUILD_STANDALONE=true NEXT_TELEMETRY_DISABLED=1
RUN pnpm --filter @barakahfi/shared build \
 && pnpm --filter @barakahfi/web exec next build

FROM node:24-alpine AS runtime
ENV NODE_ENV=production PORT=3000 HOSTNAME=0.0.0.0 NEXT_TELEMETRY_DISABLED=1
WORKDIR /repo
COPY --from=build /repo/apps/web/.next/standalone ./
COPY --from=build /repo/apps/web/.next/static apps/web/.next/static
USER node
EXPOSE 3000
CMD ["node", "apps/web/server.js"]
