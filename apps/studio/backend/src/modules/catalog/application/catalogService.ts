import type { PrismaClient } from '#prisma-client';

export function encodeCatalogCursor(seq: number): string {
  return Buffer.from(`seq:${seq}`, 'utf8').toString('base64url');
}

export function decodeCatalogCursor(cursor: string | undefined): number {
  if (!cursor) return 0;
  try {
    const decoded = Buffer.from(cursor, 'base64url').toString('utf8');
    const match = /^seq:(\d+)$/.exec(decoded);
    if (match?.[1]) return Number(match[1]);
  } catch {
    // fall through to invalid cursor error
  }
  throw new Error('INVALID_CURSOR');
}

export interface CatalogChangeDto {
  seq: number;
  entityType: string;
  entityId: string;
  state: string;
  sourceVersion: number;
  occurredAt: Date;
}

export async function listCatalogChanges(
  prisma: PrismaClient,
  input: { cursor?: string; limit?: number },
): Promise<{ changes: CatalogChangeDto[]; nextCursor: string | null }> {
  const cursorSeq = decodeCatalogCursor(input.cursor);
  const take = Math.min(200, Math.max(1, input.limit ?? 100));
  const rows = await prisma.catalogChange.findMany({
    where: { seq: { gt: cursorSeq } },
    orderBy: { seq: 'asc' },
    take,
  });
  const last = rows[rows.length - 1];
  return {
    changes: rows.map((row) => ({
      seq: row.seq,
      entityType: row.entityType,
      entityId: row.entityId,
      state: row.state,
      sourceVersion: row.sourceVersion,
      occurredAt: row.occurredAt,
    })),
    nextCursor: rows.length === take && last ? encodeCatalogCursor(last.seq) : null,
  };
}
