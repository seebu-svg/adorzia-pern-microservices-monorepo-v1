import {
  EVENT_EXCHANGE,
  createEventEnvelope,
  routingKeyFor,
  type CreateEventEnvelopeInput,
  type EventEnvelope,
} from '@adorzia/event-contracts';
import type { ConfirmChannel } from 'amqplib';

import { getRabbitMqConnection } from '../infrastructure/messaging/rabbitmq.js';

let channelPromise: Promise<ConfirmChannel> | null = null;

async function getPublisherChannel(): Promise<ConfirmChannel> {
  if (!channelPromise) {
    channelPromise = (async () => {
      const connection = await getRabbitMqConnection();
      const channel = await connection.createConfirmChannel();
      await channel.assertExchange(EVENT_EXCHANGE, 'topic', { durable: true });
      channel.on('close', () => {
        channelPromise = null;
      });
      channel.on('error', () => {
        channelPromise = null;
      });
      return channel;
    })().catch((error: unknown) => {
      channelPromise = null;
      throw error;
    });
  }
  return channelPromise;
}

/**
 * Publishes validated event envelopes to the `adorzia.events` topic exchange
 * using publisher confirms. For reliable business-event publication, persist
 * an outbox row in the same local transaction and publish from a relay worker.
 */
export class EventPublisher {
  async publish<TPayload extends Record<string, unknown>>(
    input: CreateEventEnvelopeInput<TPayload>,
  ): Promise<EventEnvelope<TPayload>> {
    const envelope = createEventEnvelope(input);
    const channel = await getPublisherChannel();

    channel.publish(
      EVENT_EXCHANGE,
      routingKeyFor(envelope),
      Buffer.from(JSON.stringify(envelope)),
      {
        contentType: 'application/json',
        deliveryMode: 2,
        messageId: envelope.id,
        correlationId: envelope.correlationId,
        timestamp: Math.floor(Date.parse(envelope.timestamp) / 1000),
        type: envelope.type,
        appId: envelope.source,
        headers: {
          'x-event-version': envelope.version,
          'x-event-source': envelope.source,
        },
      },
    );
    await channel.waitForConfirms();

    return envelope;
  }
}

export function createEventPublisher(): EventPublisher {
  return new EventPublisher();
}

export function resetPublisherChannel(): void {
  channelPromise = null;
}
