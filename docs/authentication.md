# Authentication

Authentication is centralized in **Keycloak 26.4** (container `keycloak`, realm `adorzia`, database `identity_db`). Backend APIs verify tokens locally; frontends are public OIDC clients using Authorization Code flow with PKCE.

## Realm configuration

`infrastructure/keycloak/realm-adorzia.json` is imported on startup (`start-dev --import-realm`) and defines:

- Realm `adorzia`, `sslRequired: none` (local HTTP only), registration disabled.
- Realm roles: `user`, `designer`, `brand`, `moderator`, `admin`, `super_admin`.
- Five public OIDC clients, each with PKCE `S256`, standard flow enabled, localhost and `*.adorzia.localhost` redirect/web origins, and an **audience protocol mapper** that adds the domain API audience to access tokens.

| Client               | Web origins                                                   | Access-token audience | Backend env                       |
| -------------------- | ------------------------------------------------------------- | --------------------- | --------------------------------- |
| `discovery-frontend` | `http://adorzia.localhost`, `http://localhost:3000`           | `discovery-api`       | `KEYCLOAK_AUDIENCE=discovery-api` |
| `studio-frontend`    | `http://studio.adorzia.localhost`, `http://localhost:3001`    | `studio-api`          | `studio-api`                      |
| `brands-frontend`    | `http://brands.adorzia.localhost`, `http://localhost:3002`    | `brands-api`          | `brands-api`                      |
| `admin-frontend`     | `http://admin.adorzia.localhost`, `http://localhost:3003`     | `admin-api`           | `admin-api`                       |
| `spotlight-frontend` | `http://spotlight.adorzia.localhost`, `http://localhost:3004` | `spotlight-api`       | `spotlight-api`                   |

### Issuer and hostname configuration

`KC_HOSTNAME` drives the issuer, the browser-facing authorization/token/end-session endpoints and the login form `action`. Keycloak, every backend and every frontend build must agree on the issuer, otherwise login redirects to an unreachable host or backend verification rejects the token with `401 TOKEN_CLAIMS_INVALID` (issuer mismatch).

| Environment                           | Keycloak `KC_HOSTNAME` (root `KEYCLOAK_HOSTNAME`)           | Backend `KEYCLOAK_ISSUER`                      | Frontend `VITE_KEYCLOAK_URL`    |
| ------------------------------------- | ----------------------------------------------------------- | ---------------------------------------------- | ------------------------------- |
| Local host-run development (default)  | `http://localhost:8080`                                     | `http://localhost:8080/realms/adorzia`         | `http://localhost:8080`         |
| Staging / production behind NGINX/TLS | `http://auth.adorzia.localhost` (or public HTTPS auth host) | `http://auth.adorzia.localhost/realms/adorzia` | `http://auth.adorzia.localhost` |

