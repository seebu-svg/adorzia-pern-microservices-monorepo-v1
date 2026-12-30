# Runbooks

Operational procedures for the event-driven Adorzia stack. All commands assume the default local stack (compose infrastructure + host-run apps). See [local-development.md](local-development.md) for setup.

## Quick reference

| Item                          | Value                                                                                                                                          |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Backends                      | discovery `:4000`, studio `:4001`, brands `:4002`, admin `:4003`, spotlight `:4004`                                                            |
| Health / readiness            | `/health`, `/ready` (dependency checks), `/metrics`                                                                                            |
| RabbitMQ management           | http://localhost:15672 (`adorzia` / `local_dev_only_change_me`)                                                                                |
| Prometheus / Grafana          | http://localhost:9090 / http://localhost:3100 (`admin` / `local_dev_only_change_me`)                                                           |
| Keycloak / OIDC issuer        | Local `http://localhost:8080` (issuer `http://localhost:8080/realms/adorzia`); staging/production `http://auth.adorzia.localhost` behind NGINX |
| Grafana dashboard             | **Adorzia / Event Pipeline** (`infrastructure/grafana/dashboards/event-pipeline.json`)                                                         |
| Alert rules                   | `infrastructure/prometheus/alerts.yml`                                                                                                         |
| Outbox table (per service DB) | `<domain>_db.outbox_events` (`status` = `pending` / `published` / `failed`)                                                                    |
| Inbox table (per consumer DB) | `inbox_events` (unique event id per queue)                                                                                                     |

### Consumers and queues

| Service   | Queue                    | Bindings                                                                                                                                                   |
| --------- | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Discovery | `discovery.catalog-sync` | `studio.#`, `spotlight.#` (catalog/profile/design/publication/passport/rank projections)                                                                   |
| Admin     | `admin.domain-sync`      | `studio.publication.submitted`, `studio.verification.requested`, `studio.credit.submitted`, `studio.credit.under-review`, `discovery.attribution.reported` |
| Brands    | `brands.domain-sync`     | `studio.credit.submitted`, `studio.publication.submitted`                                                                                                  |
| Studio    | `studio.domain-sync`     | `admin.publication.*`, `admin.moderation.*`, `admin.verification.*`, `brands.credit.*`, `brands.publication.*`, `spotlight.award.*`                        |
| Spotlight | `spotlight.domain-sync`  | `studio.publication.unpublished`, `studio.publication.taken-down`                                                                                          |

Each queue has a paired `<queue>.retry` queue (5 s TTL) and `<queue>.dlq` dead-letter queue on `adorzia.events.dlx`.

### Monitored alerts

- `AdorziaServiceDown` — `/metrics` scrape failure.
- `OutboxLagHigh`, `OutboxEventsFailed`, `OutboxRelayFailures` — pending backlog age, rows exhausted after 10 attempts, relay publish failures.
- `DeadLetterQueueNotEmpty`, `DeadLetterQueueRouting` — DLQ depth > 0 / dead letters arriving.
- `CatalogSyncLagHigh`, `CatalogFullSyncStale`, `CatalogReconcileFailures` — Discovery projection lag and reconciliation failures.

Treat any `*_failed_events > 0` or `dlq_depth > 0` as actionable; pending lag alone is usually transient during normal event bursts.

## Runbook: end-to-end lifecycle test

The Playwright suite (`tests/e2e/publication-lifecycle.spec.ts`) drives Studio → Admin → Discovery over HTTP: profile publish, design creation, publication submit/approval/publish, passport request/verification with attestation validation, moderation takedown propagation. No browser is required.

Prerequisites:

1. `corepack pnpm infra:up` (Postgres, Redis, RabbitMQ, MinIO, Keycloak, NGINX).
2. `corepack pnpm db:migrate` and `corepack pnpm db:seed`.
3. All five backends running (`corepack pnpm dev`, or individual backends) and `corepack pnpm health` passing.
4. Keycloak realm matches `infrastructure/keycloak/realm-adorzia.json` (see next runbook if you changed it).

