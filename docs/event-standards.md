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
  "payload": {}
}
```

- `type` must match `^[a-z0-9]+(?:\.[a-z0-9_-]+){2,}$` — `<domain>.<entity>.<action>` in lowercase past tense for facts (e.g. `studio.design.submitted`).
- `version` starts at `1` (`EVENT_ENVELOPE_VERSION`); breaking payload changes bump the version and should be announced through routing keys or dual-publish during migration.
- `source` is the publishing service name (`discovery`, `studio`, `brands`, `admin`, `spotlight`).
- `correlationId` carries the originating request id so HTTP and async flows can be traced together.
- Schema and helpers: `eventEnvelopeSchema`, `createEventEnvelope`, `parseEventEnvelope`, `safeParseEventEnvelope`, `routingKeyFor`, `bindingPatternForService`, `queueNameFor`, `deadLetterQueueFor`.

## Publishing (`apps/<domain>/backend/src/events/publisher.ts`)

- `EventPublisher` uses an amqplib confirm channel on the shared connection and asserts `adorzia.events`.
- `publish(input)` builds an envelope via `createEventEnvelope` (generating `id`/`timestamp` if omitted), publishes persistent messages (`deliveryMode: 2`) with routing key = `event.type`, sets `messageId`, `correlationId`, `type`, `appId` and headers `x-event-version`, `x-event-source`, then waits for broker confirms.
- Errors surface to the caller; there is no silent publish.
- **No business events are published yet.** `createEventPublisher()` and `resetPublisherChannel()` are the integration hooks for future use cases.

## Consuming (`apps/<domain>/backend/src/events/consumer.ts`)

`startEventConsumer({ queueName, bindingPatterns, onEvent, ... })`:

- Asserts both exchanges and declares:
  - durable queue `queueName` with `x-dead-letter-exchange=adorzia.events.dlx`, `x-dead-letter-routing-key=<queueName>.dlq`,
  - durable dead-letter queue `<queueName>.dlq` bound to the DLX,
  - durable retry queue `<queueName>.retry` with `x-message-ttl=retryDelayMs` (default 5000 ms) dead-lettering back through the default exchange to `queueName`.
- Binds `queueName` to `adorzia.events` for each pattern (e.g. `['studio.#', 'brands.brand.verified']`; `bindingPatternForService(service)` yields `<service>.#`).
- Consumes with manual acknowledgement and prefetch (default 10).
- Malformed envelopes are rejected without requeue (routed to DLQ) and logged with validation issues.
- Idempotency: before handling, `idempotencyStore.has(envelope.id)` skips duplicates (ack); after success `remember(envelope.id)`. The default in-memory store is bounded (5000 keys, FIFO eviction); a Redis/DB-backed store implementing the same `IdempotencyStore` interface is required for durable deduplication across restarts.
- Failure handling: handler errors publish the message to `<queue>.retry` with incremented `x-retry-count` header up to `maxRetries` (default 3); after exhaustion the message is `nack`ed without requeue and lands in the DLQ. Logs include queue, event id/type, attempt and reason.

## Transactional outbox (required for future publishers)

To avoid dual-write inconsistencies between a service database and RabbitMQ:

1. In one local database transaction, persist the aggregate change **and** an outbox row (event id, type, version, payload, correlation id, status `pending`).
2. A relay (BullMQ job or poller inside the same service) reads pending rows in order, publishes each to `adorzia.events` and marks it `published` (or increments attempts with backoff).
3. Consumers stay idempotent by event id; outbox guarantees at-least-once delivery.

The outbox table is added to each publishing service's own Prisma schema when its first business event is introduced — never shared across services.

## Naming and versioning rules

- Routing keys: `<domain>.<entity>.<action>`; entities singular nouns, actions past-tense verbs for facts (`brand.verified`) or imperative for commands only when explicitly designed (`design.request-review`).
- Queue names: `<consuming-service>.<purpose>` (e.g. `discovery.designer-sync`); dead-letter queue is `<queue>.dlq`; retry queue is `<queue>.retry`.
- Payloads carry identifiers and minimal denormalized facts, never large binaries (use `S3_BUCKET` references instead).
- Consumers tolerate unknown fields and new minor fields; breaking changes bump `version`.
