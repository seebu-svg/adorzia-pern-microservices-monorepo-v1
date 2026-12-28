import { describe, expect, it, vi } from 'vitest';

import { ApiClientError, createApiClient } from '../src/index.js';

const meta = { requestId: 'req-123', timestamp: '2026-01-01T00:00:00.000Z' };

function jsonResponse(body: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'x-request-id': 'req-123', ...headers },
  });
}

describe('api-client', () => {
  it('unwraps the standard success envelope and sends auth + request id headers', async () => {
    const fetchImpl = vi.fn<typeof fetch>().mockResolvedValue(
      jsonResponse({ data: { status: 'ok' }, meta }),
    );

    const client = createApiClient({
      baseUrl: 'http://localhost:4000/',
      fetchImpl,
      getAccessToken: () => 'token-abc',
    });

    const result = await client.get<{ status: string }>('/health', { query: { verbose: 1 } });

    expect(result).toEqual({ status: 'ok' });
    expect(fetchImpl).toHaveBeenCalledOnce();
    const [url, init] = fetchImpl.mock.calls[0] as [string, RequestInit];
    expect(url).toBe('http://localhost:4000/health?verbose=1');
    expect(init.method).toBe('GET');
    const headers = init.headers as Record<string, string>;
    expect(headers.Authorization).toBe('Bearer token-abc');
    expect(headers['X-Request-ID']).toBeTruthy();
  });

  it('maps error envelopes to ApiClientError', async () => {
    const fetchImpl = vi.fn<typeof fetch>().mockResolvedValue(
      jsonResponse(
        { error: { code: 'UNAUTHENTICATED', message: 'Token required' }, meta },
        401,
      ),
    );
    const client = createApiClient({ baseUrl: 'http://localhost:4000', fetchImpl });

    await expect(client.get('/api/v1/auth/me')).rejects.toMatchObject({
      status: 401,
      code: 'UNAUTHENTICATED',
      message: 'Token required',
      requestId: 'req-123',
    });
  });

  it('falls back to a generic error for non-JSON failures', async () => {
    const fetchImpl = vi
      .fn<typeof fetch>()
      .mockResolvedValue(new Response('Bad gateway', { status: 502 }));
    const client = createApiClient({ baseUrl: 'http://localhost:4000', fetchImpl });

    await expect(client.get('/health')).rejects.toMatchObject({
      status: 502,
      code: 'HTTP_ERROR',
    });
  });

  it('maps aborts to a typed timeout error', async () => {
    const fetchImpl = vi.fn<typeof fetch>((_input, init) => {
      return new Promise((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => reject(new Error('aborted')));
      });
    });
    const client = createApiClient({
      baseUrl: 'http://localhost:4000',
      fetchImpl,
      timeoutMs: 10,
    });

    await expect(client.get('/slow')).rejects.toMatchObject({
      code: 'REQUEST_TIMEOUT',
      status: 0,
    });
    expect(ApiClientError).toBeDefined();
  });

  it('serializes JSON request bodies', async () => {
    const fetchImpl = vi.fn<typeof fetch>().mockResolvedValue(jsonResponse({ data: {}, meta }));
    const client = createApiClient({ baseUrl: 'http://localhost:4000', fetchImpl });

    await client.post('/events', { name: 'test' });

    const [, init] = fetchImpl.mock.calls[0] as [string, RequestInit];
    expect(init.method).toBe('POST');
    expect(init.body).toBe('{"name":"test"}');
    expect((init.headers as Record<string, string>)['Content-Type']).toBe('application/json');
  });

  it('resolves root-relative base URLs against the browser origin', async () => {
    vi.stubGlobal('location', { origin: 'https://studio.adorzia.com' });
    const fetchImpl = vi.fn<typeof fetch>().mockResolvedValue(jsonResponse({ data: {}, meta }));
    const client = createApiClient({ baseUrl: '/api/v1/studio', fetchImpl });

    await client.get('/health');

    expect(fetchImpl.mock.calls[0]?.[0]).toBe('https://studio.adorzia.com/api/v1/studio/health');
    vi.unstubAllGlobals();
  });
});