Run:

```bash
mkdir -p .tmp && TMPDIR="$PWD/.tmp" corepack pnpm test:e2e
```

Endpoint overrides (for containerized or remote stacks): `E2E_STUDIO_API_BASE`, `E2E_DISCOVERY_API_BASE`, `E2E_ADMIN_API_BASE`, `E2E_KEYCLOAK_BASE`, `E2E_KEYCLOAK_REALM`, `E2E_WAIT_TIMEOUT_MS`, `E2E_TIMEOUT_MS`.

Each run uses a unique run id so it can be repeated against the same database; previous runs leave their own publications/passports behind (expected).

## Runbook: Keycloak realm changes are not picked up

`start-dev --import-realm` only imports the realm when it does **not** exist in `identity_db`. Editing `infrastructure/keycloak/realm-adorzia.json` (clients, audience mappers, roles) has no effect on an existing volume.

Fix (local only — this deletes realm sessions and resets realm data):

```bash
# 1. Obtain a master-realm admin token
TOKEN=$(curl -s -X POST http://localhost:8080/realms/master/protocol/openid-connect/token \
  -d grant_type=password -d client_id=admin-cli \
  -d username=kcadmin -d 'password=local_dev_only_change_me' \
  | sed -n 's/.*"access_token":"\([^"]*\)".*/\1/p')

# 2. Delete the persisted realm
curl -si -X DELETE -H "Authorization: Bearer $TOKEN" \
  http://localhost:8080/admin/realms/adorzia   # expect 204

# 3. Restart Keycloak so it re-imports the JSON file
docker compose restart keycloak
```

Wait until `Realm 'adorzia' imported` appears in `docker compose logs -f keycloak` (typically 25–60 s) and a client-credentials request succeeds before restarting backends. Host-run backends cache JWKS per process; restart them after realm recreation.

## Runbook: service-to-service 401s

Symptom: consumer/relay logs show `Service token request failed` or Studio `/internal/v1/*` returns `401 Access token is missing or invalid`.

Checks:

1. **Client credentials work** for every service client (`discovery-service`, `studio-service`, `brands-service`, `admin-service`, `spotlight-service`). If the response is `401 invalid_client`, the realm is missing service clients — apply the realm re-import runbook above.
2. **Token endpoint reachability**: with the local default issuer (`KEYCLOAK_ISSUER=http://localhost:8080/realms/adorzia`) the derived token endpoint is `http://localhost:8080/realms/adorzia/protocol/openid-connect/token`, reachable from host processes; each backend `.env` also sets `KEYCLOAK_TOKEN_ENDPOINT` explicitly. Compose sets `http://keycloak:8080/...` for containers. If you switch `KEYCLOAK_ISSUER` to the public `auth.adorzia.localhost` hostname, set `KEYCLOAK_TOKEN_ENDPOINT` to an internal URL the backend can resolve (and ensure JWKS is reachable).
3. **Audience**: Studio's internal API requires `aud` to include `studio-internal` and `azp` to be in `INTERNAL_ALLOWED_CLIENTS`. Every calling service client must carry the `<service>-internal-audience` mapper (for its own internal API) **and** the `<service>-studio-internal-audience` mapper. Decode a token with `jq` to verify `aud`/`azp` before restarting backends.
4. **JWKS cache**: after changing mappers, restart the calling and receiving backends so fresh tokens/JWKS are loaded.

Verify directly:

```bash
TOKEN=$(curl -s -X POST http://localhost:8080/realms/adorzia/protocol/openid-connect/token \
  -d grant_type=client_credentials -d client_id=discovery-service \
  -d client_secret=local_discovery_service_secret | jq -r .access_token)
curl -s -H "Authorization: Bearer $TOKEN" http://localhost:4001/internal/v1/passport-keys
```

## Runbook: NGINX gateway 502 / auth hostname connectivity (rootless Podman)

