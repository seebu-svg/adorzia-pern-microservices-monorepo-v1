# Security

## Local development credentials

All credentials checked into this repository (`.env.example`, compose defaults, Keycloak realm import, Postgres init script) are **development-only placeholders** and are intentionally distinctive (`local_dev_only_change_me`, `local_*_only`, `minioadmin`). They must never be reused in shared, staging or production environments. Local services bind to localhost ports; Redis and MinIO run with dev-only settings suitable only for a developer workstation.

- `.env` files are git-ignored (`.gitignore`) and excluded from Docker build contexts (`.dockerignore`).
- `pnpm run setup` copies `.env.example` → `.env` only when `.env` is missing; it never overwrites existing files.
- Frontend environment files contain only public `VITE_*` values and are compiled into the client bundle — never put backend secrets, database URLs or admin credentials there.
- Keycloak dev users (`dev-*` with password `local_dev_only_change_me`) and the dev-only direct access grants live only in `infrastructure/keycloak/realm-adorzia.json`; production realms must exclude them.

## Authentication and authorization

- OIDC Authorization Code + PKCE for SPAs; centralized realm `adorzia` with realm roles `user`, `designer`, `brand`, `moderator`, `admin`, `super_admin`.
- Backends verify every protected request locally: JWT signature via Keycloak JWKS, issuer, audience (domain-specific, e.g. `discovery-api`), and expiry (`@adorzia/auth`). A valid token for one domain is rejected by the other four backends (401) because audiences differ.
- Role checks use `requireRoles` / `hasAnyRole` middleware on the server. Frontend visibility is never treated as authorization.
- **Service-to-service authentication**: internal backend APIs (`/internal/v1/*` on Studio) are not routed by NGINX or the Vercel gateway. They are guarded by `requireServiceAuth`, which requires a Keycloak client-credentials JWT signed for the `<service>-internal` audience (Studio: `studio-internal`) and `azp` in `INTERNAL_ALLOWED_CLIENTS`. Five confidential service clients (`discovery-service`, `studio-service`, `brands-service`, `admin-service`, `spotlight-service`) exist only for this purpose; their local secrets (`local_<service>_service_secret`) are placeholders. Human frontend tokens are rejected on internal routes, and service tokens are rejected on public `/api/v1` routes whose audience differs.
- `KEYCLOAK_TOKEN_ENDPOINT` lets backends override the issuer-derived token URL. Local host-run backends default to the local issuer (`http://localhost:8080/realms/adorzia`) and also set the token endpoint explicitly; containers use `http://keycloak:8080/...`. Staging/production must point it at the private/internal Keycloak token endpoint when the public auth hostname is not resolvable from backends.
- **Passport attestations**: Studio signs the canonical public snapshot hash of verified passports with Ed25519 (`PASSPORT_SIGNING_KEY` base64 PKCS#8 DER, `PASSPORT_SIGNING_KEY_ID`). Only the public JWK (x coordinate) is served via `/internal/v1/passport-keys`; Discovery verifies hash and signature live. The checked-in development key is for local use only — production must inject a managed key and keep previous public keys available during rotation. `canonicalJson` renders `Date` values as ISO strings so hashes match across DB and HTTP boundaries.
- Local browser PKCE smoke testing: use a real browser or curl passphrase grant (dev realm only), inspect `aud` in the JWT with `jq` to confirm domain audiences.
- Gateway does not terminate authentication (except its own limits); backend enforcement is authoritative. In production, consider NGINX `auth_request` or mTLS only as defence-in-depth, never as the sole control.
- Never log tokens or secrets; Pino redacts authorization/cookie headers and password-like fields by default (`@adorzia/logger`).

## Network edge and HTTP hardening

- NGINX is the only published HTTP entrypoint in production-like setups: security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`), server tokens off, rate limiting `limit_req` (20 r/s burst 40) on the API gateway, 10 MB body cap, request timeouts, request-id propagation/generation, oversized/unknown-host requests rejected with JSON envelopes.
- Backends apply their own security headers, restrictive CORS allowlist (`CORS_ORIGINS`), 1 MB body limit, `x-powered-by` disabled and `trust proxy` configurable via `TRUST_PROXY` for correct client IP handling behind NGINX.
- In production enable HSTS (`Strict-Transport-Security`, already added when `NODE_ENV=production`) and TLS termination with redirects; local dev stays plain HTTP on `*.localhost`.

## Operational endpoints

- `/health` and `/ready` are unauthenticated by design for orchestrators; keep them free of sensitive details (readiness returns only dependency names, ok/latency/error strings).
- `/metrics` and `/docs` are unrestricted in local development. With `NODE_ENV=production`, `/metrics` requires the caller to come from a private network address or present `METRICS_TOKEN` (Authorization bearer or `X-Metrics-Token`, compared with timing-safe equality). Protect `/docs` at the gateway or disable in production if not desired.
- Error responses hide internal messages in production (`INTERNAL_ERROR` with a generic message); stacks are logged server-side only.

## Data protection

- Separate database role per service with `REVOKE CONNECT ... FROM PUBLIC` and ownership isolation; Keycloak owns `identity_db` exclusively. Applications connect with least-privilege service users, never the superuser. Locally those service roles carry `CREATEDB` solely so `prisma migrate dev` can create its temporary shadow database; production roles must omit `CREATEDB` and apply migrations with `prisma migrate deploy`.
- Migrations are reviewed; `pnpm db:reset` is explicitly destructive and requires typing `RESET` (or `--yes` for intentional automation).
- Object storage uses path-style S3 client with per-environment credentials; the local bucket is created automatically at MinIO startup from `MINIO_DEFAULT_BUCKETS` (no public buckets, no anonymous access).
- Event consumers are idempotent by event id and dead-letter exhausted messages instead of looping; DLQs must be monitored in production. Outbox lag, failed rows, DLQ depth and catalog sync lag emit Prometheus metrics with alert rules in `infrastructure/prometheus/alerts.yml` and a provisioned Grafana dashboard; operational procedures (replay, drift repair, realm re-import, attestation failures) are in [runbooks.md](runbooks.md).
- Publication/passport visibility is enforced server-side by hand-authored public DTOs in Studio's `public-catalog` module; Discovery never proxies owner DTOs or private fields (contract tests in `apps/studio/backend/tests/public-dto-contract.test.ts`).

## Security review — public content platform (Phase 7 hardening)

Scope reviewed: Studio owner APIs (profiles, portfolio, publications, credits, passports, styleboxes/rankings/achievements), Studio `/internal/v1/*` catalog and attestation API, Admin/Brands/Spotlight decision APIs and moderation takedowns, Discovery public catalog/verify/search APIs, the event pipeline (outbox → RabbitMQ → inbox), and the frontend live API cutover.

Verified controls:

- **Ownership and roles**: every Studio owner route requires a valid Keycloak JWT and resolves the caller's profile; `apps/studio/backend/src/modules/shared/profileOwner.ts` permits only the profile owner or active owner/manager memberships. Admin/Brands/Spotlight decision routes use role guards; Discovery public routes are read-only and anonymous by design.
- **Public data minimization**: public responses come from hand-authored public DTOs in Studio's `public-catalog` module; `apps/studio/backend/tests/public-dto-contract.test.ts` asserts private fields are absent. Hidden drafts and private designs never enter the Discovery projection (also asserted by the e2e lifecycle spec).
- **Service boundary**: `/internal/v1/*` is not routed by NGINX or the Vercel gateway and requires service credentials (`authenticateService`: `<service>-internal` audience plus `azp` allowlist). Passport verification uses only published Ed25519 public keys; when Studio is unavailable Discovery returns `VERIFICATION_UNAVAILABLE` instead of a false negative.
- **Public cache integrity**: Discovery hot public responses are cached in Redis under a versioned key prefix that is bumped on every projection change, reconciliation diff, takedown and revoke. Live verification is never cached.
- **Event pipeline**: transactional outbox rows + consumer `inbox_events` idempotency; duplicate deliveries are acknowledged and skipped; malformed envelopes are dead-lettered immediately; retried failures are bounded and monitored. Lag, failed-row, DLQ and reconciliation metrics have alert rules and dashboards; procedures are in [runbooks.md](runbooks.md).
- **Input and abuse limits**: gateway `limit_req` (20 r/s, burst 40), 10 MB body cap and security headers; backend 1 MB body limit and CORS allowlist; Zod validation at request boundaries; idempotency keys on owner write routes are scoped to the authenticated subject.
- **Frontend tokens**: Authorization Code + PKCE with tokens stored in `sessionStorage` (in-memory fallback, never `localStorage`) and bearer headers attached only when a token exists; callback query parameters are stripped after completion. Discovery live requests are anonymous; Studio owner writes require an authenticated session.

Residual follow-ups before production: add a strict CSP/permissions policy at the edge, rate-limit authenticated write APIs per identity, document certificate-signing-key rotation and re-attestation, and keep container/dependency scanning in CI (see the production checklist below).

## Dependencies and supply chain

- Exact pinned versions, `pnpm-lock.yaml` committed, `onlyBuiltDependencies` restricted to known native packages (`prisma`, `@prisma/*`, `esbuild`, `msgpackr-extract`).
- CI runs `pnpm install --frozen-lockfile` then lint/typecheck/test/build on every push and pull request.
- Container images use fully qualified names and pinned tags/digests — `docker.io/library/postgres:17.6-alpine`, `docker.io/library/redis:7.4-alpine`, `docker.io/library/rabbitmq:4.1-management-alpine`, `docker.io/bitnamilegacy/minio@sha256:451fe6858cb770cc9d0e77ba811ce287420f781c7c1b806a386f6896471a349c` (MinIO 2025.5.24 mirror, substituted because the upstream MinIO registries were unavailable in the verification environment), `quay.io/keycloak/keycloak:26.4.2`, `docker.io/library/nginx:1.29-alpine`, `docker.io/prom/prometheus:v3.8.0`, `docker.io/grafana/grafana:12.3.1`, `docker.io/library/node:24-alpine`; backend production containers run as the non-root `node` user.

## Production checklist (before any deployment)

1. Replace every local credential with secrets from a manager; rotate Keycloak admin, database, RabbitMQ, MinIO and Grafana credentials.
2. Use `KC_HOSTNAME` (root `KEYCLOAK_HOSTNAME`) over HTTPS with matching `KEYCLOAK_ISSUER` in backends and `VITE_KEYCLOAK_URL` in frontend builds, set `sslRequired`, disable direct access grants, remove dev users, enable brute-force protection and MFA where required. Resolve the NGINX connectivity issue first (see [runbooks.md](runbooks.md)).
3. Use managed PostgreSQL per service or isolated instances with equivalent privileges; enable backups and PITR.
4. Terminate TLS at the edge, enable HSTS, restrict `/metrics` and `/docs`, configure WAF/real rate limits.
5. Set strong `METRICS_TOKEN` or rely on private networking; centralize logs and alerts; route outbox/DLQ/catalog-sync alerts to an on-call channel.
6. Provision production `SERVICE_CLIENT_SECRET` values and a managed `PASSPORT_SIGNING_KEY`/`PASSPORT_SIGNING_KEY_ID` (never ship the development key), restrict `/internal/v1/*` to private networking, and plan Ed25519 key rotation with re-attestation.
7. Review CSP/permissions policy and scan images/dependencies in CI.
