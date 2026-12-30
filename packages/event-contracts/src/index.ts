import { SERVICE_NAMES, type ServiceName } from '@adorzia/types';
import { z } from 'zod';

/** Primary topic exchange for domain events. */
export const EVENT_EXCHANGE = 'adorzia.events';

/** Dead-letter topic exchange for failed event deliveries. */
export const EVENT_DEAD_LETTER_EXCHANGE = 'adorzia.events.dlx';

/** Default envelope schema version. */
export const EVENT_ENVELOPE_VERSION = 1;

export const serviceNameSchema = z.enum(SERVICE_NAMES);

export const eventTypeSchema = z
  .string()
  .min(3)
  .max(150)
  .regex(
    /^[a-z0-9]+(?:\.[a-z0-9_-]+){2,}$/,
    'Event type must follow <domain>.<entity>.<action> in lowercase',
  );

export const eventEnvelopeSchema = z.object({
  id: z.uuid(),
  type: eventTypeSchema,
  version: z.number().int().min(1),
  source: serviceNameSchema,
  timestamp: z.iso.datetime(),
  correlationId: z.string().min(1).max(128),
  /** Optional ordering version of the aggregate carried by this event. */
  aggregateVersion: z.number().int().min(1).optional(),
  payload: z.record(z.string(), z.unknown()),
});

export interface EventEnvelope<TPayload = Record<string, unknown>> {
  /** Unique event identifier (UUID v4). */
  id: string;
  /** Event type in `<domain>.<entity>.<action>` form; also used as the topic routing key. */
  type: string;
  /** Schema version of the payload contract. */
  version: number;
  /** Originating service. */
  source: ServiceName;
  /** ISO-8601 UTC timestamp of when the event was created. */
  timestamp: string;
  /** Correlation identifier propagated across HTTP and messaging boundaries. */
  correlationId: string;
  /** Optional ordering version of the aggregate carried by this event. */
  aggregateVersion?: number;
  /** Event-specific payload. */
  payload: TPayload;
}

export interface CreateEventEnvelopeInput<TPayload> {
  type: string;
  source: ServiceName;
  payload: TPayload;
  version?: number;
  correlationId?: string;
  id?: string;
  timestamp?: string;
  aggregateVersion?: number;
}

export function createEventEnvelope<TPayload>(
  input: CreateEventEnvelopeInput<TPayload>,
): EventEnvelope<TPayload> {
  return {
    id: input.id ?? crypto.randomUUID(),
    type: input.type,
    version: input.version ?? EVENT_ENVELOPE_VERSION,
    source: input.source,
    timestamp: input.timestamp ?? new Date().toISOString(),
    correlationId: input.correlationId ?? crypto.randomUUID(),
    ...(input.aggregateVersion !== undefined
      ? { aggregateVersion: input.aggregateVersion }
      : {}),
    payload: input.payload,
  };
}

export function parseEventEnvelope(input: unknown): EventEnvelope {
  return eventEnvelopeSchema.parse(input) as EventEnvelope;
}

export function safeParseEventEnvelope(
  input: unknown,
): z.ZodSafeParseResult<EventEnvelope> {
  return eventEnvelopeSchema.safeParse(input) as z.ZodSafeParseResult<EventEnvelope>;
}

/** Topic exchange routing key for an event (the event type itself). */
export function routingKeyFor(event: Pick<EventEnvelope, 'type'> | string): string {
  return typeof event === 'string' ? event : event.type;
}

/** Binding pattern that captures every event emitted by a service. */
export function bindingPatternForService(service: ServiceName): string {
  return `${service}.#`;
}

/** Stable queue name for a consumer owned by a service. */
export function queueNameFor(service: ServiceName, consumerName: string): string {
  return `${service}.${consumerName}`;
}

/** Dead-letter queue name paired with a consumer queue. */
export function deadLetterQueueFor(queueName: string): string {
  return `${queueName}.dlq`;
}

export * from './domain-events.js';
export * from './passport-attestation.js';