Symptoms: a browser or `curl` cannot reach `http://auth.adorzia.localhost` (`getent hosts auth.adorzia.localhost` returns nothing), `*.adorzia.localhost` requests to NGINX return `502 Bad Gateway`, and `docker compose logs nginx` shows `connect() failed (113: Host is unreachable)` for the upstream (`keycloak:8080`, `host.containers.internal:4000-4004` or `:3000-3004`). Studio/Discovery login on `http://localhost:3001` also breaks when the OIDC authorization redirect targets a host that does not resolve.

Local state on the verification host (rootless Podman 5.4.2 emulating Docker):

- Rootless Podman cannot bind port 80, so root `.env` sets `ADORZIA_HTTP_PORT=8008` and NGINX is published on `8008->80`.
- `*.adorzia.localhost` is not in `/etc/hosts` and does not resolve on the host.
- The NGINX container cannot reach the host gateway or the Keycloak container address in this environment (`Host is unreachable`), so every proxied route returns 502.
- Local development therefore bypasses NGINX for OIDC: Keycloak runs with `KEYCLOAK_HOSTNAME=http://localhost:8080` (root `.env` -> `KC_HOSTNAME=http://localhost:8080`), backends default to `KEYCLOAK_ISSUER=http://localhost:8080/realms/adorzia`, frontends default to `VITE_KEYCLOAK_URL=http://localhost:8080`, and frontends are opened directly on `http://localhost:3000-3004`. Login, token refresh, logout, backend JWT validation and service tokens all work through `http://localhost:8080` and the backend ports. `http://auth.adorzia.localhost` (and the `*.adorzia.localhost` NGINX routes) remain the intended staging/production entry point and are preserved in `infrastructure/nginx/*.conf` and the frontend Dockerfile build-arg defaults.

**Must be resolved before staging deployment:**

1. **Name resolution**: staging DNS (or `/etc/hosts` locally) must resolve `auth.adorzia.localhost` and every domain `*.adorzia.localhost` to the NGINX edge.
2. **Privileged ports / TLS**: publish NGINX on 80/443 (rootful Docker, a host with `net.ipv4.ip_unprivileged_port_start=80`, or a load balancer in front) and terminate TLS for the auth host.
3. **Container to upstream connectivity**: from inside the NGINX container, verify both paths:

   ```bash
   docker exec adorzia-nginx-1 wget -qO- http://keycloak:8080/realms/adorzia/.well-known/openid-configuration
   docker exec adorzia-nginx-1 wget -qO- http://host.containers.internal:4001/health
   ```

   Check the `extra_hosts` `host-gateway` mapping, Podman/Docker network mode, and host firewall. In the fully containerized workflow NGINX uses `infrastructure/nginx/containerized.conf` (compose DNS names) instead of `host.containers.internal`.

4. **Switch the hostname consistently** once NGINX connectivity works:
   - root `.env`: `KEYCLOAK_HOSTNAME=http://auth.adorzia.localhost` (or the staging HTTPS auth host)
   - each backend: `KEYCLOAK_ISSUER=http://auth.adorzia.localhost/realms/adorzia` and `KEYCLOAK_TOKEN_ENDPOINT` on an internal URL reachable from the backend (e.g. `http://keycloak:8080/realms/adorzia/protocol/openid-connect/token` in compose)
   - each frontend build: `VITE_KEYCLOAK_URL=http://auth.adorzia.localhost` (Dockerfile build arg or `.env`)
   - recreate Keycloak after changing `KC_HOSTNAME`: `docker compose up -d --force-recreate keycloak` (about two minutes), then restart backends so issuer/JWKS config is reloaded.
