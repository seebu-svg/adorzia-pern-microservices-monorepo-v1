# Build context: repository root (docker compose / pnpm docker build -f ... .)
FROM docker.io/library/node:24-alpine AS base
RUN corepack enable
WORKDIR /repo

FROM base AS deps
COPY . .
RUN pnpm install --frozen-lockfile --filter @adorzia/discovery-backend...

FROM deps AS development
ENV NODE_ENV=development
EXPOSE 4000
CMD ["pnpm", "--filter", "@adorzia/discovery-backend", "dev"]

FROM deps AS build
RUN pnpm --filter @adorzia/discovery-backend... build

FROM docker.io/library/node:24-alpine AS production
ENV NODE_ENV=production
WORKDIR /repo
COPY --from=build /repo /repo
USER node
EXPOSE 4000
CMD ["node", "apps/discovery/backend/dist/server.js"]
