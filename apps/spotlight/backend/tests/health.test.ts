import { createServer, type Server } from 'node:http';

import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import { app } from '../src/app.js';
import { SERVICE } from '../src/config/service.js';

interface SuccessEnvelope<TData> {
  data: TData;
  meta: { requestId: string; timestamp: string };
}

interface ErrorEnvelope {
  error: { code: string; message: string; details?: { reason?: string } };
  meta: { requestId: string; timestamp: string };
}

describe(`${SERVICE.name} API foundation`, () => {
  let server: Server;
  let baseUrl: string;

  beforeAll(async () => {
    server = createServer(app);
    await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
    const address = server.address();
    if (!address || typeof address === 'string') throw new Error('Expected TCP server address');
    baseUrl = `http://127.0.0.1:${address.port}`;
  });

  afterAll(async () => {
    await new Promise<void>((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  });

  it('returns a liveness envelope with correlation metadata', async () => {
    const response = await fetch(`${baseUrl}/health`);
    expect(response.status).toBe(200);
    const body = (await response.json()) as SuccessEnvelope<{
      status: string;
      service: string;
      uptimeSeconds: number;
    }>;
    expect(body.data.status).toBe('ok');
    expect(body.data.service).toBe(SERVICE.name);
    expect(typeof body.data.uptimeSeconds).toBe('number');
    expect(typeof body.meta.requestId).toBe('string');
    expect(typeof body.meta.timestamp).toBe('string');
    expect(response.headers.get('x-request-id')).toBe(body.meta.requestId);
  });

  it('propagates a valid incoming X-Request-ID', async () => {
    const response = await fetch(`${baseUrl}/health`, {
      headers: { 'X-Request-ID': 'test-request-123' },
    });
    const body = (await response.json()) as SuccessEnvelope<unknown>;
    expect(body.meta.requestId).toBe('test-request-123');
  });

  it('exposes service info under /api/v1/info', async () => {
    const response = await fetch(`${baseUrl}/api/v1/info`);
    expect(response.status).toBe(200);
    const body = (await response.json()) as SuccessEnvelope<{
      service: string;
      apiVersion: string;
      environment: string;
    }>;
    expect(body.data.service).toBe(SERVICE.name);
    expect(body.data.apiVersion).toBe('v1');
    expect(typeof body.data.environment).toBe('string');
  });

  it('rejects the auth probe without a bearer token', async () => {
    const response = await fetch(`${baseUrl}/api/v1/auth/me`);
    expect(response.status).toBe(401);
    const body = (await response.json()) as ErrorEnvelope;
    expect(body.error.code).toBe('UNAUTHENTICATED');
    expect(body.error.details?.reason).toBe('TOKEN_MISSING');
  });

  it('rejects the auth probe with an invalid bearer token', async () => {
    const response = await fetch(`${baseUrl}/api/v1/auth/me`, {
      headers: { Authorization: 'Bearer not-a-real-token' },
    });
    expect(response.status).toBe(401);
    const body = (await response.json()) as ErrorEnvelope;
    expect(body.error.code).toBe('UNAUTHENTICATED');
  });

  it('returns a standardized envelope for unknown routes', async () => {
    const response = await fetch(`${baseUrl}/api/v1/does-not-exist`);
    expect(response.status).toBe(404);
    const body = (await response.json()) as ErrorEnvelope;
    expect(body.error.code).toBe('NOT_FOUND');
    expect(typeof body.meta.requestId).toBe('string');
  });

  it('rejects malformed JSON bodies with INVALID_JSON', async () => {
    const response = await fetch(`${baseUrl}/api/v1/info`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{"broken":',
    });
    expect(response.status).toBe(400);
    const body = (await response.json()) as ErrorEnvelope;
    expect(body.error.code).toBe('INVALID_JSON');
  });

  it('serves the OpenAPI document', async () => {
    const response = await fetch(`${baseUrl}/docs/openapi.json`);
    expect(response.status).toBe(200);
    const body = (await response.json()) as { openapi: string; info: { title: string } };
    expect(body.openapi).toBe('3.1.0');
    expect(body.info.title).toBe(SERVICE.title);
  });

  it('serves Prometheus metrics', async () => {
    const response = await fetch(`${baseUrl}/metrics`);
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toContain('text/plain');
    const body = await response.text();
    expect(body).toContain('http_requests_total');
  });

  it('reports dependency checks on /ready', async () => {
    const response = await fetch(`${baseUrl}/ready`);
    expect([200, 503]).toContain(response.status);
    const body = (await response.json()) as SuccessEnvelope<{
      status: string;
      checks: Record<string, { ok: boolean }>;
    }>;
    expect(['ready', 'not_ready']).toContain(body.data.status);
    expect(Object.keys(body.data.checks).sort()).toEqual([
      'database',
      'rabbitmq',
      'redis',
      'storage',
    ]);
  }, 15_000);
});