5. **Verify the full edge path**:

   ```bash
   curl -si http://auth.adorzia.localhost/realms/adorzia/.well-known/openid-configuration | head
   # expect 200 and "issuer": "http://auth.adorzia.localhost/realms/adorzia"
   curl -si -H 'Host: api.adorzia.localhost' http://127.0.0.1/api/v1/studio/health
   ```

   Start a Studio login and confirm the Keycloak form `action` and the callback redirect both use the auth host. A mismatch between `KC_HOSTNAME`, backend `KEYCLOAK_ISSUER` and `VITE_KEYCLOAK_URL` surfaces as `401 TOKEN_CLAIMS_INVALID` (issuer mismatch) or a redirect to an unresolvable host.

## Runbook: outbox backlog or failed rows

Symptoms: alerts `OutboxLagHigh` / `OutboxEventsFailed` / `OutboxRelayFailures`; events stop arriving at consumers; `outbox_pending_events` or `outbox_failed_events` climbing on `/metrics`.

1. Inspect backlog per service (example Studio):

   ```bash
   docker exec adorzia-postgres-1 psql -U studio_user -d studio_db -c \
     "select status, count(*), min(\"occurredAt\"), max(attempts) from outbox_events group by status;"
   docker exec adorzia-postgres-1 psql -U studio_user -d studio_db -c \
     "select id, \"eventType\", status, attempts, \"nextAttemptAt\" from outbox_events where status <> 'published' order by \"occurredAt\" limit 20;"
   ```

2. Check backend logs for `outbox publish failed` / `outbox relay tick failed`. Typical causes: RabbitMQ down/unreachable, invalid `RABBITMQ_URL`, exhausted retry rows (`status = 'failed'`, `attempts >= 10`).
3. Restore the dependency (e.g. `docker compose restart rabbitmq`, verify `/ready` reports rabbitmq ok). Pending rows resume automatically with exponential backoff (capped at 60 s); no manual replay is needed for transient failures.
4. For rows already marked `failed`, fix the cause, then requeue them atomically:

   ```sql
   update outbox_events
   set status = 'pending', attempts = 0, "nextAttemptAt" = now()
   where status = 'failed';
   ```

5. Consumers are idempotent via `inbox_events`; duplicates are acknowledged and skipped, so replay is safe. If a bulk replay floods consumers, drain the queue and watch `catalog_reconcile_*` metrics afterwards.

## Runbook: dead-letter queue (DLQ)

A message lands in `<queue>.dlq` when a handler fails three times (malformed envelopes are dead-lettered immediately without retry).

1. List DLQ depth and messages (management API):

   ```bash
   curl -s -u adorzia:local_dev_only_change_me http://localhost:15672/api/queues \
     | jq -r '.[] | select(.name|test("\\.dlq$")) | "\(.name): \(.messages)"'
   curl -s -u adorzia:local_dev_only_change_me \
     -X POST -H 'content-type: application/json' \
     -d '{"count":10,"ackmode":"ack_requeue_true","encoding":"auto"}' \
     http://localhost:15672/api/queues/%2F/discovery.catalog-sync.dlq/get | jq '.[].payload' | head
   ```

2. Find the root cause in backend logs by queue and `eventId` (`event handler failed; retry scheduled`, `dead-lettered`, `prisma error`). Common historical causes were malformed identifiers hitting UUID columns (now guarded in catalog snapshots, passport lookups and takedown handlers).
3. Fix the code/config and restart the owning consumer backend.
4. Replay: republish the payload from the DLQ to `adorzia.events` with its original routing key (`type`) via the management UI (Queues → `<queue>.dlq` → Get message → Publish message with `routing_key` = `type`, exchange `adorzia.events`, persistence enabled), or use `rabbitmqadmin`. Because consumers write `inbox_events`, replaying an already-processed event is harmless. Purge the DLQ entry only after successful replay (or intentionally discard if the event is obsolete).
5. Confirm `dlq_depth` returns to zero and dashboards clear.

## Runbook: Discovery catalog drift or stale content

Discovery projects Studio public snapshots event-first, with a reconciliation tick every `CATALOG_RECONCILE_INTERVAL_MS` (default 15 min). Reconciliation pulls Studio's `/internal/v1/catalog/changes?cursor=...`, compares checksums, repairs rows, and purges the public cache version.

