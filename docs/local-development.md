# Local development

## Prerequisites

- Node.js `>=20.19.0` — `.nvmrc` pins `20.19.2`
- pnpm `10.34.10` — declared in `packageManager`; use `corepack enable` (recommended) or `corepack pnpm`
- Docker Engine + Compose v2, or Podman with the Docker Compose provider (this repository was verified with rootless Podman 5.4.2 emulating the Docker CLI + Compose v2.26.1; on rootless Podman set `ADORZIA_HTTP_PORT` > 1024 — see Troubleshooting)
- Available ports: `80` (or `ADORZIA_HTTP_PORT`), `3000-3004`, `4000-4004`, `5432`, `5672`, `6379`, `8080`, `9000`, `9001`, `15672` (plus `9090`, `3100` for monitoring)

## First-time setup

```bash
corepack pnpm install       # installs workspace deps; postinstall runs prisma generate per backend
corepack pnpm run setup     # copies every .env.example -> .env, never overwrites existing files
corepack pnpm infra:up      # postgres, redis, rabbitmq, minio, keycloak, nginx
corepack pnpm db:generate
corepack pnpm db:migrate    # prisma migrate dev (creates/drops a shadow DB); no models yet
corepack pnpm dev           # all frontends + backends in watch mode
```

Environment files:

- Root `.env` — infrastructure credentials consumed by `docker compose` interpolation.
- `apps/<domain>/backend/.env` — validated at startup by Zod (`src/config/env.ts`); the process exits with a readable error if a variable is invalid.
- `apps/<domain>/frontend/.env` — only public `VITE_*` variables. Never put backend secrets in frontend env files: they are inlined into the bundle.

