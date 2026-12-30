import type { PrismaClient } from '#prisma-client';
import { DOMAIN_EVENT_TYPES, type EventEnvelope } from '@adorzia/event-contracts';
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('../src/events/consumer.js', () => ({ startEventConsumer: vi.fn() }));

import { handleAdminDomainEvent } from '../src/events/adminConsumer.js';

function envelope(type: string, payload: Record<string, unknown>): EventEnvelope {
  return {
    id: 'evt-admin-1',
    type,
    version: 1,
    source: 'discovery',
    timestamp: new Date().toISOString(),
    correlationId: 'corr-1',
    payload,
  };
}

describe('admin consumer: attribution reports from discovery', () => {
  const auditCreate = vi.fn(async () => ({}));
  let prisma: PrismaClient;

  beforeEach(() => {
    auditCreate.mockClear();
    prisma = { auditLog: { create: auditCreate } } as unknown as PrismaClient;
  });

  it('records an audit log entry for discovery.attribution.reported', async () => {
    await handleAdminDomainEvent(
      prisma,
      envelope(DOMAIN_EVENT_TYPES.attributionReported, {
        reportId: 'report-1',
        targetType: 'passport',
        targetId: 'DDP-2026-A1B2C3',
        reason: 'Attribution appears to omit a collaborator.',
        reporterSubject: 'user-subject-1',
      }),
    );

    expect(auditCreate).toHaveBeenCalledWith({
      data: {
        actorSubject: 'user-subject-1',
        action: 'attribution.report.received',
        entityType: 'passport',
        entityId: 'DDP-2026-A1B2C3',
        metadata: {
          reportId: 'report-1',
          reason: 'Attribution appears to omit a collaborator.',
        },
      },
    });
  });

  it('ignores unrelated event types', async () => {
    await handleAdminDomainEvent(prisma, envelope('brands.credit.confirmed', { creditId: 'c1' }));
    expect(auditCreate).not.toHaveBeenCalled();
  });
});
