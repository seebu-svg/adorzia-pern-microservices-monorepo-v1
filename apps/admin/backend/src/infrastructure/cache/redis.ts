import { Redis } from 'ioredis';

import { env } from '../../config/env.js';
import { logger } from '../logger.js';

let redis: Redis | undefined;

/** Shared Redis client for caching, rate limiting and idempotency keys. */
export function getRedisClient(): Redis {
  if (!redis) {
    redis = new Redis(env.REDIS_URL, {
      lazyConnect: true,
      maxRetriesPerRequest: 2,
      enableOfflineQueue: false,
      connectTimeout: 1500,
      retryStrategy: (times) =>
        times > 3 ? null : Math.min(times * 200, 1000),
    });
    redis.on('error', (error: Error) =>
      logger.debug({ err: error.message }, 'redis error'),
    );
  }
  return redis;
}

async function withTimeout<TValue>(
  promise: Promise<TValue>,
  ms: number,
): Promise<TValue> {
  let timer: NodeJS.Timeout | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<never>((_resolve, reject) => {
        timer = setTimeout(
          () => reject(new Error(`Timed out after ${ms}ms`)),
          ms,
        );
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

/** Readiness probe using a short-lived connection that cannot hang the event loop. */
export async function checkRedis(): Promise<void> {
  const probe = new Redis(env.REDIS_URL, {
    lazyConnect: true,
    connectTimeout: 1500,
    maxRetriesPerRequest: 1,
    retryStrategy: () => null,
    enableOfflineQueue: false,
  });
  probe.on('error', () => undefined);
  try {
    await withTimeout(probe.connect(), 1500);
    const pong = await withTimeout(probe.ping(), 1500);
    if (pong !== 'PONG') throw new Error('Unexpected Redis PING response');
  } finally {
    probe.disconnect();
  }
}

export async function closeRedis(): Promise<void> {
  if (!redis) return;
  const client = redis;
  redis = undefined;
  await client.quit().catch(() => client.disconnect());
}
