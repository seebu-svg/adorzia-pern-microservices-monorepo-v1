/** OAuth 2.0 client-credentials token provider for service-to-service calls. */

export interface ClientCredentialsProviderOptions {
  /** Keycloak issuer URL; the token endpoint is derived from it when not supplied. */
  issuer: string;
  clientId: string;
  clientSecret: string;
  tokenEndpoint?: string;
  /** Injectable fetch implementation for tests. */
  fetchImpl?: typeof fetch;
  /** Refresh tokens this many seconds before they expire. Defaults to 30. */
  refreshSkewSeconds?: number;
}

export interface ServiceTokenProvider {
  getToken(): Promise<string>;
  invalidate(): void;
}

interface TokenResponse {
  access_token?: unknown;
  expires_in?: unknown;
}

export function resolveTokenEndpoint(issuer: string, explicit?: string): string {
  if (explicit) return explicit;
  return `${issuer.replace(/\/+$/, '')}/protocol/openid-connect/token`;
}

export function createClientCredentialsTokenProvider(
  options: ClientCredentialsProviderOptions,
): ServiceTokenProvider {
  const fetchImpl = options.fetchImpl ?? fetch;
  const tokenEndpoint = resolveTokenEndpoint(options.issuer, options.tokenEndpoint);
  const skewMs = (options.refreshSkewSeconds ?? 30) * 1000;
  let cachedToken: string | undefined;
  let expiresAt = 0;
  let inflight: Promise<string> | undefined;

  async function requestToken(): Promise<string> {
    const body = new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: options.clientId,
      client_secret: options.clientSecret,
    });
    const response = await fetchImpl(tokenEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' },
      body,
    });
    if (!response.ok) {
      throw new Error(`Service token request failed with status ${response.status}`);
    }
    const payload = (await response.json()) as TokenResponse;
    if (typeof payload.access_token !== 'string' || !payload.access_token) {
      throw new Error('Service token response did not include an access_token');
    }
    const expiresIn = typeof payload.expires_in === 'number' ? payload.expires_in : 60;
    cachedToken = payload.access_token;
    expiresAt = Date.now() + Math.max(0, expiresIn * 1000 - skewMs);
    return cachedToken;
  }

  return {
    async getToken(): Promise<string> {
      if (cachedToken && Date.now() < expiresAt) return cachedToken;
      if (!inflight) {
        inflight = requestToken().finally(() => {
          inflight = undefined;
        });
      }
      return inflight;
    },
    invalidate(): void {
      cachedToken = undefined;
      expiresAt = 0;
    },
  };
}
