import { ApiClientError } from '@adorzia/api-client';
import type { HealthPayload, ServiceInfoPayload } from '@adorzia/types';

import { apiClient } from '../../services/api';

export interface ServiceHealthSnapshot {
  status: 'online' | 'offline';
  checkedAt: string;
  health?: HealthPayload;
  info?: ServiceInfoPayload;
  error?: string;
}

/** Probe the backend liveness endpoint and (best effort) service metadata. */
export async function fetchServiceStatus(options?: {
  signal?: AbortSignal;
}): Promise<ServiceHealthSnapshot> {
  const checkedAt = new Date().toISOString();
  try {
    const [health, info] = await Promise.all([
      apiClient.get<HealthPayload>('/health', {
        signal: options?.signal,
        timeoutMs: 4000,
      }),
      apiClient
        .get<ServiceInfoPayload>('/info', {
          signal: options?.signal,
          timeoutMs: 4000,
        })
        .catch(() => undefined),
    ]);
    return { status: 'online', checkedAt, health, ...(info ? { info } : {}) };
  } catch (error) {
    let message = 'Backend service is unreachable';
    if (error instanceof ApiClientError) message = error.message;
    else if (error instanceof Error) message = error.message;
    return { status: 'offline', checkedAt, error: message };
  }
}
