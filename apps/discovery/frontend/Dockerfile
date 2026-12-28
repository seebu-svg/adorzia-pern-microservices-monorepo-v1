# Build context: repository root (docker compose / pnpm docker build -f ... .)
FROM docker.io/library/node:24-alpine AS base
RUN corepack enable
WORKDIR /repo

FROM base AS deps
COPY . .
RUN pnpm install --frozen-lockfile --filter @adorzia/discovery-frontend...

FROM deps AS development
ENV NODE_ENV=development
EXPOSE 3000
CMD ["pnpm", "--filter", "@adorzia/discovery-frontend", "dev"]

FROM deps AS build
# Vite inlines VITE_* values at build time; override per environment.
ARG VITE_API_URL=http://localhost:4000
ARG VITE_API_GATEWAY_URL=http://api.adorzia.localhost
ARG VITE_KEYCLOAK_URL=http://auth.adorzia.localhost
ARG VITE_KEYCLOAK_REALM=adorzia
ARG VITE_KEYCLOAK_CLIENT_ID=discovery-frontend
ENV VITE_API_URL=$VITE_API_URL \
    VITE_API_GATEWAY_URL=$VITE_API_GATEWAY_URL \
    VITE_KEYCLOAK_URL=$VITE_KEYCLOAK_URL \
    VITE_KEYCLOAK_REALM=$VITE_KEYCLOAK_REALM \
    VITE_KEYCLOAK_CLIENT_ID=$VITE_KEYCLOAK_CLIENT_ID
RUN pnpm --filter @adorzia/discovery-frontend... build

FROM docker.io/library/nginx:1.29-alpine AS production
COPY infrastructure/nginx/frontend.conf /etc/nginx/conf.d/default.conf
COPY --from=build /repo/apps/discovery/frontend/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1/ || exit 1
