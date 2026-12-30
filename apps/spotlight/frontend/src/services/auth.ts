import {
  createOidcAuthClient,
  type OidcAuthClient,
  type OidcClientOptions,
  type OidcTokens,
} from '@adorzia/api-client';

import { env } from '../utils/env';

const CALLBACK_QUERY_PARAMS = [
  'code',
  'state',
  'session_state',
  'iss',
  'error',
  'error_description',
  'error_uri',
] as const;

/** Builds the Keycloak realm issuer URL from the public frontend env. */
export function buildKeycloakIssuer(
  keycloakUrl: string,
  realm: string,
): string {
  return `${keycloakUrl.replace(/\/+$/, '')}/realms/${realm}`;
}

/** OIDC redirect URI registered on the public Keycloak client (app origin root). */
export function resolveRedirectUri(): string {
  if (typeof window === 'undefined') return '/';
  return new URL('/', window.location.origin).toString();
}

export function createFrontendAuthClient(
  overrides: Partial<OidcClientOptions> = {},
): OidcAuthClient {
  return createOidcAuthClient({
    issuer: buildKeycloakIssuer(env.VITE_KEYCLOAK_URL, env.VITE_KEYCLOAK_REALM),
    clientId: env.VITE_KEYCLOAK_CLIENT_ID,
    redirectUri: resolveRedirectUri(),
    scope: 'openid profile email',
    ...overrides,
  });
}

/** Singleton OIDC client configured from the VITE_KEYCLOAK_* variables. */
export const authClient = createFrontendAuthClient();

/** Token provider injected into @adorzia/api-client; refreshes near expiry. */
export function getAccessToken(): Promise<string | null> {
  return authClient.getAccessToken();
}

export function login(): Promise<void> {
  return authClient.login();
}

export function logout(): void {
  authClient.logout();
}

export function isAuthenticated(): boolean {
  return authClient.isAuthenticated();
}

/** True when the URL carries an Authorization Code callback (success or error). */
export function isLoginCallbackUrl(href: string | undefined): boolean {
  if (!href) return false;
  try {
    const url = new URL(href);
    return url.searchParams.has('code') || url.searchParams.has('error');
  } catch {
    return false;
  }
}

/**
 * Completes the Authorization Code + PKCE flow when the current URL is a
 * Keycloak callback. Returns null outside a callback URL. Callback query
 * parameters are stripped from the browser history after completion.
 */
export async function completeLoginCallback(
  callbackUrl?: string,
  client: OidcAuthClient = authClient,
): Promise<OidcTokens | null> {
  const current =
    callbackUrl ??
    (typeof window !== 'undefined' ? window.location.href : undefined);
  if (!current || !isLoginCallbackUrl(current)) return null;
  try {
    return await client.handleCallback(current);
  } finally {
    if (!callbackUrl) clearCallbackParams();
  }
}

/** Removes OIDC callback parameters while preserving pathname, query and hash. */
export function clearCallbackParams(): void {
  if (typeof window === 'undefined') return;
  const url = new URL(window.location.href);
  for (const param of CALLBACK_QUERY_PARAMS) url.searchParams.delete(param);
  const next = `${url.pathname}${url.search}${url.hash}`;
  window.history.replaceState(window.history.state, '', next);
}
