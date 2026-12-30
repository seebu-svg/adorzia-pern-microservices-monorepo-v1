# Adorzia

Production-oriented monorepo foundation for **Adorzia**, built as domain-driven PERN microservices. Every product domain is an independent application (React frontend + Express backend + privately owned PostgreSQL database) with centralized authentication through Keycloak, a single NGINX edge/API gateway, and shared messaging, caching, object storage and observability infrastructure.

The repository contains the full local stack: shared packages, infrastructure configuration, private per-domain databases with migrations and idempotent seeds, event-driven backend APIs (Studio owner content and internal catalog API, Admin/Brands/Spotlight decisions and moderation, Discovery public catalog + verification projections), and frontends wired to the live APIs with fixture fallbacks for SSR and offline development.

## Architecture at a glance

```mermaid
flowchart LR
  Browser[Browser] -->|*.adorzia.localhost :80| NGINX[NGINX edge + API gateway]
  NGINX --> DiscoveryFE[discovery frontend :3000]
  NGINX --> StudioFE[studio frontend :3001]
  NGINX --> BrandsFE[brands frontend :3002]
  NGINX --> AdminFE[admin frontend :3003]
  NGINX --> SpotlightFE[spotlight frontend :3004]
  NGINX -->|auth.adorzia.localhost| KC[Keycloak :8080]
  NGINX -->|api.adorzia.localhost /api/v1/<domain>/*| API{Gateway rewrite}
  API --> DiscoveryBE[discovery backend :4000]
  API --> StudioBE[studio backend :4001]
  API --> BrandsBE[brands backend :4002]
  API --> AdminBE[admin backend :4003]
  API --> SpotlightBE[spotlight backend :4004]
  DiscoveryBE --> DiscoveryDB[(discovery_db)]
  StudioBE --> StudioDB[(studio_db)]
  BrandsBE --> BrandsDB[(brands_db)]
  AdminBE --> AdminDB[(admin_db)]
  SpotlightBE --> SpotlightDB[(spotlight_db)]
  KC --> IdentityDB[(identity_db)]
  DiscoveryBE & StudioBE & BrandsBE & AdminBE & SpotlightBE --> Redis[(Redis :6379)]
  DiscoveryBE & StudioBE & BrandsBE & AdminBE & SpotlightBE --> MQ[(RabbitMQ adorzia.events)]
  DiscoveryBE & StudioBE & BrandsBE & AdminBE & SpotlightBE --> MinIO[(MinIO :9000)]
  Prometheus[Prometheus :9090] -->|/metrics| DiscoveryBE & StudioBE & BrandsBE & AdminBE & SpotlightBE
  Grafana[Grafana :3100] --> Prometheus
```

Full details: [docs/architecture.md](docs/architecture.md).

