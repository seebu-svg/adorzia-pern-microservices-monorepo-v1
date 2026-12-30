import { z } from 'zod';

export const createFeatureSchema = z.object({
  publicationId: z.string().min(1).max(128),
  title: z.string().min(1).max(200).optional(),
  description: z.string().max(4000).optional(),
  scheduledFor: z.iso.datetime().optional(),
});

export const listFeaturesQuerySchema = z.object({
  state: z.enum(['draft', 'published', 'unpublished']).optional(),
});

export type CreateFeatureInput = z.infer<typeof createFeatureSchema>;
