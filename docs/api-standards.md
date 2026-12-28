# API standards

## Base paths and gateway

- Each backend serves its API under `/api/v1` on its own port (`discovery 4000`, `studio 4001`, `brands 4002`, `admin 4003`, `spotlight 4004`).
- Through NGINX: `http://api.adorzia.localhost/api/v1/<domain>/<rest>` is rewritten to `/api/v1/<rest>` on the owning backend. Example: `GET http://api.adorzia.localhost/api/v1/studio/info` → `GET http://localhost:4001/api/v1/info`.
- NGINX also exposes `/api/v1/<domain>/health` and `/api/v1/<domain>/ready`, matching each backend's `/api/v1/health` and `/api/v1/ready` aliases.
- Direct service ports are available locally for debugging; frontends use `VITE_API_URL` (direct) or `VITE_API_GATEWAY_URL` (gateway client in `src/services/api.ts`).

## Response envelope

Every JSON response uses the envelopes in `@adorzia/types`:

Success:

```json
{
  "data": { "status": "ok", "service": "discovery", "uptimeSeconds": 42 },
  "meta": { "requestId": "f0c…", "timestamp": "2026-01-01T00:00:00.000Z" }
}
```

Error:

```json
{
  "error": { "code": "NOT_FOUND", "message": "Route GET /nope not found" },
  "meta": { "requestId": "f0c…", "timestamp": "2026-01-01T00:00:00.000Z" }
}
```

`error.details` is optional and carries safe structured context (for example validation issues or auth failure `reason`). Helpers: `ok(res, data, status?)` and `fail(res, status, code, message, details?)` in `src/utils/http.ts`.

## Error handling

`src/middleware/errorHandler.ts` translates errors into the envelope:

| Condition | Status | Code |
|---|---|---|
| Unknown route (`notFoundHandler`) | 404 | `NOT_FOUND` |
| `ValidationError` from `@adorzia/validation` | 400 | `VALIDATION_ERROR` (details: issues) |
| Malformed JSON body | 400 | `INVALID_JSON` |
| `HttpError(status, code, message, details?)` | as thrown | as thrown |
| Missing/invalid bearer token (`authenticate`) | 401 | `UNAUTHORIZED` (details.reason) |
| Missing roles (`requireRoles`) | 403 | `FORBIDDEN` |
| Anything else | 500 | `INTERNAL_ERROR` — message is generic in production, original message in development; stack is logged, never returned |

## Shared endpoints (every backend)

| Endpoint | Auth | Response |
|---|---|---|
| `GET /health` | none | `200` `{ status: "ok", service, uptimeSeconds }` |
| `GET /ready` | none | `200` when `checks` (postgres, redis, rabbitmq, storage) all ok, else `503` with `status: "degraded"`; each check reports `ok`, `latencyMs`, optional `error`; probes time out after 3s |
| `GET /api/v1/info` | none | service metadata (`name`, `title`, `description`, `version`, `environment`, `apiPrefix`) |
| `GET /api/v1/auth/me` | bearer | resolved caller `{ id, username, email, name, roles }` |
| `GET /docs` | none | Swagger UI |
| `GET /docs/openapi.json` | none | OpenAPI 3.1.0 document (`src/utils/openapi.ts`) |
| `GET /metrics` | local dev open; restricted in production | Prometheus text exposition |

Not found and error responses cover all unmatched routes, including under `/api/v1`.

## Request correlation and logging

- `attachRequestId` accepts a valid incoming `X-Request-ID` (`[A-Za-z0-9._-]{1,128}`) or generates a UUID, stores it on `req.requestId` / `res.locals.requestId`, and echoes it in the `X-Request-ID` response header. NGINX forwards a client `X-Request-ID` or generates one and exposes it on gateway responses.
- `requestLogger` writes one structured Pino line per completed request (`method`, `path`, `statusCode`, `durationMs`, `requestId`, `userAgent`, `ip`) and skips `/health`, `/ready`, `/metrics` and their aliases to reduce noise.

## Security headers, CORS, limits

- Security headers on every response: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, plus HSTS in production.
- CORS uses an explicit allowlist from `CORS_ORIGINS` (comma-separated, parsed by `@adorzia/config`); requests from non-allowlisted origins receive no CORS headers. Allowed headers: `Authorization, Content-Type, X-Request-ID, X-Correlation-ID`; exposed: `X-Request-ID`; preflight returns `204`.
- Body size capped at 1 MB (`express.json`/`urlencoded`); NGINX caps request bodies at 10 MB and rate limits API traffic at 20 r/s (burst 40). `X-Powered-By` is disabled; `trust proxy` is configurable via `TRUST_PROXY`.

## Metrics and operational endpoints

- `prom-client` registry with default labels `{ service }`, default Node process metrics, `http_requests_total` and `http_request_duration_seconds` labelled by `method`, `route`, `status_code`.
- In `NODE_ENV=production`, `/metrics` requires either a private-network caller IP or a bearer/X-Metrics-Token matching `METRICS_TOKEN` (timing-safe comparison); otherwise `401`/`403`.
- `/health` and `/ready` are intentionally unauthenticated for orchestrators; in production the gateway should only expose what platforms require.

## Validation and future business endpoints

- Validate input with Zod schemas and `parseWithSchema` from `@adorzia/validation` (throws `ValidationError` → 400 envelope with issues).
- Use UUID path parameters, cursor or page/limit pagination (`paginationQuerySchema`), consistent `{ items, page, pageSize, total, totalPages }` list envelopes (`Paginated<T>`).
- Document every business route in `src/utils/openapi.ts`; keep `/docs` accurate as modules are added.
- API versions live in the path (`/api/v1`); breaking changes create a new version prefix rather than mutating v1 contracts.
