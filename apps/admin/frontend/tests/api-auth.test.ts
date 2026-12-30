import { afterEach, describe, expect, it, vi } from 'vitest';

const { getAccessTokenMock } = vi.hoisted(() => ({
  getAccessTokenMock: vi.fn(async () => 'bearer-token-123'),
}));

vi.mock('../src/services/auth', () => ({
  getAccessToken: getAccessTokenMock,
}));

function envelope(data: unknown): Response {
  return new Response(
    JSON.stringify({
      data,
      meta: { requestId: 'req-test', timestamp: new Date().toISOString() },
    }),
    { status: 200, headers: { 'content-type': 'application/json' } },
  );
}

describe('API clients authenticate with the OIDC token provider', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    getAccessTokenMock.mockClear();
  });

  it('attaches the bearer token to direct and gateway requests', async () => {
    const fetchMock = vi.fn<typeof fetch>(async () =>
      envelope({ id: 'user-1' }),
    );
    vi.stubGlobal('fetch', fetchMock);

    const { apiClient, gatewayClient } = await import('../src/services/api');

    await expect(apiClient.get('/auth/me')).resolves.toEqual({ id: 'user-1' });
    await expect(gatewayClient.get('/auth/me')).resolves.toEqual({
      id: 'user-1',
    });

    expect(getAccessTokenMock).toHaveBeenCalledTimes(2);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    for (const call of fetchMock.mock.calls) {
      const init = call[1];
      const headers = (init?.headers ?? {}) as Record<string, string>;
      expect(headers.Authorization).toBe('Bearer bearer-token-123');
    }
  });
});
