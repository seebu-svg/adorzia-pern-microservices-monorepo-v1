import { DOMAIN_EVENT_TYPES } from '@adorzia/event-contracts';
import type { AuthenticatedUser } from '@adorzia/types';
import type { PrismaClient } from '#prisma-client';

import { enqueueOutbox } from '../../../events/outbox.js';
import { HttpError } from '../../../utils/http.js';
import type { PageRequest } from '../../shared/http.js';
import { requirePublicDesigner } from '../../shared/studioCatalog.js';
import type { SelectDesignerOfMonthInput } from '../presentation/placement.validators.js';

const KIND_DESIGNER_OF_MONTH = 'designer_of_month';

/** Selects the Designer of the Month and emits `spotlight.designer-of-month.selected`. */
export async function selectDesignerOfMonth(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  input: SelectDesignerOfMonthInput,
) {
  await requirePublicDesigner(input.profileId);

  const existing = await prisma.spotlightPlacement.findUnique({
    where: {
      kind_month_year: {
        kind: KIND_DESIGNER_OF_MONTH,
        month: input.month,
        year: input.year,
      },
    },
  });
  if (existing) {
    if (existing.profileId === input.profileId && existing.status === 'selected') {
      return existing;
    }
    throw new HttpError(
      409,
      'DESIGNER_OF_MONTH_ALREADY_SELECTED',
      'A Designer of the Month is already selected for that month',
      { entryId: existing.id },
    );
  }

  return prisma.$transaction(async (tx) => {
    const placement = await tx.spotlightPlacement.create({
      data: {
        kind: KIND_DESIGNER_OF_MONTH,
        profileId: input.profileId,
        month: input.month,
        year: input.year,
        citation: input.citation,
        status: 'selected',
        selectedBySubject: user.subject,
      },
    });
    await enqueueOutbox(tx, {
      aggregateType: 'spotlight_placement',
      aggregateId: placement.id,
      eventType: DOMAIN_EVENT_TYPES.designerOfMonthSelected,
      payload: {
        entryId: placement.id,
        profileId: placement.profileId,
        month: placement.month,
        year: placement.year,
        citation: placement.citation,
      },
    });
    return placement;
  });
}

export async function listDesignerOfMonth(prisma: PrismaClient, page: PageRequest) {
  const where = { kind: KIND_DESIGNER_OF_MONTH };
  const [items, total] = await Promise.all([
    prisma.spotlightPlacement.findMany({
      where,
      orderBy: [{ year: 'desc' }, { month: 'desc' }],
      skip: page.skip,
      take: page.take,
    }),
    prisma.spotlightPlacement.count({ where }),
  ]);
  return { items, total };
}