Symptoms: a public page still shows unpublished/revoked content (or misses new content) after events were processed; alerts `CatalogSyncLagHigh`, `CatalogFullSyncStale`, `CatalogReconcileFailures`.

1. Check Discovery logs for `catalog reconciliation completed` / `catalog reconciliation tick failed` and `/metrics` values `catalog_sync_last_event_age_seconds`, `catalog_sync_last_full_sync_age_seconds`, `catalog_reconcile_failures_total`.
2. Verify Studio internal API health with a service token (see service-to-service runbook).
3. Check `catalog_sync_state` in `discovery_db` for the stored cursor and last run timestamps.
4. Restarting the Discovery backend triggers an immediate reconciliation tick on startup; alternatively wait for the next interval. Reconciliation is idempotent and safe to trigger repeatedly.
5. Redis public responses are versioned by `public cache version` (`bumpPublicCacheVersion`); any projection change or reconciliation diff bumps it, so no manual cache flush is required. If Redis was unavailable, fix Redis connectivity and restart Discovery.

## Runbook: moderation takedown / unpublish propagation

Admin orders takedowns through `POST /api/v1/moderation/takedowns` with `{ entityType, entityId, reason, decisionRef }` (`entityType` = `publication` | `passport`, `entityId` = publication UUID or passport code/UUID). Admin writes a decision row and outbox event `admin.moderation.takedown-ordered` atomically.

Expected propagation (seconds):

1. Admin relay publishes `admin.moderation.takedown-ordered`.
2. Studio `studio.domain-sync` revokes the passport (status `revoked`, public event recorded, `studio.passport.revoked` outbox event) or marks the publication `taken_down` (`studio.publication.taken-down`).
3. Discovery `discovery.catalog-sync` deletes the passport/publication projection rows and bumps the public cache version.
4. `/api/v1/verify?code=...` switches to `revoked: true`, `verified: false`; catalog endpoints return `404`.

If propagation stalls, inspect Studio logs for handler failures (they surface in `studio.domain-sync.dlq` after 3 attempts) and apply the DLQ runbook. Takedown replay is idempotent — an already-revoked passport returns `true` without new events.

## Runbook: passport attestation verification failures

Discovery `/api/v1/verify` calls Studio `/internal/v1/passports/:code/attestation` and `/internal/v1/passport-keys` live (`PASSPORT_LIVE_CHECK` defaults to `true`). Verification checks `sha256(canonicalJson({passportCode, passportScope, payloadVersion, snapshot}))` matches `payloadHash` and the Ed25519 signature verifies with the key matching `attestation.keyId`.

- `reason: NO_ATTESTATION` — passport is not verified yet (only verified passports are signed).
- `reason: KEYS_UNAVAILABLE` / HTTP `503 VERIFICATION_UNAVAILABLE` — Studio unreachable or service token failure; follow the service-to-service runbook.
- `reason: UNKNOWN_KEY` — `keyId` does not match `PASSPORT_SIGNING_KEY_ID`; check the Studio env value and key rotation state.
- `reason: INVALID_ATTESTATION` with `hashMatches: false` — snapshot canonicalization drift (e.g. Date/number serialization differences between signing and HTTP transport) or the snapshot changed after signing. Never edit verified passport fields directly; re-verify through the workflow to issue a new attestation version.
- Signing key: `PASSPORT_SIGNING_KEY` (base64 PKCS#8 Ed25519 DER) with `PASSPORT_SIGNING_KEY_ID`; when unset, Studio uses a development-only key. Production must supply a managed secret key, publish only public JWK material, and keep the previous public key available while re-attesting passports if the key rotates.
- Attestations are versioned per passport (`payloadVersion` ascending); the latest version is authoritative. To inspect an attestation locally:

  ```bash
  curl -s -H "Authorization: Bearer $SERVICE_TOKEN" \
    http://localhost:4001/internal/v1/passports/DDP-2026-A1B2C3/attestation | jq
  ```
