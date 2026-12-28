# Deployment strategy

## Independently deployable units

Each of the ten apps owns its Dockerfile, package, environment contract and build lifecycle:

| App | Dockerfile | Build target | Exposed port | Runtime |
|---|---|---|---|---|
| `apps/<domain>/backend` | multi-stage `node:24-alpine` (`base → deps → development/build → production`) | `production` | `4000-4004` | `node apps/<domain>/backend/dist/server.js` as non-root `node` |
| `apps/<domain>/frontend` | multi-stage `node:24-alpine` build → `nginx:1.29-alpine` | `production` | `80` inside container | static assets with SPA fallback (`infrastructure/nginx/frontend.conf`) |

Backend images install only the workspace slice needed (`pnpm install --frozen-lockfile --filter @adorzia/<domain>-backend...`), build workspace packages + app (`tsc`), then copy the built repository into the production stage (Prisma client is generated during install inside the image). Frontend images compile with `vite build` and bake `VITE_*` build args into the bundle.

## Local container workflow

- `pnpm infra:up` — core infrastructure (`docker compose up -d postgres redis rabbitmq minio keycloak nginx`).
- `pnpm apps:up` — builds and runs all 10 apps via `docker-compose.yml` + `docker-compose.apps.yml`; NGINX switches to `infrastructure/nginx/containerized.conf` and proxies to compose service names (`discovery-backend:4000`, `discovery-frontend:80`, ...). Backends use compose DNS names for PostgreSQL, Redis, RabbitMQ, MinIO and Keycloak JWKS; CORS uses the `*.adorzia.localhost` origins.
- `pnpm apps:down` — stop/remove app containers.
- Schema migrations in this workflow: run `pnpm --filter @adorzia/<domain>-backend db:migrate:deploy` from the host against the published PostgreSQL port (or as a release job in production).

## Environment and configuration

- Backend runtime config is validated by Zod at startup (`src/config/env.ts`): `NODE_ENV`, `PORT`, `DATABASE_URL`, `REDIS_URL`, `RABBITMQ_URL`, `KEYCLOAK_ISSUER`, `KEYCLOAK_AUDIENCE`, `KEYCLOAK_JWKS_URI`, `S3_*`, `CORS_ORIGINS`, `LOG_LEVEL`, optional `METRICS_TOKEN`, `TRUST_PROXY`. Invalid or missing values crash the process immediately with a readable error.
- Frontend config is build-time (`VITE_API_URL`, `VITE_API_GATEWAY_URL`, `VITE_KEYCLOAK_URL`, `VITE_KEYCLOAK_REALM`, `VITE_KEYCLOAK_CLIENT_ID`). Different environments require separate builds per artifact.
- Secrets are injected by the platform (environment/secret manager); no secret is baked into images. `.dockerignore` excludes `.env*` from build contexts.

## Production target architecture (recommended, not provisioned here)

No cloud resources are provisioned by this repository. A production deployment should:

1. Run each backend as its own service (containers or serverless container runtime) behind an HTTPS load balancer; expose only the edge gateway publicly.
2. Replace local MinIO with AWS S3 (keep the S3-compatible client code, drop `forcePathStyle` when not required).
3. Use isolated managed PostgreSQL instances (or strictly separated clusters) per domain with least-privilege roles; Keycloak on its own instance. Apply migrations via `prisma migrate deploy` release jobs before rollouts.
4. Run managed Redis with auth/TLS and RabbitMQ (e.g. Amazon MQ) with per-service vhosts/users and DLQ alerting.
5. Configure Keycloak (or managed IdP) with HTTPS `KC_HOSTNAME`, external database, no dev users, direct grants disabled, MFA/policies, and rotate client secrets where confidential clients are used.
6. Centralize logs (structured JSON from Pino), metrics (scrape `/metrics` from private network or with `METRICS_TOKEN`), traces and alerting on `/ready` and DLQ depth.
7. Set `NODE_ENV=production`, `TRUST_PROXY=1` behind the proxy, strict `CORS_ORIGINS`, and a strong `METRICS_TOKEN`.

## CI/CD

`.github/workflows/ci.yml` runs on every push and pull request:

1. pnpm 10.34.10 install with `--frozen-lockfile` (Node version from `.nvmrc`).
2. `pnpm db:generate` (Prisma clients for all five backends).
3. `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`.

Release pipelines should extend this with per-app image builds (`docker build -f apps/<domain>/<side>/Dockerfile --target production --build-arg ... .`) and environment promotion. Build context is always the repository root due to workspace dependencies.

## Rollout and reliability

- Container healthchecks hit `/health` (liveness) and can use `/ready` for gated traffic; backends already expose graceful shutdown on `SIGTERM`/`SIGINT` (HTTP server close, then database/Redis/RabbitMQ close, 10 s force exit).
- NGINX config is mounted read-only; frontend SPA containers serve immutable hashed assets with `Cache-Control: public, immutable` and `index.html` with `no-cache`.
- Use immutable image tags (git SHA) rather than `latest`; rollback by redeploying the previous tag. Database migrations are forward-only with backward-compatible expand/contract steps.
- Known scaffold gaps before production: frontend OIDC integration, real domain modules/migrations, outbox workers, dashboards/alerts as code, e2e browser tests, and container image vulnerability scanning.
