# Authentication

Authentication is centralized in **Keycloak 26.4** (container `keycloak`, realm `adorzia`, database `identity_db`). Backend APIs verify tokens locally; frontends are public OIDC clients using Authorization Code flow with PKCE.

## Realm configuration

`infrastructure/keycloak/realm-adorzia.json` is imported on startup (`start-dev --import-realm`) and defines:

- Realm `adorzia`, `sslRequired: none` (local HTTP only), registration disabled.
- Realm roles: `user`, `designer`, `brand`, `moderator`, `admin`, `super_admin`.
- Five public OIDC clients, each with PKCE `S256`, standard flow enabled, localhost and `*.adorzia.localhost` redirect/web origins, and an **audience protocol mapper** that adds the domain API audience to access tokens.

| Client | Web origins | Access-token audience | Backend env |
|---|---|---|---|
| `discovery-frontend` | `http://adorzia.localhost`, `http://localhost:3000` | `discovery-api` | `KEYCLOAK_AUDIENCE=discovery-api` |
| `studio-frontend` | `http://studio.adorzia.localhost`, `http://localhost:3001` | `studio-api` | `studio-api` |
| `brands-frontend` | `http://brands.adorzia.localhost`, `http://localhost:3002` | `brands-api` | `brands-api` |
| `admin-frontend` | `http://admin.adorzia.localhost`, `http://localhost:3003` | `admin-api` | `admin-api` |
| `spotlight-frontend` | `http://spotlight.adorzia.localhost`, `http://localhost:3004` | `spotlight-api` | `spotlight-api` |

Issuer for all tokens: `http://auth.adorzia.localhost/realms/adorzia` (`KC_HOSTNAME=http://auth.adorzia.localhost`). Backends fetch JWKS from `KEYCLOAK_JWKS_URI` (default `http://localhost:8080/realms/adorzia/protocol/openid-connect/certs` for host-run processes; `http://keycloak:8080/...` in the containerized compose file).

### Local-only direct access grants

The five public clients have `directAccessGrantsEnabled: true` **solely so developers and automated checks can obtain tokens with `curl`** without completing a browser PKCE flow. This is a local development convenience and a deliberate deviation from production posture: production realms must disable direct access grants on all frontend clients and use Authorization Code + PKCE exclusively.

### Development test users

Imported by the realm file for local development only (password for all: `local_dev_only_change_me`, never use outside local environments):

| Username | Email | Realm roles |
|---|---|---|
| `dev-user` | `dev-user@adorzia.localhost` | `user` |
| `dev-designer` | `dev-designer@adorzia.localhost` | `user`, `designer` |
| `dev-brand` | `dev-brand@adorzia.localhost` | `user`, `brand` |
| `dev-moderator` | `dev-moderator@adorzia.localhost` | `user`, `moderator` |
| `dev-admin` | `dev-admin@adorzia.localhost` | `user`, `admin` |
| `dev-superadmin` | `dev-superadmin@adorzia.localhost` | `user`, `super_admin` |

Keycloak admin console: http://auth.adorzia.localhost (or http://localhost:8080), bootstrap admin `kcadmin` / `local_dev_only_change_me`.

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

Every backend currently exposes one protected probe: `GET /api/v1/auth/me` returns the resolved caller (`{ data: { id, username, email, name, roles }, meta }`), `401` without a valid token, including through the gateway at `http://api.adorzia.localhost/api/v1/<domain>/auth/me`.

### Obtaining a token locally

```bash
curl -s -X POST http://localhost:8080/realms/adorzia/protocol/openid-connect/token \
  -d grant_type=password \
  -d client_id=discovery-frontend \
  -d username=dev-designer \
  -d 'password=local_dev_only_change_me'
```

Alternatively through the NGINX auth hostname: `http://auth.adorzia.localhost/realms/adorzia/protocol/openid-connect/token`.

## Frontend integration (next milestone)

The frontends currently render foundation landing pages only; they do not yet initialize an OIDC client. The planned integration uses a Keycloak JS adapter configured from public env (`VITE_KEYCLOAK_URL`, `VITE_KEYCLOAK_REALM`, `VITE_KEYCLOAK_CLIENT_ID`) with Authorization Code + PKCE, silent SSO checks and token injection into `@adorzia/api-client` via its `getAccessToken` hook. Route guards derive from realm roles, but **all authorization decisions remain enforced server-side** — frontend visibility is never authorization.

## Operational notes

- Role mapping changes belong in Keycloak (realm roles or client roles), not in application tables.
- In production set `KC_HOSTNAME` to the public HTTPS auth hostname, enable TLS, disable `directAccessGrantsEnabled` and `sslRequired: none`, remove dev users/credentials, and verify JWKS is reachable over internal networking.
- Secrets for Keycloak database credentials and admin bootstrap come from environment variables; never reuse the local placeholders.
