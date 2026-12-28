# Architecture

## Principles

- **Domain-driven boundaries**: each product domain (`discovery`, `studio`, `brands`, `admin`, `spotlight`) is an independent application pair — a React frontend and an Express backend — with its own PostgreSQL database, environment configuration, Dockerfile and build/test lifecycle.
- **Private data ownership**: a service reads and writes only its own database. Cross-domain data is exchanged through versioned APIs or asynchronous events, never through shared tables or cross-database joins.
- **Centralized identity**: Keycloak owns `identity_db` and issues OIDC tokens. Backends verify JWTs locally against Keycloak JWKS; no backend trusts frontend-only checks.
- **Single edge**: NGINX is the only public entry point in production-like setups; it serves domain hostnames, proxies Keycloak, and acts as the `/api/v1/<domain>/*` API gateway with rate limiting, request IDs and security headers.
- **Shared code is technical only**: the ten workspace packages provide cross-cutting technical capabilities, never domain business logic.

## Runtime topology (local)

```mermaid
flowchart TB
  subgraph Host["Host processes (pnpm dev)"]
    DFE[discovery frontend :3000]
    SFE[studio frontend :3001]
    BFE[brands frontend :3002]
    AFE[admin frontend :3003]
    PFE[spotlight frontend :3004]
    DBE[discovery backend :4000]
    SBE[studio backend :4001]
    BBE[brands backend :4002]
    ABE[admin backend :4003]
    PBE[spotlight backend :4004]
  end
  subgraph Docker["Containers (docker compose)"]
    NGINX[nginx :80]
    KC[keycloak :8080]
    PG[(postgres :5432)]
    REDIS[(redis :6379)]
    MQ[(rabbitmq :5672/15672)]
    MINIO[(minio :9000/9001)]
    PROM[prometheus :9090]
    GRAF[grafana :3100]
  end
  Browser --> NGINX
  NGINX -->|adorzia.localhost| DFE
  NGINX -->|studio/brands/admin/spotlight.adorzia.localhost| SFE & BFE & AFE & PFE
  NGINX -->|auth.adorzia.localhost| KC
  NGINX -->|api.adorzia.localhost /api/v1/<domain>/*| DBE & SBE & BBE & ABE & PBE
  DBE --> PG
  SBE --> PG
  BBE --> PG
  ABE --> PG
  PBE --> PG
  KC --> PG
  DBE & SBE & BBE & ABE & PBE --> REDIS
  DBE & SBE & BBE & ABE & PBE --> MQ
  DBE & SBE & BBE & ABE & PBE --> MINIO
  PROM -->|/metrics| DBE & SBE & BBE & ABE & PBE
  GRAF --> PROM
```

NGINX runs in Docker and reaches host-run apps through `host.containers.internal` (mapped by `extra_hosts` to the host gateway for both Podman and Docker). In the fully containerized workflow (`docker-compose.apps.yml`), `infrastructure/nginx/containerized.conf` proxies to compose service DNS names instead.

## Gateway routing

```mermaid
sequenceDiagram
  participant B as Browser
  participant N as NGINX (api.adorzia.localhost)
  participant S as studio backend :4001
  B->>N: GET /api/v1/studio/api... (any /api/v1/studio/<rest>)
  N->>S: GET /api/v1/<rest> (prefix rewritten)
  S-->>N: 200 { data, meta: { requestId, timestamp } }
  N-->>B: same envelope + X-Request-ID header
```

`/api/v1/<domain>/<rest>` is rewritten to `/api/v1/<rest>` on the owning backend, so `/api/v1/studio/info` reaches the Studio backend's `/api/v1/info`. `/api/v1/<domain>/health` and `/api/v1/<domain>/ready` reach the backend's `/api/v1/health` and `/api/v1/ready` aliases. NGINX forwards or generates `X-Request-ID`, applies `limit_req` (20 r/s, burst 40), security headers, 10 MB body cap and 5s/60s proxy timeouts.

## Backend internal structure