Local development intentionally points at `http://localhost:8080` so OIDC works without NGINX, `*.localhost` hosts entries or privileged port 80; see [runbooks.md](runbooks.md#runbook-nginx-gateway-502--auth-hostname-connectivity-rootless-podman). The production/staging auth hostname remains `http://auth.adorzia.localhost` in `infrastructure/nginx/*.conf` and the frontend Dockerfile build-arg defaults; compose and env files are parameterized through `KEYCLOAK_HOSTNAME`, so staging only overrides values without code changes.

Backends fetch JWKS from `KEYCLOAK_JWKS_URI` (default `http://localhost:8080/realms/adorzia/protocol/openid-connect/certs` for host-run processes; `http://keycloak:8080/...` in the containerized compose file).

### Service-to-service clients

The same realm defines five confidential clients with `serviceAccountsEnabled: true` for OAuth 2.0 client-credentials tokens. Their local secrets are development-only placeholders (`local_<service>_service_secret`):

| Client              | Token audience(s) mapped                | Backend env                                  |
| ------------------- | --------------------------------------- | -------------------------------------------- |
| `discovery-service` | `discovery-internal`, `studio-internal` | `SERVICE_CLIENT_ID`, `SERVICE_CLIENT_SECRET` |
| `studio-service`    | `studio-internal`                       | `SERVICE_CLIENT_ID`, `SERVICE_CLIENT_SECRET` |
| `brands-service`    | `brands-internal`, `studio-internal`    | `SERVICE_CLIENT_ID`, `SERVICE_CLIENT_SECRET` |
| `admin-service`     | `admin-internal`, `studio-internal`     | `SERVICE_CLIENT_ID`, `SERVICE_CLIENT_SECRET` |
| `spotlight-service` | `spotlight-internal`, `studio-internal` | `SERVICE_CLIENT_ID`, `SERVICE_CLIENT_SECRET` |

Every non-Studio backend uses its own service client to call Studio's `/internal/v1/*` API, which requires `aud` to include `studio-internal` (hence the extra `*-studio-internal-audience` mapper on the four callers) and `azp` to be listed in Studio's `INTERNAL_ALLOWED_CLIENTS`. Tokens are cached per process with `SERVICE_TOKEN_REFRESH_SKEW_SECONDS` (default 30 s) refresh skew.

`KEYCLOAK_TOKEN_ENDPOINT` overrides the token URL derived from `KEYCLOAK_ISSUER`. With the local-default issuer (`http://localhost:8080/realms/adorzia`) host-run backends derive `http://localhost:8080/realms/adorzia/protocol/openid-connect/token` directly and the local `.env` files also set it explicitly. `docker-compose.apps.yml` sets `http://keycloak:8080/realms/adorzia/protocol/openid-connect/token` for containers. When the issuer is the public auth hostname (staging/production), keep `KEYCLOAK_TOKEN_ENDPOINT` pointed at a private/internal Keycloak token URL the backends can resolve.

> `start-dev --import-realm` does not overwrite an existing realm in `identity_db`. After changing service clients or audience mappers in `realm-adorzia.json`, delete the realm and restart Keycloak — see [runbooks.md](runbooks.md#runbook-keycloak-realm-changes-are-not-picked-up).

### Local-only direct access grants

The five public clients have `directAccessGrantsEnabled: true` **solely so developers and automated checks can obtain tokens with `curl`** without completing a browser PKCE flow. This is a local development convenience and a deliberate deviation from production posture: production realms must disable direct access grants on all frontend clients and use Authorization Code + PKCE exclusively.

### Development test users

Imported by the realm file for local development only (password for all: `local_dev_only_change_me`, never use outside local environments):

| Username         | Email                              | Realm roles           |
| ---------------- | ---------------------------------- | --------------------- |
| `dev-user`       | `dev-user@adorzia.localhost`       | `user`                |
| `dev-designer`   | `dev-designer@adorzia.localhost`   | `user`, `designer`    |
| `dev-brand`      | `dev-brand@adorzia.localhost`      | `user`, `brand`       |
| `dev-moderator`  | `dev-moderator@adorzia.localhost`  | `user`, `moderator`   |
| `dev-admin`      | `dev-admin@adorzia.localhost`      | `user`, `admin`       |
| `dev-superadmin` | `dev-superadmin@adorzia.localhost` | `user`, `super_admin` |

Keycloak admin console: http://localhost:8080 (local default); staging/production exposes it at http://auth.adorzia.localhost behind NGINX/TLS. Bootstrap admin `kcadmin` / `local_dev_only_change_me`.

## Backend token verification

Implemented in `@adorzia/auth` and wired in each backend's `src/middleware/auth.ts`:

1. `authenticate` extracts the bearer token (`extractBearerToken`); missing tokens produce `401 UNAUTHORIZED` with `details.reason = TOKEN_MISSING`.
2. `createTokenVerifier` validates the JWT with `jose`:
   - signature against Keycloak JWKS (`createRemoteJWKSet` using `KEYCLOAK_JWKS_URI`, or issuer-derived URL),
   - `iss` equals `KEYCLOAK_ISSUER`,
   - `aud` includes `KEYCLOAK_AUDIENCE` (domain-specific — a Discovery token is rejected by Studio),
   - `exp`/`nbf` with small clock tolerance.
3. Roles are extracted from `realm_access.roles` and `resource_access.<client>.roles`; the resolved `AuthenticatedUser` (`id`, `username`, `email`, `name`, `roles`) is attached to `req.user`.
4. `requireRoles(...roles)` / `requireAnyRole` guard routes and respond `403 FORBIDDEN` when the caller lacks required roles (authentication failures remain `401`).
5. `TokenVerificationError.reason` distinguishes `TOKEN_MISSING`, `TOKEN_EXPIRED`, `TOKEN_INVALID`, `TOKEN_SIGNATURE_INVALID`, `TOKEN_CLAIMS_INVALID`; responses never leak token contents.

Every backend exposes `GET /api/v1/auth/me` guarded by `authenticate`: it returns the resolved caller (`{ data: { id, username, email, name, roles }, meta }`), `401` without a valid token, including through the gateway at `http://api.adorzia.localhost/api/v1/<domain>/auth/me`. Domain module routes under `/api/v1/*` use the same `authenticate` + `requireRoles` middleware.

### Internal API authentication (`/internal/v1`)

Studio mounts its service-to-service API at `/internal/v1/*` (`modules/catalog/presentation/internal.routes.ts`). NGINX and the Vercel gateway only proxy `/api/v1/<domain>/*`, so this router is reachable only on the backend's private address. `requireServiceAuth` (`src/middleware/serviceAuth.ts`) verifies the bearer JWT against `KEYCLOAK_AUDIENCE=studio-internal` and checks that the token's `azp` is in `INTERNAL_ALLOWED_CLIENTS`; human user tokens and service tokens for other audiences are rejected with `401`/`403`. Internal responses are hand-authored public snapshots and attestations, never owner DTOs.

### Obtaining a token locally

```bash
curl -s -X POST http://localhost:8080/realms/adorzia/protocol/openid-connect/token \
  -d grant_type=password \
  -d client_id=discovery-frontend \
  -d username=dev-designer \
  -d 'password=local_dev_only_change_me'
```

Through the NGINX auth hostname only when the gateway is reachable and `KEYCLOAK_HOSTNAME` is set to it (staging/production): `http://auth.adorzia.localhost/realms/adorzia/protocol/openid-connect/token`.

## Frontend integration

All five frontends initialize a Keycloak OIDC client using the shared `createOidcAuthClient` helper from `@adorzia/api-client` (Authorization Code + PKCE S256, no client secret, tokens stored only in `sessionStorage` under `adorzia.oidc.session`, pending PKCE transaction under `adorzia.oidc.tx`):

- Each app's `src/services/auth.ts` builds the issuer from `VITE_KEYCLOAK_URL` + `VITE_KEYCLOAK_REALM`, uses `VITE_KEYCLOAK_CLIENT_ID`, and registers the app origin root (`<origin>/`) as the redirect URI. `VITE_KEYCLOAK_URL` defaults to `http://localhost:8080` in `src/utils/env.ts` and `.env.example`; staging/production builds must pass the public auth hostname (`VITE_KEYCLOAK_URL=http://auth.adorzia.localhost`) as a build arg/env value because it is baked into the bundle.
- `src/services/api.ts` injects the token provider (`getAccessToken`) into both `apiClient` and `gatewayClient`, so every request carries `Authorization: Bearer <token>` and refreshes the access token when it is close to expiry.
- `src/main.tsx` completes the login callback on boot when the URL carries `code`/`state` parameters and strips those parameters from browser history before rendering the app.
- Studio exposes `/login` (used by Discovery sign-in links) to start the redirect flow, and the account menu Sign out action clears the session and redirects to Keycloak end-session.

Route guards derive from realm roles, but **all authorization decisions remain enforced server-side** — frontend visibility is never authorization.

## Operational notes

- Role mapping changes belong in Keycloak (realm roles or client roles), not in application tables.
- In production/staging set `KEYCLOAK_HOSTNAME` (Keycloak `KC_HOSTNAME`) to the public HTTPS auth hostname (e.g. `http://auth.adorzia.localhost`), align backend `KEYCLOAK_ISSUER` and frontend build `VITE_KEYCLOAK_URL` with it, enable TLS, disable `directAccessGrantsEnabled` and `sslRequired: none`, remove dev users/credentials, and verify JWKS is reachable over internal networking. Local development keeps `KEYCLOAK_HOSTNAME=http://localhost:8080` until the NGINX connectivity issue is resolved (see [runbooks.md](runbooks.md)).
- Secrets for Keycloak database credentials and admin bootstrap come from environment variables; never reuse the local placeholders.
