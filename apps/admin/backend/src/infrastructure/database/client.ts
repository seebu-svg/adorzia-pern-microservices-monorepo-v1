import { PrismaClient } from '../../../generated/prisma-client/index.js';

import { env } from '../../config/env.js';
import { logger } from '../logger.js';

let prisma: PrismaClient | undefined;

/** Lazily created Prisma client bound to this service's own database. */
export function getPrismaClient(): PrismaClient {
  if (!prisma) {
    const client = new PrismaClient({
      datasourceUrl: env.DATABASE_URL,
      log: [
        { emit: 'event', level: 'warn' },
        { emit: 'event', level: 'error' },
      ],
    });
    // The generated client types `$on` from its log config; keep the wiring narrow here.
    const events = client as unknown as {
      $on(
        event: 'warn' | 'error',
        callback: (event: { message: string }) => void,
      ): void;
    };
    events.$on('warn', (event) =>
      logger.warn({ prisma: event.message }, 'prisma warning'),
    );
    events.$on('error', (event) =>
      logger.error({ prisma: event.message }, 'prisma error'),
    );
    prisma = client;
  }
  return prisma;
}

/** Readiness probe: verifies the database is reachable. */
export async function checkDatabase(): Promise<void> {
  await getPrismaClient().$queryRaw`SELECT 1`;
}

export async function closeDatabase(): Promise<void> {
  if (!prisma) return;
  const client = prisma;
  prisma = undefined;
  await client.$disconnect();
}