```mermaid
flowchart LR
  Server[src/server.ts] --> App[src/app.ts]
  App --> MW[middleware: requestId, logging, security, CORS, metrics]
  App --> Routes[src/routes/index.ts]
  Routes --> Ops[health / ready / info / docs / metrics]
  Routes --> Modules[modules/*/presentation]
  Modules --> Domain[domain] --> AppLayer[application] --> InfraLayer[infrastructure]
  InfraLayer --> DB[(Prisma -> own DB)]
  InfraLayer --> Cache[(Redis)]
  InfraLayer --> Bus[(RabbitMQ publisher/consumer)]
  InfraLayer --> Jobs[(BullMQ queues)]
  InfraLayer --> S3[(S3/MinIO client)]
```

- `src/config` — typed service descriptor and Zod-validated environment.
- `src/middleware` — correlation IDs and structured request logging, security headers and CORS allowlist, JWT authentication and role guards, metrics, standardized 404/error envelopes.
- `src/infrastructure` — lazy Prisma client, Redis client, RabbitMQ connection, S3 client, Pino logger.
- `src/events` — reusable publisher (confirm channel) and consumer (durable queue, TTL retry, dead-letter, idempotency).
- `src/jobs` — BullMQ queue/worker factories backed by the shared Redis URL.
- `src/modules` — domain modules; only the `auth` probe exists today, future modules follow the DDD layout documented in `apps/<domain>/backend/src/modules/README.md`.

## Frontend internal structure

`src/app` (root component + domain metadata), `src/routes`, `src/pages`, `src/layouts`, `src/features/<feature>` (api + hooks + components), `src/components`, `src/providers` (TanStack Query), `src/stores` (Zustand UI state), `src/services` (API clients), `src/hooks`, `src/utils` (validated public env, formatters), `src/types`, `src/styles` (Tailwind v4 + `@source` of `@adorzia/ui`), `public/`, `tests/`.

## Shared packages

| Package | Responsibility | Consumed by |
|---|---|---|
| `@adorzia/types` | Response envelopes, health/readiness/info payload types, service names, realm roles | Backends, frontends, packages |
| `@adorzia/config` | `.env` file loader, Zod env parsing, CORS origin parsing | Backends, packages |
| `@adorzia/logger` | Pino logger factory with redaction | Backends, packages |
| `@adorzia/auth` | JWKS/JWT verification (issuer, audience, expiry), bearer parsing, role helpers | Backends |
| `@adorzia/validation` | Shared Zod primitives (UUID, email, slug, pagination), `parseWithSchema`, `ValidationError` | Backends, frontends |
| `@adorzia/api-client` | Fetch-based client with envelope unwrapping, timeouts, request IDs, `ApiClientError` | Frontends |
| `@adorzia/event-contracts` | Exchange names, event envelope schema/factory/parser, routing keys, queue/DLQ naming | Backends, packages |
| `@adorzia/ui` | Tailwind-based shadcn-style primitives (`Button`, `Card`, `Badge`, `cn`) | Frontends |
| `@adorzia/eslint-config` | Shared flat ESLint configs (base/node/react) | Everything |
| `@adorzia/typescript-config` | Shared tsconfig bases (base/node/react/react-library) | Everything |

Dependency rule: packages only depend on other shared packages; apps depend on packages; nothing depends on apps. Workspace packages compile to ESM `dist/` via `tsc` and are built before dependents through Turborepo `^build`.

## Event flow

Publishing uses the `adorzia.events` topic exchange with routing key = event `type` (for example `<domain>.<entity>.<action>`). Consumers own durable queues bound to patterns such as `studio.#`, retry failures through a per-queue TTL retry queue, and route exhausted messages to `adorzia.events.dlx`. See [event-standards.md](event-standards.md). No business events are defined or published yet.

## Deployment units

Each of the ten apps has its own multi-stage Dockerfile (`base` → `deps` → `development`/`build` → `production`), enabling independent build and deployment lifecycles. See [deployment-strategy.md](deployment-strategy.md).
