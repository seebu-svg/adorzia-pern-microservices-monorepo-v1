import * as amqplib from 'amqplib';
import type { ChannelModel } from 'amqplib';

import { env } from '../../config/env.js';
import { logger } from '../logger.js';

let connectionPromise: Promise<ChannelModel> | null = null;

/** Shared RabbitMQ connection; lazily established on first use. */
export function getRabbitMqConnection(): Promise<ChannelModel> {
  if (!connectionPromise) {
    connectionPromise = amqplib
      .connect(env.RABBITMQ_URL)
      .then((connection) => {
        connection.on('error', (error: Error) =>
          logger.warn({ err: error.message }, 'rabbitmq connection error'),
        );
        connection.on('close', () => {
          connectionPromise = null;
        });
        return connection;
      })
      .catch((error: unknown) => {
        connectionPromise = null;
        throw error;
      });
  }
  return connectionPromise;
}

/** Readiness probe with a short-lived connection. */
export async function checkRabbitMq(): Promise<void> {
  const connection = await amqplib.connect(env.RABBITMQ_URL, { timeout: 1500 });
  await connection.close();
}

export async function closeRabbitMq(): Promise<void> {
  if (!connectionPromise) return;
  const pending = connectionPromise;
  connectionPromise = null;
  const connection = await pending.catch(() => null);
  if (connection) await connection.close().catch(() => undefined);
}
