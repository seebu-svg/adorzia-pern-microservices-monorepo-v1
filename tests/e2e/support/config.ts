/**
 * Shared configuration for the cross-service e2e flows.
 * Every endpoint can be overridden with environment variables so the same suite
 * runs against host processes (`pnpm dev`) or containerized deployments.
 */
export interface E2EConfig {
  studioApiBase: string;
  discoveryApiBase: string;
  adminApiBase: string;
  keycloakBase: string;
  keycloakRealm: string;
}

function trimTrailingSlash(value: string): string {
  return value.replace(/\/+$/, '');
}

export function resolveE2EConfig(): E2EConfig {
  return {
    studioApiBase: trimTrailingSlash(
      process.env.E2E_STUDIO_API_BASE ?? 'http://localhost:4001/api/v1',
    ),
    discoveryApiBase: trimTrailingSlash(
      process.env.E2E_DISCOVERY_API_BASE ?? 'http://localhost:4000/api/v1',
    ),
    adminApiBase: trimTrailingSlash(
      process.env.E2E_ADMIN_API_BASE ?? 'http://localhost:4003/api/v1',
    ),
    keycloakBase: trimTrailingSlash(process.env.E2E_KEYCLOAK_BASE ?? 'http://localhost:8080'),
    keycloakRealm: process.env.E2E_KEYCLOAK_REALM ?? 'adorzia',
  };
}

/** Local development password shared by the seeded Keycloak dev users. */
export const DEV_USER_PASSWORD =
  process.env.E2E_DEV_USER_PASSWORD ?? 'local_dev_only_change_me';

export interface DevUserCredentials {
  username: string;
  clientId: string;
}

export const DESIGNER_CREDENTIALS: DevUserCredentials = {
  username: process.env.E2E_DESIGNER_USERNAME ?? 'dev-designer',
  clientId: process.env.E2E_DESIGNER_CLIENT_ID ?? 'studio-frontend',
};

export const ADMIN_CREDENTIALS: DevUserCredentials = {
  username: process.env.E2E_ADMIN_USERNAME ?? 'dev-admin',
  clientId: process.env.E2E_ADMIN_CLIENT_ID ?? 'admin-frontend',
};

/**
 * Obtains a bearer token via the Keycloak resource-owner password grant.
 * The public frontend clients carry the service audience mappers, so the
 * resulting access tokens are accepted by the backend auth middleware.
 */
export async function fetchDevUserToken(
  config: E2EConfig,
  credentials: DevUserCredentials,
): Promise<string> {
  const tokenUrl = `${config.keycloakBase}/realms/${config.keycloakRealm}/protocol/openid-connect/token`;
  const body = new URLSearchParams({
    grant_type: 'password',
    client_id: credentials.clientId,
    username: credentials.username,
    password: DEV_USER_PASSWORD,
    scope: 'openid profile email',
  });
  let response: Response;
  try {
    response = await fetch(tokenUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    });
  } catch (error) {
    throw new Error(
      `Keycloak is not reachable at ${config.keycloakBase}. Start the local stack before running pnpm test:e2e. (${error instanceof Error ? error.message : String(error)})`,
    );
  }
  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    throw new Error(`Keycloak token request failed with HTTP ${response.status}: ${detail}`);
  }
  const payload = (await response.json()) as { access_token?: string };
  if (!payload.access_token) {
    throw new Error('Keycloak token response did not include an access_token');
  }
  return payload.access_token;
}

/** Fails early with an actionable message when a backend dependency is not running. */
export async function assertServiceHealthy(serviceBase: string, serviceName: string): Promise<void> {
  const healthUrl = `${serviceBase}/health`;
  try {
    const response = await fetch(healthUrl);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
  } catch (error) {
    throw new Error(
      `${serviceName} backend is not reachable at ${healthUrl}. Start the stack first (pnpm infra:up && pnpm db:migrate && pnpm db:seed && pnpm dev). (${error instanceof Error ? error.message : String(error)})`,
    );
  }
}

export function bearerHeaders(
  token: string,
  extra: Record<string, string> = {},
): Record<string, string> {
  return { Authorization: `Bearer ${token}`, ...extra };
}

/** Polls a probe until it returns a truthy value or the timeout elapses. */
export async function waitFor<T>(
  label: string,
  probe: () => Promise<T | null | undefined | false>,
  options: { timeoutMs?: number; intervalMs?: number } = {},
): Promise<T> {
  const timeoutMs = options.timeoutMs ?? Number(process.env.E2E_WAIT_TIMEOUT_MS ?? 60_000);
  const intervalMs = options.intervalMs ?? 1_000;
  const deadline = Date.now() + timeoutMs;
  let lastError: unknown;
  while (Date.now() < deadline) {
    try {
      const value = await probe();
      if (value) return value;
      lastError = undefined;
    } catch (error) {
      lastError = error;
    }
    await new Promise((resolve) => setTimeout(resolve, intervalMs));
  }
  const reason = lastError instanceof Error ? `: ${lastError.message}` : '';
  throw new Error(`Timed out after ${timeoutMs}ms waiting for ${label}${reason}`);
}
