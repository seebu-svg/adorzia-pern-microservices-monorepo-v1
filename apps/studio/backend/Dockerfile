# Build context: repository root (docker compose / pnpm docker build -f ... .)
FROM docker.io/library/node:24-alpine AS base
RUN corepack enable
WORKDIR /repo

FROM base AS deps
COPY . .
RUN pnpm install --frozen-lockfile --filter @adorzia/studio-backend...

FROM deps AS development
ENV NODE_ENV=development
EXPOSE 4001
CMD ["pnpm", "--filter", "@adorzia/studio-backend", "dev"]

FROM deps AS build
RUN pnpm --filter @adorzia/studio-backend... build

FROM docker.io/library/node:24-alpine AS production
ENV NODE_ENV=production
WORKDIR /repo
COPY --from=build /repo /repo
USER node
EXPOSE 4001
CMD ["node", "apps/studio/backend/dist/server.js"]
