import {
  Queue,
  Worker,
  type JobsOptions,
  type Processor,
  type QueueOptions,
  type WorkerOptions,
} from 'bullmq';

import { env } from '../config/env.js';

export interface RedisConnectionConfig {
  host: string;
  port: number;
  username?: string;
  password?: string;
  db?: number;
  tls?: Record<string, unknown>;
}

/** Convert a Redis URL into the connection options BullMQ accepts. */
export function parseRedisConnection(redisUrl: string): RedisConnectionConfig {
  const url = new URL(redisUrl);
  const config: RedisConnectionConfig = {
    host: url.hostname,
    port: Number(url.port || 6379),
  };
  if (url.username) config.username = decodeURIComponent(url.username);
  if (url.password) config.password = decodeURIComponent(url.password);
  if (url.pathname.length > 1) config.db = Number(url.pathname.slice(1));
  if (url.protocol === 'rediss:') config.tls = {};
  return config;
}

const defaultJobOptions: JobsOptions = {
  attempts: 3,
  backoff: { type: 'exponential', delay: 1000 },
  removeOnComplete: 100,
  removeOnFail: 1000,
};

/** Create a BullMQ queue backed by the shared Redis connection configuration. */
export function createJobQueue<DataType = unknown, ResultType = unknown>(
  name: string,
  options: Partial<QueueOptions> = {},
): Queue<DataType, ResultType> {
  return new Queue<DataType, ResultType>(name, {
    connection: parseRedisConnection(env.REDIS_URL),
    defaultJobOptions,
    ...options,
  });
}

/** Create a BullMQ worker backed by the shared Redis connection configuration. */
export function createJobWorker<DataType = unknown, ResultType = unknown>(
  name: string,
  processor: Processor<DataType, ResultType>,
  options: Partial<WorkerOptions> = {},
): Worker<DataType, ResultType> {
  return new Worker<DataType, ResultType>(name, processor, {
    connection: parseRedisConnection(env.REDIS_URL),
    concurrency: 1,
    ...options,
  });
}
