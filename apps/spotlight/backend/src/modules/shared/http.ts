import type { Prisma, PrismaClient } from '#prisma-client';
import type { Paginated } from '@adorzia/types';
import type { Request, Response } from 'express';

import { HttpError } from '../../utils/http.js';

/** Extracts the first value of a header that may be a string or string array. */
export function firstHeader(req: Request, name: string): string | undefined {
  const raw = req.headers[name];
  const value = Array.isArray(raw) ? raw[0] : raw;
  return value?.trim() || undefined;
}

/** Parses an `If-Match` header (or body `contentVersion`) into an optimistic concurrency version. */
export function parseExpectedVersion(req: Request, bodyVersion?: number): number | undefined {
  if (bodyVersion !== undefined) return bodyVersion;
  const header = firstHeader(req, 'if-match');
  if (!header) return undefined;
  const match = /^(?:W\/)?"?(\d+)"?$/.exec(header);
  if (!match?.[1]) {
    throw new HttpError(400, 'INVALID_IF_MATCH', 'If-Match must carry an integer content version');
  }
  return Number(match[1]);
}

export function assertVersion(expected: number | undefined, current: number): void {
  if (expected !== undefined && expected !== current) {
    throw new HttpError(409, 'VERSION_CONFLICT', 'Resource has been modified', {
      expected,
      current,
    });
  }
}

export interface PageRequest {
  page: number;
  pageSize: number;
  skip: number;
  take: number;
}

export function parsePageQuery(req: Request, defaultPageSize = 20): PageRequest {
  const pageRaw = Number(req.query.page ?? 1);
  const sizeRaw = Number(req.query.pageSize ?? defaultPageSize);
  const page = Number.isFinite(pageRaw) && pageRaw >= 1 ? Math.floor(pageRaw) : 1;
  const pageSize =
    Number.isFinite(sizeRaw) && sizeRaw >= 1 ? Math.min(100, Math.floor(sizeRaw)) : defaultPageSize;
  return { page, pageSize, skip: (page - 1) * pageSize, take: pageSize };
}

export function paginated<TItem>(items: TItem[], total: number, page: PageRequest): Paginated<TItem> {
  return {
    items,
    pagination: {
      page: page.page,
      pageSize: page.pageSize,
      total,
      totalPages: Math.max(1, Math.ceil(total / page.pageSize)),
    },
  };
}

/** Converts a Prisma Decimal/Date JSON value into a plain API-safe value. */
export function toJsonValue(value: unknown): Prisma.InputJsonValue | Prisma.NullableJsonNullValueInput {
  if (value === null || value === undefined) return { set: null } as unknown as Prisma.NullableJsonNullValueInput;
  return value as Prisma.InputJsonValue;
}

export function sendNoContent(res: Response): void {
  res.status(204).end();
}

export type Tx = Prisma.TransactionClient;

export async function withTransaction<T>(
  prisma: PrismaClient,
  fn: (tx: Tx) => Promise<T>,
): Promise<T> {
  return prisma.$transaction(fn);
}
