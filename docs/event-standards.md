# Event standards

## Broker topology

RabbitMQ 4.1 (management plugin enabled, web UI http://localhost:15672, user `adorzia`) loads `infrastructure/rabbitmq/definitions.json` at startup (`load_definitions` in `rabbitmq.conf`), which declares two durable topic exchanges:

| Exchange | Purpose |
|---|---|
| `adorzia.events` | Domain event bus; publishers send here with routing key = event type |
| `adorzia.events.dlx` | Dead-letter exchange for exhausted or malformed messages |

No queues or bindings are pre-declared: each consumer owns and declares its durable queue, retry queue and dead-letter queue when it starts.

## Envelope contract (`@adorzia/event-contracts`)

```json
{
  "id": "b1e2c3d4-…",
  "type": "studio.design.submitted",
  "version": 1,
  "source": "studio",
  "timestamp": "2026-01-01T00:00:00.000Z",
  "correlationId": "f0c…",
  "aggregateVersion": 4,
  "payload": {}
}
```

- `type` must match `^[a-z0-9]+(?:\.[a-z0-9_-]+){2,}$` — `<domain>.<entity>.<action>` in lowercase past tense for facts (e.g. `studio.design.submitted`).
- `version` starts at `1` (`EVENT_ENVELOPE_VERSION`); breaking payload changes bump the version and should be announced through routing keys or dual-publish during migration.
- `source` is the publishing service name (`discovery`, `studio`, `brands`, `admin`, `spotlight`).
- `correlationId` carries the originating request id so HTTP and async flows can be traced together.
- `aggregateVersion` is optional and monotonic per aggregate; consumers ignore stale events whose version is not newer than their stored aggregate version.
- Schema and helpers: `eventEnvelopeSchema`, `createEventEnvelope`, `parseEventEnvelope`, `safeParseEventEnvelope`, `routingKeyFor`, `bindingPatternForService`, `queueNameFor`, `deadLetterQueueFor`.
- Domain event type constants live in `@adorzia/event-contracts` (`DOMAIN_EVENT_TYPES`, `packages/event-contracts/src/domain-events.ts`).

## Publishing (`apps/<domain>/backend/src/events/publisher.ts`)

- `EventPublisher` uses an amqplib confirm channel on the shared connection and asserts `adorzia.events`.
- `publish(input)` builds an envelope via `createEventEnvelope` (generating `id`/`timestamp` if omitted), publishes persistent messages (`deliveryMode: 2`) with routing key = `event.type`, sets `messageId`, `correlationId`, `type`, `appId` and headers `x-event-version`, `x-event-source`, then waits for broker confirms.
- Errors surface to the caller; there is no silent publish.
- **Business code does not publish directly.** Use cases write an outbox row in the same Prisma transaction (`enqueueOutbox` in `src/events/outbox.ts`); the relay (`src/events/outboxRelay.ts`) publishes it through `EventPublisher`.

## Consuming (`apps/<domain>/backend/src/events/consumer.ts`)

`startEventConsumer({ queueName, bindingPatterns, onEvent, ... })`:

- Asserts both exchanges and declares:
  - durable queue `queueName` with `x-dead-letter-exchange=adorzia.events.dlx`, `x-dead-letter-routing-key=<queueName>.dlq`,
  - durable dead-letter queue `<queueName>.dlq` bound to the DLX,
  - durable retry queue `<queueName>.retry` with `x-message-ttl=retryDelayMs` (default 5000 ms) dead-lettering back through the default exchange to `queueName`.
- Binds `queueName` to `adorzia.events` for each pattern (e.g. `['studio.#', 'brands.brand.verified']`; `bindingPatternForService(service)` yields `<service>.#`).
- Consumes with manual acknowledgement and prefetch (default 10).
- Malformed envelopes are rejected without requeue (routed to DLQ) and logged with validation issues.
- Idempotency: before handling, `idempotencyStore.has(envelope.id)` skips duplicates (ack); after success `remember(envelope.id)`. Every domain consumer uses `createInboxIdempotencyStore(prisma, queueName)` backed by the service's durable `inbox_events` table (`{ eventId, queueName, eventType, processedAt }`, unique on `(queueName, eventId)`), so deduplication survives restarts and replays.
- Failure handling: handler errors publish the message to `<queue>.retry` with incremented `x-retry-count` header up to `maxRetries` (default 3); after exhaustion the message is `nack`ed without requeue and lands in the DLQ. Logs include queue, event id/type, attempt and reason; `dlq_messages_total` and `dlq_depth` metrics feed the Grafana event-pipeline dashboard and alerts.

## Transactional outbox (implemented)

All five services publish through their own `outbox_events` table and in-process relay (`src/events/outbox.ts`, `src/events/outboxRelay.ts`):

1. In one local database transaction, the use case persists the aggregate change **and** an outbox row (`id`, `aggregateType`, `aggregateId`, optional `aggregateVersion`, `eventType`, `eventVersion`, `payload`, `correlationId`, `catalogEntity`, `status = 'pending'`, `attempts`, `nextAttemptAt`, `occurredAt`).
2. A relay tick (every 2 s) reads `pending` / `failed` rows where `nextAttemptAt <= now` in `occurredAt` order, publishes each with the row's `id` as the envelope id, then marks it `published`.
3. Publish failures increment `attempts` with capped exponential backoff (1 s → 60 s). After 10 attempts the row becomes `failed` and triggers `OutboxEventsFailed`; requeue with `update outbox_events set status = 'pending', attempts = 0, nextAttemptAt = now() where status = 'failed'` once the broker is healthy (see [runbooks.md](runbooks.md#runbook-outbox-backlog-or-failed-rows)).
4. Relays emit `outbox_pending_events`, `outbox_failed_events`, `outbox_oldest_pending_age_seconds`, `outbox_relay_published_total`, `outbox_relay_failures_total`; alerts live in `infrastructure/prometheus/alerts.yml`.
5. Consumers stay idempotent by event id through `inbox_events`; the outbox guarantees at-least-once delivery.

The outbox and inbox tables live in each service's own Prisma schema — never shared across services.

## Active event flows

| Event type | Producer | Primary consumers |
|---|---|---|
| `studio.profile.updated / published / unpublished` | Studio | Discovery |
| `studio.design.changed`, `studio.collection.changed` | Studio | Discovery |
| `studio.publication.submitted / published / unpublished / taken-down` | Studio | Discovery (`studio.#`), Admin, Brands, Spotlight |
| `studio.credit.submitted / under-review / verified / disputed / revoked` | Studio | Admin, Brands (input), Discovery (verified credits) |
| `studio.passport.requested / issued / suspended / revoked` | Studio | Discovery |
| `studio.verification.requested` | Studio | Admin |
| `studio.rank.changed`, `studio.achievement.awarded / revoked` | Studio | Discovery |
| `admin.publication.gate-decided` | Admin | Studio |
| `admin.moderation.takedown-ordered` | Admin | Studio, Discovery |
| `admin.verification.approved / rejected` | Admin | Studio |
| `brands.credit.confirmed / declined` | Brands | Studio |
| `brands.publication.signoff-granted / signoff-declined` | Brands | Studio |
| `discovery.attribution.reported` | Discovery | Admin |
| `spotlight.feature.published` | Spotlight | Discovery |
| `spotlight.award.granted / revoked`, `spotlight.designer-of-month.selected` | Spotlight | Studio, Discovery |

Queue names, bindings, replay and DLQ procedures are documented in [runbooks.md](runbooks.md).

## Naming and versioning rules

- Routing keys: `<domain>.<entity>.<action>`; entities singular nouns, actions past-tense verbs for facts (`brand.verified`) or imperative for commands only when explicitly designed (`design.request-review`).
- Queue names: `<consuming-service>.<purpose>` (e.g. `discovery.designer-sync`); dead-letter queue is `<queue>.dlq`; retry queue is `<queue>.retry`.
- Payloads carry identifiers and minimal denormalized facts, never large binaries (use `S3_BUCKET` references instead).
- Consumers tolerate unknown fields and new minor fields; breaking changes bump `version`.
