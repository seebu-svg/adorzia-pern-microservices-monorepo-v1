import { createCodeChallenge } from '@adorzia/api-client';
import { describe, expect, it, vi } from 'vitest';

import {
  buildKeycloakIssuer,
  completeLoginCallback,
  createFrontendAuthClient,
  isLoginCallbackUrl,
  resolveRedirectUri,
} from '../src/services/auth';

function createMemoryStorage() {
  const values = new Map<string, string>();
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => {
      values.set(key, value);
    },
    removeItem: (key: string) => {
      values.delete(key);
    },
  };
}

describe('frontend OIDC auth wiring', () => {
  it('builds the Keycloak realm issuer without duplicate slashes', () => {
    expect(
      buildKeycloakIssuer('http://auth.adorzia.localhost/', 'adorzia'),
    ).toBe('http://auth.adorzia.localhost/realms/adorzia');
  });

  it('uses the browser origin root as redirect URI and falls back on the server', () => {
    expect(resolveRedirectUri()).toBe('/');

    const original = Object.getOwnPropertyDescriptor(globalThis, 'window');
    Object.defineProperty(globalThis, 'window', {
      configurable: true,
      value: { location: { origin: 'http://localhost:3000' } },
    });
    try {
      expect(resolveRedirectUri()).toBe('http://localhost:3000/');
    } finally {
      if (original) {
        Object.defineProperty(globalThis, 'window', original);
      } else {
        Reflect.deleteProperty(globalThis, 'window');
      }
    }
  });

  it('runs Authorization Code + PKCE and exposes the cached access token', async () => {
    const storage = createMemoryStorage();
    const navigate = vi.fn<(url: string) => void>();
    let tokenRequest: URLSearchParams | undefined;
    const fetchImpl = vi.fn<typeof fetch>(async (_input, init) => {
      tokenRequest = new URLSearchParams(String(init?.body ?? ''));
      return new Response(
        JSON.stringify({
          access_token: 'access-token-1',
          refresh_token: 'refresh-token-1',
          id_token: 'id-token-1',
          token_type: 'Bearer',
          expires_in: 300,
        }),
        { status: 200, headers: { 'content-type': 'application/json' } },
      );
    });
    const now = 1_700_000_000_000;
    const client = createFrontendAuthClient({
      issuer: 'http://auth.example/realms/adorzia/',
      clientId: 'discovery-frontend',
      redirectUri: 'http://localhost:3000/',
      storage,
      navigate,
      fetchImpl,
      now: () => now,
    });

    await client.login();
    expect(navigate).toHaveBeenCalledOnce();

    const authorizeUrl = new URL(navigate.mock.calls[0]?.[0] ?? '');
    expect(`${authorizeUrl.origin}${authorizeUrl.pathname}`).toBe(
      'http://auth.example/realms/adorzia/protocol/openid-connect/auth',
    );
    expect(authorizeUrl.searchParams.get('response_type')).toBe('code');
    expect(authorizeUrl.searchParams.get('client_id')).toBe(
      'discovery-frontend',
    );
    expect(authorizeUrl.searchParams.get('redirect_uri')).toBe(
      'http://localhost:3000/',
    );
    expect(authorizeUrl.searchParams.get('scope')).toBe('openid profile email');
    expect(authorizeUrl.searchParams.get('code_challenge_method')).toBe('S256');

    const state = authorizeUrl.searchParams.get('state') ?? '';
    const challenge = authorizeUrl.searchParams.get('code_challenge') ?? '';
    const tokens = await completeLoginCallback(
      `http://localhost:3000/?code=auth-code-123&state=${state}`,
      client,
    );

    expect(tokens).toMatchObject({
      accessToken: 'access-token-1',
      refreshToken: 'refresh-token-1',
      idToken: 'id-token-1',
    });
    expect(tokenRequest?.get('grant_type')).toBe('authorization_code');
    expect(tokenRequest?.get('code')).toBe('auth-code-123');
    expect(tokenRequest?.get('redirect_uri')).toBe('http://localhost:3000/');
    expect(
      await createCodeChallenge(tokenRequest?.get('code_verifier') ?? ''),
    ).toBe(challenge);
    await expect(client.getAccessToken()).resolves.toBe('access-token-1');
    expect(client.isAuthenticated()).toBe(true);
  });

  it('ignores URLs that are not OIDC callbacks', async () => {
    const fetchImpl = vi.fn<typeof fetch>();
    const client = createFrontendAuthClient({
      storage: createMemoryStorage(),
      fetchImpl,
      navigate: vi.fn(),
    });

    expect(isLoginCallbackUrl('http://localhost:3000/designers')).toBe(false);
    expect(isLoginCallbackUrl('not a url')).toBe(false);
    expect(
      isLoginCallbackUrl('http://localhost:3000/?code=abc&state=xyz'),
    ).toBe(true);
    await expect(
      completeLoginCallback('http://localhost:3000/designers', client),
    ).resolves.toBeNull();
    expect(fetchImpl).not.toHaveBeenCalled();
  });
});
