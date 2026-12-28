# Database strategy

## Ownership model

A single local PostgreSQL 17.6 container hosts six databases. Each database has exactly one logical owner and one login role:

| Database | Owner role | Password (local only) | Consumer |
|---|---|---|---|
| `discovery_db` | `discovery_user` | `local_discovery_only` | Discovery backend |
| `studio_db` | `studio_user` | `local_studio_only` | Studio backend |
| `brands_db` | `brands_user` | `local_brands_only` | Brands backend |
| `admin_db` | `admin_user` | `local_admin_only` | Admin backend |
| `spotlight_db` | `spotlight_user` | `local_spotlight_only` | Spotlight backend |
| `identity_db` | `kc_user` | `local_identity_only_change_me` | Keycloak only |

Superuser `adorzia` (password `local_dev_only_change_me`) is used only for initialization and administrative tooling (`pnpm db:reset`). Application processes never connect as the superuser.

## Isolation

- No cross-database queries, foreign keys or joins. Services exchange data through versioned APIs or events.
- The init script runs `REVOKE CONNECT ON DATABASE <db> FROM PUBLIC` and `GRANT CONNECT` only to the owning role, so `studio_user` cannot open a connection to `discovery_db` even though both live on the same server.
- For local development only, the five service roles are granted `CREATEDB` so `prisma migrate dev` can create and drop its temporary shadow database. This does not grant access to the other service databases (their `CONNECT` privilege is revoked). Production roles must not have `CREATEDB`; apply migrations with `prisma migrate deploy` and a dedicated release role.
- Every Prisma client is configured with exactly one service's `DATABASE_URL`; each backend's Prisma schema and (future) migration history live inside that backend directory.
- Frontend environment files never receive database credentials.

## Initialization

`infrastructure/postgres/init/01-databases.sh` runs on **first initialization of the `postgres_data` volume only** (standard PostgreSQL image behaviour). It is written to be SQL-idempotent (`WHERE NOT EXISTS` checks), but the Docker entrypoint itself will not re-run it on an existing volume. To apply init-script changes locally, either use a reviewed SQL statement against the running server or deliberately reset volumes (`docker compose down -v`, destructive).

## Prisma layout

Each backend has:

```
prisma/
├── schema.prisma   # generator output: generated/prisma-client (git-ignored)
├── migrations/     # empty until the first domain model exists
└── seed.ts         # intentionally empty
```

- Generator: `prisma-client-js` with `output = "../generated/prisma-client"` so the client is owned per service and ignored by git/lint.
- Clients are created lazily (`src/infrastructure/database/client.ts`) from `env.DATABASE_URL` via `datasourceUrl`, log `warn`/`error` events through the Pino logger, and expose `checkDatabase()` using `SELECT 1` for readiness probes.
- No models exist yet, so `prisma migrate dev` (via `pnpm db:migrate`) finds the schema in sync, creates/drops its shadow database and reports no changes; `seed.ts` does nothing.

## Migration workflow (when models are added)

1. Edit only the domain's own `prisma/schema.prisma`.
2. Run `corepack pnpm --filter @adorzia/<domain>-backend db:migrate` (interactive `prisma migrate dev` in development) and review the generated SQL.
3. Commit the migration folder with the schema change.
4. Deploy with `prisma migrate deploy` (`pnpm --filter @adorzia/<domain>-backend db:migrate:deploy`) in CI/CD or container startup jobs — never `migrate dev` in shared environments.
5. Seed with `pnpm db:seed` only idempotent, dev-safe data.

Clients must be regenerated after schema changes: `corepack pnpm db:generate`.

## Local reset and backup

- `pnpm db:reset` is **destructive**: it terminates sessions, drops and recreates the five service databases with their owners and `REVOKE CONNECT ... FROM PUBLIC` grants. It requires typing `RESET` interactively (or flags `--yes` for intentional automation) and never touches `identity_db`.
- `docker compose down -v` wipes every named volume (`postgres_data`, `redis_data`, `rabbitmq_data`, `minio_data`) and is the way to force PostgreSQL init-script re-execution locally.

## Conventions for future schemas

- Primary keys: UUIDs (generated via Prisma `@default(uuid())` or `dbgenerated` UUIDv7 where appropriate).
- Timestamps: `timestamptz` stored in UTC (`@default(now())`, `@updatedAt`).
- Money/quantities: integer minor units or `Decimal`; never floating point for currency.
- Soft deletion and audit columns are decided per aggregate, not globally.
- Table names snake_case via `@@map`; migrations are forward-only and reviewed.
- Transactional outbox table (see [event-standards.md](event-standards.md)) will live in each service database that publishes events, written in the same transaction as state changes.