Local host-run development reaches Keycloak directly at `http://localhost:8080` (`KEYCLOAK_HOSTNAME=http://localhost:8080`, issuer `http://localhost:8080/realms/adorzia`) instead of through NGINX. `auth.adorzia.localhost` remains the staging/production NGINX auth hostname; the local rootless Podman NGINX connectivity issue is tracked in [docs/runbooks.md](docs/runbooks.md#runbook-nginx-gateway-502--auth-hostname-connectivity-rootless-podman).

## Repository layout

```
adorzia/
├── apps/
│   ├── discovery/{frontend,backend}   # adorzia.localhost      :3000 / :4000  discovery_db
│   ├── studio/{frontend,backend}      # studio.adorzia.localhost :3001 / :4001  studio_db
│   ├── brands/{frontend,backend}      # brands.adorzia.localhost :3002 / :4002  brands_db
│   ├── admin/{frontend,backend}       # admin.adorzia.localhost  :3003 / :4003  admin_db
│   └── spotlight/{frontend,backend}   # spotlight.adorzia.localhost :3004 / :4004 spotlight_db
├── packages/                          # 10 shared workspace packages
│   ├── api-client/  auth/  config/  eslint-config/  event-contracts/
│   ├── logger/  types/  typescript-config/  ui/  validation/
├── infrastructure/                    # NGINX, Keycloak realm, Postgres init, RabbitMQ,
│                                      # Redis, Prometheus, Grafana provisioning
├── scripts/                           # setup.mjs, health.mjs, db-reset.mjs
├── docs/                              # architecture, standards, security, ...
├── docker-compose.yml                 # core infrastructure
├── docker-compose.monitoring.yml      # optional Prometheus + Grafana
├── docker-compose.apps.yml            # optional fully containerized apps
└── .github/workflows/ci.yml
```

## Prerequisites

- **Node.js** `>=20.19.0` (`.nvmrc` pins `20.19.2`; container images use `node:24-alpine`)
- **pnpm** `10.34.10` (declared via `packageManager`; activate with `corepack enable` or call `corepack pnpm`)
- **Docker Compose v2**, or Podman with its Docker-Compose compatible provider (`docker compose` emulated by podman works; `host.containers.internal` resolves to the host). On rootless Podman, binding port 80 may require `ADORZIA_HTTP_PORT=<port>` in `.env` (default `80`; see Troubleshooting).
- Free local ports: `80`, `3000-3004`, `4000-4004`, `5432`, `5672`, `6379`, `8080`, `9000-9001`, `15672` (and `9090`, `3100` for monitoring)

## Quick start

```bash
# 1. Install dependencies (runs prisma generate for each backend postinstall)
corepack pnpm install

# 2. Create local .env files from .env.example (never overwrites existing files)
#    Use `pnpm run setup`: bare `pnpm setup` is pnpm's own shell configuration command.
corepack pnpm run setup

# 3. Start infrastructure: PostgreSQL, Redis, RabbitMQ, MinIO, Keycloak, NGINX
corepack pnpm infra:up

# 4. Generate Prisma clients, apply migrations and load idempotent demo data
corepack pnpm db:generate
corepack pnpm db:migrate
corepack pnpm db:seed

# 5. Start all 10 apps with hot reload
corepack pnpm dev
```

> If `pnpm` is not on your `PATH`, either activate corepack or use `corepack pnpm ...` / `npx pnpm@10.34.10 ...` everywhere below.

Verify everything is up:

```bash
corepack pnpm health      # backend liveness required; frontends/gateway/infra informational
```

## Local URLs

| Domain      | Frontend (via NGINX)               | Frontend fallback     | Backend direct        | Gateway API                                          |
| ----------- | ---------------------------------- | --------------------- | --------------------- | ---------------------------------------------------- |
| Discovery   | http://adorzia.localhost           | http://localhost:3000 | http://localhost:4000 | http://api.adorzia.localhost/api/v1/discovery/health |
| Studio      | http://studio.adorzia.localhost    | http://localhost:3001 | http://localhost:4001 | http://api.adorzia.localhost/api/v1/studio/health    |
| Brands      | http://brands.adorzia.localhost    | http://localhost:3002 | http://localhost:4002 | http://api.adorzia.localhost/api/v1/brands/health    |
| Admin       | http://admin.adorzia.localhost     | http://localhost:3003 | http://localhost:4003 | http://api.adorzia.localhost/api/v1/admin/health     |
| Spotlight   | http://spotlight.adorzia.localhost | http://localhost:3004 | http://localhost:4004 | http://api.adorzia.localhost/api/v1/spotlight/health |
| Auth        | http://auth.adorzia.localhost      | http://localhost:8080 | —                     | —                                                    |
| API gateway | http://api.adorzia.localhost       | http://localhost:80   | —                     | —                                                    |

`http://auth.adorzia.localhost` is the staging/production NGINX auth host. Locally Keycloak is configured with `KEYCLOAK_HOSTNAME=http://localhost:8080`, so login, token refresh, logout and frontend OIDC defaults all use `http://localhost:8080` directly; backends default to `KEYCLOAK_ISSUER=http://localhost:8080/realms/adorzia` (see [docs/authentication.md](docs/authentication.md#issuer-and-hostname-configuration)).

Each backend also exposes (direct or through the gateway):

| Endpoint              | Purpose                                                                  |
| --------------------- | ------------------------------------------------------------------------ |
| `GET /health`         | Liveness (always 200 when the process is up)                             |
| `GET /ready`          | Readiness (PostgreSQL, Redis, RabbitMQ, S3/MinIO checks; 200 or 503)     |
| `GET /api/v1/info`    | Service metadata (name, version, environment, API prefix)                |
| `GET /api/v1/auth/me` | Protected probe — requires a valid Keycloak bearer token (401 otherwise) |
| `GET /docs`           | Swagger UI (OpenAPI 3.1 document at `/docs/openapi.json`)                |
| `GET /metrics`        | Prometheus metrics (restricted in production)                            |

## Infrastructure access

All credentials below are **local development placeholders** — see [docs/security.md](docs/security.md).

| Service         | Address                                                                                      | Credentials / notes                                                                                                                                                                                        |
| --------------- | -------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PostgreSQL 17.6 | `localhost:5432`                                                                             | Admin `adorzia` / `local_dev_only_change_me`; per-service users `{service}_user` / `local_{service}_only`; Keycloak `kc_user` / `local_identity_only_change_me`                                            |
| Redis 7.4       | `localhost:6379`                                                                             | Dev-only, no auth, AOF persistence                                                                                                                                                                         |
| RabbitMQ 4.1    | `localhost:5672`, management http://localhost:15672                                          | `adorzia` / `local_dev_only_change_me`; exchanges `adorzia.events`, `adorzia.events.dlx`                                                                                                                   |
| MinIO           | API http://localhost:9000, console http://localhost:9001                                     | `minioadmin` / `local_dev_only_change_me`; bucket `adorzia-local` is created automatically at container startup via `MINIO_DEFAULT_BUCKETS` (pinned `bitnamilegacy/minio` image, see `docker-compose.yml`) |
| Keycloak 26.4   | http://localhost:8080 (local; staging/production http://auth.adorzia.localhost behind NGINX) | Admin `kcadmin` / `local_dev_only_change_me`; realm `adorzia`; dev test users described in [docs/authentication.md](docs/authentication.md)                                                                |
| Prometheus v3.8 | http://localhost:9090                                                                        | Optional monitoring profile                                                                                                                                                                                |
| Grafana 12.3    | http://localhost:3100                                                                        | `admin` / `local_dev_only_change_me`; Prometheus datasource provisioned                                                                                                                                    |

Databases: `discovery_db`, `studio_db`, `brands_db`, `admin_db`, `spotlight_db`, `identity_db`.

## Root commands

| Command                                                   | Description                                                                                                                    |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `pnpm install`                                            | Install workspace dependencies (also runs each backend's `prisma generate`)                                                    |
| `pnpm run setup`                                          | Copy every `.env.example` to `.env` **only when missing** (bare `pnpm setup` is a built-in pnpm command, so `run` is required) |
| `pnpm infra:up` / `pnpm infra:down`                       | Start / stop core infrastructure containers (named volumes persist)                                                            |
| `pnpm infra:up:monitoring` / `pnpm infra:down:monitoring` | Start / stop infrastructure plus Prometheus + Grafana                                                                          |
| `pnpm apps:up` / `pnpm apps:down`                         | Fully containerized workflow: build and run all 10 apps alongside infrastructure                                               |
| `pnpm dev`                                                | Run all frontends and backends (Turborepo, parallel, hot reload)                                                               |
| `pnpm build`                                              | Build all packages and apps                                                                                                    |
| `pnpm lint`                                               | ESLint across the workspace                                                                                                    |
| `pnpm format` / `pnpm format:check`                       | Prettier write / check                                                                                                         |
| `pnpm typecheck`                                          | TypeScript `--noEmit` across the workspace                                                                                     |
| `pnpm test`                                               | Vitest across packages and apps                                                                                                |
| `pnpm test:e2e` / `pnpm test:e2e:list`                    | Cross-service Playwright lifecycle suite (API-level, no browsers; requires running stack)                                      |
| `pnpm db:generate`                                        | `prisma generate` for all backends                                                                                             |
| `pnpm db:migrate`                                         | `prisma migrate dev` for all backends (five service databases with domain models)                                              |
| `pnpm db:seed`                                            | Run each backend's idempotent `prisma/seed.ts` demo backfill                                                                   |
| `pnpm db:reset`                                           | **Destructive** — drops/recreates the 5 service databases after explicit `RESET` confirmation (or `--yes`)                     |
| `pnpm health`                                             | Liveness/status report for backends, frontends, gateway and infrastructure                                                     |
| `pnpm dev:<domain>`                                       | Run one domain's frontend + backend (`discovery`, `studio`, `brands`, `admin`, `spotlight`)                                    |
| `pnpm build:<domain>`                                     | Build one domain's frontend + backend                                                                                          |

### Workflows

1. **Default (recommended): infrastructure in containers, apps on host** — `pnpm infra:up`, `pnpm dev`. NGINX in Docker proxies to `host.containers.internal:3000-3004` (frontends) and `:4000-4004` (APIs).
2. **Fully containerized** — `pnpm infra:up`, then `pnpm apps:up`. Containers are built from each app's multi-stage Dockerfile (`target: production`); NGINX switches to compose DNS names via `infrastructure/nginx/containerized.conf`. Stop with `pnpm apps:down`.
3. **Infrastructure only** — `pnpm infra:up` and run apps individually with `pnpm dev:<domain>`.

## Testing and quality

```bash
pnpm lint && pnpm typecheck && pnpm test && pnpm build
```

Tests cover shared packages plus every backend and frontend: env validation, auth JWT verification, api-client envelope/PKCE handling, event contracts, validation, UI SSR rendering, module services and consumers, inbox/outbox, catalog reconciliation, passport verification/attestations, DTO leak contracts, observability metrics, and the frontend live API cutover (`apps/studio/frontend/tests/studio-live-cutover.test.ts`, `apps/discovery/frontend/tests/discovery-live-cutover.test.tsx` — endpoint wiring, DTO mapper contracts and SSR fixture fallback). `corepack pnpm test:e2e` runs the cross-service publish → discover → verify → revoke lifecycle against a running local stack (see [docs/runbooks.md](docs/runbooks.md)). CI runs install → `db:generate` → lint → typecheck → test → build.

## Keycloak quick check

```bash
# Obtain a dev token (local-only convenience: direct access grants are enabled on the dev realm)
curl -s -X POST http://localhost:8080/realms/adorzia/protocol/openid-connect/token \
  -d grant_type=password -d client_id=discovery-frontend \
  -d username=dev-designer -d 'password=local_dev_only_change_me' | jq -r .access_token

# Call the protected endpoint directly
curl -s -H "Authorization: Bearer $TOKEN" http://localhost:4000/api/v1/auth/me
```

See [docs/authentication.md](docs/authentication.md) for roles, clients, audience mapping and token verification details.

## Troubleshooting

- **`*.localhost` does not resolve** — most browsers resolve `*.localhost` to loopback; if not, add `127.0.0.1 adorzia.localhost studio.adorzia.localhost brands.adorzia.localhost admin.adorzia.localhost spotlight.adorzia.localhost auth.adorzia.localhost api.adorzia.localhost` to your hosts file, or use the `localhost:<port>` fallbacks.
- **NGINX returns 502** — the proxied app is not running (start `pnpm dev`), or on Linux Docker (not Podman) the host gateway alias is missing; compose already adds `host.containers.internal:host-gateway` and `host.docker.internal:host-gateway` to NGINX and Prometheus. On rootless Podman the NGINX container may also log `Host is unreachable` for all upstreams and `auth.adorzia.localhost` may not resolve; local development avoids NGINX in the auth path (Keycloak on `http://localhost:8080`), and the gateway connectivity issue must be resolved before staging — see [docs/runbooks.md](docs/runbooks.md#runbook-nginx-gateway-502--auth-hostname-connectivity-rootless-podman).
- **`rootlessport cannot expose privileged port 80`** — rootless Podman cannot bind ports below 1024 unless the host lowers `net.ipv4.ip_unprivileged_port_start`. Set `ADORZIA_HTTP_PORT=8000` (any free port >1024) in the root `.env`, then restart with `pnpm infra:up`; use `http://api.adorzia.localhost:8000/...` and `pnpm health` (it reads `ADORZIA_HTTP_PORT` from `.env`).
- **RabbitMQ exits with `Error when reading /var/lib/rabbitmq/.erlang.cookie: eacces`** — seen on a first rootless Podman boot of a fresh volume; the container entrypoint corrects ownership on the next start, so run `docker compose restart rabbitmq`.
- **Keycloak takes a long time on first boot** — initializing a fresh `identity_db` schema and importing the realm took about two minutes in verification; wait for `Realm 'adorzia' imported` and `started in ...` in `docker compose logs keycloak`.
- **`turbo` cannot find pnpm** — an emulated Docker/CI environment may not expose pnpm on `PATH`; use `corepack pnpm`, or create an executable `node_modules/.bin/pnpm` wrapper running `exec corepack pnpm "$@"`.
- **Vitest fails with `ENOENT ... mkdir '/tmp/...'`** — sandboxed environments that block `/tmp` writes need a writable temp dir, e.g. `mkdir -p .tmp && TMPDIR="$PWD/.tmp" pnpm test`.
- **`/ready` returns 503** — check the `checks` object in the response; a dependency (PostgreSQL, Redis, RabbitMQ, MinIO bucket) is unreachable. Ensure `pnpm infra:up` completed and the MinIO container is healthy (it creates bucket `adorzia-local` from `MINIO_DEFAULT_BUCKETS` on first start — check `docker compose logs minio`).
- **Database init script did not run after edits** — the Postgres image runs `/docker-entrypoint-initdb.d` only on an empty data volume. For a fresh local bootstrap remove the volume explicitly (`docker compose down -v`) or use `pnpm db:reset`; never do this against shared environments.
- **Port conflicts** — stop other local services bound to `80`, `3000-3004`, `4000-4004`, `5432`, `5672`, `6379`, `8080`, `9000`, `9001` or `15672`.
- **Keycloak redirects to `auth.adorzia.localhost`** — this means Keycloak is running with the staging/production hostname instead of the local default. Check root `.env` sets `KEYCLOAK_HOSTNAME=http://localhost:8080` (which drives `KC_HOSTNAME`), then recreate Keycloak (`docker compose up -d --force-recreate keycloak`, about two minutes). `auth.adorzia.localhost` is only used behind NGINX in staging/production.

## Known limitations and next phase

- Backend domain modules, migrations, idempotent demo seeds, transactional outbox/inbox, service-to-service auth, Discovery catalog projections/reconciliation, passport attestations and event-driven moderation are implemented and covered by unit + HTTP e2e tests.
- Frontends initialize Keycloak Authorization Code + PKCE through `@adorzia/api-client` and attach bearer tokens to API requests; Studio exposes `/login` and account-menu sign-out. Studio owner repositories read and write the live owner APIs (`apps/studio/frontend/src/services/live/*` + `services/repositories/*`) when an OIDC session exists and fall back to their fixture seeds otherwise. Discovery public pages fetch the public catalog API in the browser (`apps/discovery/frontend/src/services/catalog/*`, `useLiveCatalog` hooks) and render fixture data during SSR, on first paint and when the API is unavailable; live 404s are authoritative.
- Private Studio modules (Team, Projects, Design Library, Opportunities, Jobs, Earnings, Notifications, Settings, Help) remain local-only UI by design.
- Vercel serverless functions do not keep long-lived RabbitMQ consumers or outbox relays alive; production deployments must run the backend worker processes (containers/VMs) for event delivery.
- Direct access grants are enabled on the five public frontend clients **for local testing only**; production realms must disable them and rely on Authorization Code + PKCE. Service clients use confidential client-credentials grants.
- Prometheus scrapes host-run backends through `host.containers.internal`; in the fully containerized workflow, adjust scrape targets to compose service names.
- Remaining production hardening: container image scanning, external secret management, managed Keycloak/S3/RabbitMQ, and Ed25519 signing-key rotation with re-attestation — see [docs/deployment-strategy.md](docs/deployment-strategy.md) and [docs/runbooks.md](docs/runbooks.md).
- Local development bypasses NGINX for OIDC because the rootless Podman NGINX gateway cannot bind port 80 or reach its upstreams in the verification environment; resolving the NGINX connectivity issue (hosts/DNS, ports/TLS, container-to-upstream routing, then switching `KEYCLOAK_HOSTNAME`/`KEYCLOAK_ISSUER`/`VITE_KEYCLOAK_URL` to the auth host) is a prerequisite for staging deployment — see [docs/runbooks.md](docs/runbooks.md#runbook-nginx-gateway-502--auth-hostname-connectivity-rootless-podman).

## Documentation

- [docs/architecture.md](docs/architecture.md) — domain boundaries, topology, shared packages
- [docs/local-development.md](docs/local-development.md) — setup, commands, workflows, debugging
- [docs/database-strategy.md](docs/database-strategy.md) — database ownership, isolation, Prisma workflow
- [docs/authentication.md](docs/authentication.md) — Keycloak realm, clients, roles, token verification
- [docs/api-standards.md](docs/api-standards.md) — envelopes, errors, endpoints, gateway routing
- [docs/event-standards.md](docs/event-standards.md) — RabbitMQ exchanges, envelope, retries, DLQ, outbox
- [docs/coding-standards.md](docs/coding-standards.md) — TypeScript/ESLint conventions, DDD module layout
- [docs/security.md](docs/security.md) — local credentials policy, auth enforcement, security review, hardening checklist
- [docs/runbooks.md](docs/runbooks.md) — e2e lifecycle test, outbox/DLQ replay, catalog drift, Keycloak realm re-import, service-token 401s, NGINX gateway/auth-hostname connectivity, passport attestations
- [docs/deployment-strategy.md](docs/deployment-strategy.md) — independent builds, images, CI, production path
