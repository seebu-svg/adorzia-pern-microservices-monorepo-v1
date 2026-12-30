import { resolve } from 'node:path';

import { loadEnvFile } from '@adorzia/config';

import { PrismaClient } from '../generated/prisma-client/index.js';

loadEnvFile(resolve(process.cwd(), '.env'));

// Canonical entity ids produced by apps/studio/backend/prisma/seed.ts.
const AMARA_PROFILE_ID = 'a0000000-0000-4000-8000-000000000001';
const AMARA_GOWN_DESIGN_ID = 'd0000000-0000-4000-8000-000000000001';

/**
 * Discovery owns only curation metadata (featured/trending/editorial notes).
 * Catalog projections are populated from Studio via events + reconciliation.
 */
export async function seedDiscovery(prisma: PrismaClient): Promise<void> {
  const curationRows = [
    {
      entityType: 'designer',
      entityId: AMARA_PROFILE_ID,
      featured: true,
      trending: true,
      editorialNote: 'Material-led eveningwear shaping contemporary Lagos craft.',
      updatedBySubject: 'seed:discovery-curator',
    },
    {
      entityType: 'design',
      entityId: AMARA_GOWN_DESIGN_ID,
      featured: true,
      trending: false,
      editorialNote: 'Hand-embroidered couture gown from the Memory & Material collection.',
      updatedBySubject: 'seed:discovery-curator',
    },
  ];

  for (const row of curationRows) {
    await prisma.discoveryCuration.upsert({
      where: {
        entityType_entityId: { entityType: row.entityType, entityId: row.entityId },
      },
      create: row,
      update: row,
    });
  }
}

async function main(): Promise<void> {
  const prisma = new PrismaClient({ datasourceUrl: process.env.DATABASE_URL });
  try {
    await seedDiscovery(prisma);
    console.log('Discovery seed complete: curation metadata seeded (catalog projections come from Studio).');
  } finally {
    await prisma.$disconnect();
  }
}

await main();
