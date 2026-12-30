import {
  EVENT_DEAD_LETTER_EXCHANGE,
  EVENT_EXCHANGE,
  deadLetterQueueFor,
  safeParseEventEnvelope,
  type EventEnvelope,
} from '@adorzia/event-contracts';
import type { Channel, ConsumeMessage } from 'amqplib';

import { logger } from '../infrastructure/logger.js';
import { getRabbitMqConnection } from '../infrastructure/messaging/rabbitmq.js';
import { recordDeadLetter, setDeadLetterDepth } from '../middleware/metrics.js';

export interface IdempotencyStore {
  has(key: string): Promise<boolean>;
  remember(key: string): Promise<void>;
}

/** In-process idempotency cache; swap for Redis/DB storage for durable deduplication. */
export function createMemoryIdempotencyStore(
  maxEntries = 5000,
): IdempotencyStore {
  const keys = new Map<string, true>();
  return {
    async has(key) {
      return keys.has(key);
    },
    async remember(key) {
      keys.set(key, true);
      if (keys.size > maxEntries) {
        const oldest = keys.keys().next().value;
        if (oldest !== undefined) keys.delete(oldest);
      }
    },
  };
}

export interface EventConsumerOptions {
  /** Durable queue owned by this consumer, e.g. `discovery.designer-sync`. */
  queueName: string;
  /** Topic binding patterns, e.g. `['studio.#', 'brands.brand.verified']`. */
  bindingPatterns: string[];
  onEvent: (envelope: EventEnvelope, message: ConsumeMessage) => Promise<void>;
  prefetch?: number;
  maxRetries?: number;
  retryDelayMs?: number;
  idempotencyStore?: IdempotencyStore;
}

export interface EventConsumerHandle {
  close(): Promise<void>;
}

function retryCountOf(message: ConsumeMessage): number {
  const raw: unknown = message.properties.headers?.['x-retry-count'];
  const value = typeof raw === 'number' ? raw : Number(raw ?? 0);
  return Number.isFinite(value) && value > 0 ? value : 0;
}

function parseJson(content: Buffer): unknown {
  try {
    return JSON.parse(content.toString('utf8'));
  } catch {
    return undefined;
  }
}

/**
 * Consumes domain events with:
 * - durable queue bound to the `adorzia.events` topic exchange,
 * - bounded retries through a TTL retry queue,
 * - dead-letter routing to `adorzia.events.dlx`,
 * - idempotency by event id.
 */
export async function startEventConsumer(
  options: EventConsumerOptions,
): Promise<EventConsumerHandle> {
  const connection = await getRabbitMqConnection();
  const channel: Channel = await connection.createChannel();

  const maxRetries = options.maxRetries ?? 3;
  const retryDelayMs = options.retryDelayMs ?? 5000;
  const idempotency =
    options.idempotencyStore ?? createMemoryIdempotencyStore();
  const deadLetterQueue = deadLetterQueueFor(options.queueName);
  const retryQueue = `${options.queueName}.retry`;

  await channel.assertExchange(EVENT_EXCHANGE, 'topic', { durable: true });
  await channel.assertExchange(EVENT_DEAD_LETTER_EXCHANGE, 'topic', {
    durable: true,
  });

  await channel.assertQueue(deadLetterQueue, { durable: true });
  await channel.bindQueue(
    deadLetterQueue,
    EVENT_DEAD_LETTER_EXCHANGE,
    deadLetterQueue,
  );

  await channel.assertQueue(retryQueue, {
    durable: true,
    arguments: {
      'x-message-ttl': retryDelayMs,
      'x-dead-letter-exchange': '',
      'x-dead-letter-routing-key': options.queueName,
    },
  });

  await channel.assertQueue(options.queueName, {
    durable: true,
    arguments: {
      'x-dead-letter-exchange': EVENT_DEAD_LETTER_EXCHANGE,
      'x-dead-letter-routing-key': deadLetterQueue,
    },
  });

  for (const pattern of options.bindingPatterns) {
    await channel.bindQueue(options.queueName, EVENT_EXCHANGE, pattern);
  }
  await channel.prefetch(options.prefetch ?? 10);

  const sampleDeadLetterDepth = (): void => {
    void channel
      .checkQueue(deadLetterQueue)
      .then((info) => setDeadLetterDepth(options.queueName, info.messageCount))
      .catch(() => undefined);
  };
  sampleDeadLetterDepth();
  const dlqDepthTimer = setInterval(sampleDeadLetterDepth, 15_000);
  dlqDepthTimer.unref();

  const scheduleRetry = (message: ConsumeMessage, attempt: number): void => {
    channel.publish('', retryQueue, message.content, {
      contentType: message.properties.contentType ?? 'application/json',
      deliveryMode: 2,
      messageId: message.properties.messageId,
      correlationId: message.properties.correlationId,
      type: message.properties.type,
      appId: message.properties.appId,
      headers: {
        ...(message.properties.headers ?? {}),
        'x-retry-count': attempt,
      },
    });
  };

  const { consumerTag } = await channel.consume(
    options.queueName,
    (message) => {
      if (!message) return;
      void (async () => {
        const parsed = safeParseEventEnvelope(parseJson(message.content));
        if (!parsed.success) {
          logger.warn(
            { queue: options.queueName, issues: parsed.error.issues },
            'discarding malformed event',
          );
          channel.nack(message, false, false);
          recordDeadLetter(options.queueName);
          return;
        }

        const envelope = parsed.data;
        try {
          if (await idempotency.has(envelope.id)) {
            channel.ack(message);
            return;
          }
          await options.onEvent(envelope, message);
          await idempotency.remember(envelope.id);
          channel.ack(message);
        } catch (error) {
          const attempt = retryCountOf(message);
          const reason =
            error instanceof Error ? error.message : 'Unknown handler error';
          if (attempt < maxRetries) {
            scheduleRetry(message, attempt + 1);
            channel.ack(message);
            logger.warn(
              {
                queue: options.queueName,
                eventId: envelope.id,
                eventType: envelope.type,
                attempt: attempt + 1,
                err: reason,
              },
              'event handler failed; retry scheduled',
            );
          } else {
            channel.nack(message, false, false);
            recordDeadLetter(options.queueName);
            logger.error(
              {
                queue: options.queueName,
                eventId: envelope.id,
                eventType: envelope.type,
                attempt,
                err: reason,
              },
              'event moved to dead-letter queue',
            );
          }
        }
      })();
    },
    { noAck: false },
  );

  return {
    async close() {
      clearInterval(dlqDepthTimer);
      await channel.cancel(consumerTag).catch(() => undefined);
      await channel.close().catch(() => undefined);
    },
  };
}
