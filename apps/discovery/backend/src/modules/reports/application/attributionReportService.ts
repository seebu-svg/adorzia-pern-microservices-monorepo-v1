import type { PrismaClient } from '#prisma-client';
import { DOMAIN_EVENT_TYPES } from '@adorzia/event-contracts';
import type { AuthenticatedUser } from '@adorzia/types';

import { enqueueOutbox } from '../../../events/outbox.js';
import type { CreateAttributionReportInput } from '../presentation/report.validators.js';

/**
 * Records a public attribution report and forwards it to Admin via the
 * `discovery.attribution.reported` domain event (same transaction as the outbox row).
 */
export async function createAttributionReport(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  input: CreateAttributionReportInput,
) {
  return prisma.$transaction(async (tx) => {
    const report = await tx.attributionReport.create({
      data: {
        targetType: input.targetType,
        targetId: input.targetId,
        reason: input.reason,
        details: input.details ?? null,
        reporterSubject: user.subject,
      },
    });
    await enqueueOutbox(tx, {
      aggregateType: 'attribution_report',
      aggregateId: report.id,
      eventType: DOMAIN_EVENT_TYPES.attributionReported,
      payload: {
        reportId: report.id,
        targetType: report.targetType,
        targetId: report.targetId,
        reason: report.reason,
        reporterSubject: report.reporterSubject,
      },
    });
    return report;
  });
}
