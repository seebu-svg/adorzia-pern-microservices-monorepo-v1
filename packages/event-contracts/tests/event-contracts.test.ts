import { describe, expect, it } from 'vitest';

import {
  EVENT_ENVELOPE_VERSION,
  bindingPatternForService,
  computeAttestationPayloadHash,
  createEventEnvelope,
  deadLetterQueueFor,
  parseEventEnvelope,
  queueNameFor,
  routingKeyFor,
  safeParseEventEnvelope,
} from '../src/index.js';

describe('event contracts', () => {
  it('creates a complete envelope with defaults', () => {
    const envelope = createEventEnvelope({
      type: 'discovery.designer.registered',
      source: 'discovery',
      payload: { designerId: 'd-1' },
    });

    expect(envelope.id).toMatch(/^[0-9a-f-]{36}$/);
    expect(envelope.version).toBe(EVENT_ENVELOPE_VERSION);
    expect(envelope.correlationId).toBeTruthy();
    expect(envelope.timestamp).toMatch(/^\d{4}-\d{2}-\d{2}T/);
    expect(parseEventEnvelope(envelope)).toEqual(envelope);
  });

  it('rejects malformed envelopes', () => {
    const base = createEventEnvelope({
      type: 'discovery.designer.registered',
      source: 'discovery',
      payload: {},
    });

    expect(safeParseEventEnvelope({ ...base, type: 'Invalid Type' }).success).toBe(false);
    expect(safeParseEventEnvelope({ ...base, source: 'unknown' }).success).toBe(false);
    expect(safeParseEventEnvelope({ ...base, id: 'not-a-uuid' }).success).toBe(false);
    expect(safeParseEventEnvelope({ ...base, version: 0 }).success).toBe(false);
  });

  it('derives routing keys, bindings and queue names', () => {
    expect(routingKeyFor({ type: 'studio.brand.created' })).toBe('studio.brand.created');
    expect(bindingPatternForService('studio')).toBe('studio.#');
    expect(queueNameFor('brands', 'studio-events')).toBe('brands.studio-events');
    expect(deadLetterQueueFor('brands.studio-events')).toBe('brands.studio-events.dlq');
  });

  it('hashes attestation snapshots identically before and after JSON transport', () => {
    const issuedAt = new Date('2026-01-02T03:04:05.678Z');
    const snapshot = {
      issuedAt,
      checks: [{ verifiedAt: issuedAt }],
    };
    const transported = JSON.parse(JSON.stringify(snapshot)) as Record<string, unknown>;
    const base = {
      passportCode: 'DDP-2026-ABC123',
      passportScope: 'design' as const,
      payloadVersion: 1,
    };

    expect(computeAttestationPayloadHash({ ...base, snapshot })).toBe(
      computeAttestationPayloadHash({ ...base, snapshot: transported }),
    );
  });
});
