import type { Prisma, PrismaClient } from '#prisma-client';

import type { PageRequest } from '../../shared/http.js';

export async function listAuditLog(
  prisma: PrismaClient,
  page: PageRequest,
  filters: { entityType?: string; entityId?: string },
) {
  const where: Prisma.AuditLogWhereInput = {
    ...(filters.entityType ? { entityType: filters.entityType } : {}),
    ...(filters.entityId ? { entityId: filters.entityId } : {}),
  };
  const [items, total] = await Promise.all([
    prisma.auditLog.findMany({
      where,
      orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
      skip: page.skip,
      take: page.take,
    }),
    prisma.auditLog.count({ where }),
  ]);
  return { items, total };
}