Default local values align across all files, so `pnpm run setup` produces a working configuration with no edits. (Bare `pnpm setup` invokes pnpm's built-in shell configuration command, not this script.)

## Workflows

| Workflow | Commands | Notes |
|---|---|---|
| Infrastructure in containers, apps on host (default) | `pnpm infra:up` then `pnpm dev` | Hot reload, NGINX proxies to `host.containers.internal:3000-3004/4000-4004` |
| Single domain | `pnpm dev:studio` | Runs `@adorzia/studio-frontend` + `@adorzia/studio-backend` via Turborepo filter |
| Fully containerized apps | `pnpm infra:up`, then `pnpm apps:up` | Builds each Dockerfile `production` target; NGINX uses `containerized.conf`; `pnpm apps:down` to stop |
| Monitoring | `pnpm infra:up:monitoring` | Adds Prometheus (`:9090`) scraping `/metrics` on `host.containers.internal:4000-4004`, Grafana (`:3100`) with provisioned datasource |

### Direct host access to infrastructure

- PostgreSQL: `psql "postgresql://discovery_user:local_discovery_only@localhost:5432/discovery_db"`
- Redis: `redis-cli -h localhost -p 6379 ping`
- RabbitMQ management: http://localhost:15672 (`adorzia` / `local_dev_only_change_me`) — exchanges `adorzia.events` and `adorzia.events.dlx` should exist
- MinIO console: http://localhost:9001 (`minioadmin` / `local_dev_only_change_me`) — bucket `adorzia-local`
- Keycloak: http://auth.adorzia.localhost (or http://localhost:8080) — admin `kcadmin` / `local_dev_only_change_me`

## Verifying the environment

```bash
corepack pnpm health
```

`health` requires all five backend `/health` endpoints (exit code 1 otherwise) and reports frontends, gateway, PostgreSQL, Redis, RabbitMQ, MinIO and Keycloak as informational checks. It reads `ADORZIA_HTTP_PORT` from the environment or the root `.env` (default `80`).

Manual spot checks:

```bash
curl -s http://localhost:4000/health              # { data: { status: "ok", ... }, meta: {...} }
curl -s http://localhost:4000/ready               # checks: postgres, redis, rabbitmq, storage
curl -s http://localhost:4000/api/v1/info         # service metadata
curl -s http://localhost:4000/docs/openapi.json   # OpenAPI 3.1 document
curl -si http://localhost:4000/metrics | head     # Prometheus exposition format
curl -s -H 'Host: api.adorzia.localhost' http://127.0.0.1/api/v1/discovery/health
```

Protected endpoint test (see [authentication.md](authentication.md) for dev users):

```bash
TOKEN=$(curl -s -X POST http://localhost:8080/realms/adorzia/protocol/openid-connect/token \
  -d grant_type=password -d client_id=discovery-frontend \
  -d username=dev-designer -d 'password=local_dev_only_change_me' | sed -n 's/.*"access_token":"\([^"]*\)".*/\1/p')
curl -s -H "Authorization: Bearer $TOKEN" http://localhost:4000/api/v1/auth/me
curl -s -H "Authorization: Bearer $TOKEN" http://localhost:4001/api/v1/auth/me   # wrong audience -> 401
```

## Quality commands

```bash
corepack pnpm lint
corepack pnpm typecheck
corepack pnpm test
corepack pnpm build
corepack pnpm format:check
```

## Troubleshooting

- **pnpm not found / Turbo cannot locate pnpm**: `corepack enable pnpm` may need write access to `/usr/bin`. Without it, export a `pnpm` wrapper on `PATH` (or at `node_modules/.bin/pnpm`):
  ```sh
  #!/bin/sh
  exec corepack pnpm "$@"
  ```
  then `chmod +x` the file. Otherwise prefix commands with `corepack pnpm`.
- **Sandboxed environments blocking `/tmp` writes**: Vitest (Vite SSR transform) fails with `ENOENT: no such file or directory, mkdir '/tmp/...'`. Point temp files into the repo: `mkdir -p .tmp && TMPDIR="$PWD/.tmp" corepack pnpm test`. `.tmp/` is git-ignored.
- **`*.localhost` hostnames**: modern browsers resolve any `*.localhost` to loopback automatically. If your environment does not, add entries mapping to `127.0.0.1` in `/etc/hosts` (macOS/Linux) or `C:\Windows\System32\drivers\etc\hosts` (Windows) for `adorzia.localhost`, `studio.adorzia.localhost`, `brands.adorzia.localhost`, `admin.adorzia.localhost`, `spotlight.adorzia.localhost`, `auth.adorzia.localhost`, `api.adorzia.localhost`, or use `localhost:<port>` fallbacks.
- **502 from NGINX**: the target app is not running. In default workflow apps must run on the host (`pnpm dev`). On Docker (non-Podman) Linux hosts, compose maps `host.containers.internal` and `host.docker.internal` to `host-gateway`; confirm the container can reach the host port (routing/firewall on some setups blocks the bridge gateway — use the containerized workflow instead).
- **Keycloak container never becomes healthy**: the healthcheck queries the management port `9000` (`KC_HEALTH_ENABLED=true`) via bash `/dev/tcp`. Inspect `docker compose logs keycloak`; the first boot of `start-dev` with a fresh `identity_db` (schema init + realm import) took about two minutes in verification. Wait for `Realm 'adorzia' imported` and `started in ...`.
- **`rootlessport cannot expose privileged port 80`**: rootless Podman cannot bind ports below 1024 unless `net.ipv4.ip_unprivileged_port_start` is lowered on the host. Set `ADORZIA_HTTP_PORT=8000` (any free port > 1024) in the root `.env` and run `pnpm infra:up`; browse `http://api.adorzia.localhost:8000/...` and `pnpm health` picks up the same value from `.env`.
- **RabbitMQ exits with `Error when reading /var/lib/rabbitmq/.erlang.cookie: eacces`**: observed on the first rootless Podman boot of a fresh volume; the entrypoint's chown takes effect on the next start, so run `docker compose restart rabbitmq`.
- **Postgres init script changes not applied**: `/docker-entrypoint-initdb.d` executes only when the data volume is empty. For a deliberate local rebuild: `docker compose down -v` (wipes all local volumes) or use `pnpm db:reset` for the five service databases.
- **Prisma client errors after schema changes**: run `corepack pnpm db:generate` (clients live in `apps/<domain>/backend/generated/prisma-client`, which is git-ignored).
- **Port already in use**: stop conflicting host services; containerized infrastructure maps `80`, `5432`, `5672`, `6379`, `8080`, `9000`, `9001`, `15672`, and monitoring adds `9090`, `3100`.

## Database reset

```bash
corepack pnpm db:reset        # prompts: type RESET to continue
corepack pnpm db:reset -- --yes   # non-interactive (intentional automation only)
```

This drops and recreates `discovery_db`, `studio_db`, `brands_db`, `admin_db` and `spotlight_db` with their owners and isolation grants. `identity_db` (Keycloak) is never touched. After reset run `pnpm db:migrate` and `pnpm db:seed`.
