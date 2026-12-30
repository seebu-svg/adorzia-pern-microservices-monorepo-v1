import {
  createClientCredentialsTokenProvider,
  type ServiceTokenProvider,
} from '@adorzia/auth';

import { env } from '../config/env.js';

let provider: ServiceTokenProvider | undefined;

/** Token provider that authenticates this service against other services' internal APIs. */
export function getServiceTokenProvider(): ServiceTokenProvider {
  if (!provider) {
    provider = createClientCredentialsTokenProvider({
      issuer: env.KEYCLOAK_ISSUER,
      clientId: env.SERVICE_CLIENT_ID,
      clientSecret: env.SERVICE_CLIENT_SECRET,
      ...(env.KEYCLOAK_TOKEN_ENDPOINT ? { tokenEndpoint: env.KEYCLOAK_TOKEN_ENDPOINT } : {}),
      refreshSkewSeconds: env.SERVICE_TOKEN_REFRESH_SKEW_SECONDS,
    });
  }
  return provider;
}

export function resetServiceTokenProvider(): void {
  provider?.invalidate();
  provider = undefined;
}

export class ServiceRequestError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.name = 'ServiceRequestError';
    this.status = status;
    this.code = code;
  }
}

interface SuccessEnvelope<TData> {
  data: TData;
}

const INTERNAL_BASE_URL = () => env.STUDIO_INTERNAL_URL.replace(/\/+$/, '');

/**
 * Calls the Studio internal API (`/internal/v1/*`) with a client-credentials bearer token.
 * Unwraps the standard `{ data, meta }` envelope and throws `ServiceRequestError` on failure.
 */
export async function fetchStudioInternal<TData>(
  path: string,
  init: { method?: string; body?: unknown; signal?: AbortSignal } = {},
): Promise<TData> {
  const token = await getServiceTokenProvider().getToken();
  const headers: Record<string, string> = {
    Accept: 'application/json',
    Authorization: `Bearer ${token}`,
  };
  if (init.body !== undefined) headers['Content-Type'] = 'application/json';

  const response = await fetch(`${INTERNAL_BASE_URL()}${path}`, {
    method: init.method ?? 'GET',
    headers,
    ...(init.body !== undefined ? { body: JSON.stringify(init.body) } : {}),
    ...(init.signal ? { signal: init.signal } : {}),
  });

  const payload = (await response.json().catch(() => ({}))) as Partial<SuccessEnvelope<TData>> & {
    error?: { code?: string; message?: string };
  };
  if (!response.ok) {
    throw new ServiceRequestError(
      response.status,
      payload.error?.code ?? 'SERVICE_REQUEST_FAILED',
      payload.error?.message ?? `Studio internal request failed with status ${response.status}`,
    );
  }
  return payload.data as TData;
}
