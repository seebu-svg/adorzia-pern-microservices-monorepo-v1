import { env } from '../../config/env.js';
import { logger } from '../logger.js';
import { getRedisClient } from './redis.js';

const VERSION_KEY = 'discovery:public:version';
const KEY_PREFIX = 'discovery:public';

/**
 * Cache keys embed a global version. Any catalog sync or removal bumps the version,
 * which logically purges every cached public response without scanning Redis.
 */
export async function getPublicCacheVersion(): Promise<string> {
  try {
    const version = await getRedisClient().get(VERSION_KEY);
    return version ?? '0';
  } catch {
    return '0';
  }
}

export async function bumpPublicCacheVersion(): Promise<void> {
  try {
    await getRedisClient().incr(VERSION_KEY);
  } catch (error) {
    logger.debug(
      { err: error instanceof Error ? error.message : String(error) },
      'public cache version bump failed',
    );
  }
}

async function readCache<T>(key: string): Promise<T | null> {
  try {
    const raw = await getRedisClient().get(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

async function writeCache(key: string, value: unknown): Promise<void> {
  if (env.PUBLIC_CACHE_TTL_SECONDS <= 0) return;
  try {
    await getRedisClient().set(key, JSON.stringify(value), 'EX', env.PUBLIC_CACHE_TTL_SECONDS);
  } catch {
    // Cache is best-effort; public reads still succeed from the projection.
  }
}

/** Short-TTL cache for hot public responses, falling back to the loader on any Redis failure. */
export async function cachedPublic<T>(cacheKey: string, loader: () => Promise<T>): Promise<T> {
  if (env.PUBLIC_CACHE_TTL_SECONDS <= 0) return loader();
  const version = await getPublicCacheVersion();
  const key = `${KEY_PREFIX}:v${version}:${cacheKey}`;
  const hit = await readCache<T>(key);
  if (hit !== null) return hit;
  const value = await loader();
  await writeCache(key, value);
  return value;
}
