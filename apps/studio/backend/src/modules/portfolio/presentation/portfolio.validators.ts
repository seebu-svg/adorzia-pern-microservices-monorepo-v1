import { slugSchema } from '@adorzia/validation';
import { z } from 'zod';

const mediaItemSchema = z.object({
  mediaAssetId: z.uuid(),
  kind: z.string().trim().min(1).max(40).default('image'),
  caption: z.string().trim().max(300).optional(),
  altText: z.string().trim().max(300).optional(),
  position: z.number().int().min(0).max(500).optional(),
  isCover: z.boolean().optional(),
});

const processStageSchema = z.object({
  phase: z.string().trim().min(1).max(80),
  title: z.string().trim().min(1).max(160),
  description: z.string().trim().max(2000).optional(),
  period: z.string().trim().max(80).optional(),
  position: z.number().int().min(0).max(100).optional(),
});

const designFields = {
  title: z.string().trim().min(1).max(160),
  tagline: z.string().trim().max(240).nullable().optional(),
  description: z.string().trim().max(8000).nullable().optional(),
  processStatement: z.string().trim().max(8000).nullable().optional(),
  category: z.string().trim().max(80).nullable().optional(),
  discipline: z.enum(['fashion', 'textile', 'jewelry']).optional(),
  client: z.string().trim().max(160).nullable().optional(),
  role: z.string().trim().max(160).nullable().optional(),
  season: z.string().trim().max(80).nullable().optional(),
  year: z.number().int().min(1900).max(2100).nullable().optional(),
  tags: z.array(z.string().trim().min(1).max(60)).max(30).optional(),
  materials: z.array(z.string().trim().min(1).max(80)).max(50).optional(),
  visibility: z.enum(['private', 'draft', 'public']).optional(),
  featured: z.boolean().optional(),
  media: z.array(mediaItemSchema).max(30).optional(),
  processStages: z.array(processStageSchema).max(20).optional(),
};

export const createDesignSchema = z
  .object({
    slug: slugSchema.optional(),
    ...designFields,
  })
  .strict();

export const updateDesignSchema = z
  .object({
    contentVersion: z.number().int().min(1).optional(),
    ...designFields,
  })
  .partial()
  .strict();

export const designVisibilitySchema = z.object({
  visibility: z.enum(['private', 'draft', 'public']),
  contentVersion: z.number().int().min(1).optional(),
});

export const archiveDesignSchema = z.object({
  reason: z.string().trim().max(500).optional(),
});

const collectionFields = {
  name: z.string().trim().min(1).max(160),
  description: z.string().trim().max(4000).nullable().optional(),
  season: z.string().trim().max(80).nullable().optional(),
  year: z.number().int().min(1900).max(2100).nullable().optional(),
  visibility: z.enum(['private', 'public']).optional(),
  coverDesignId: z.uuid().nullable().optional(),
};

export const createCollectionSchema = z
  .object({
    slug: slugSchema.optional(),
    designIds: z.array(z.uuid()).max(200).optional(),
    ...collectionFields,
  })
  .strict();

export const updateCollectionSchema = z
  .object({
    contentVersion: z.number().int().min(1).optional(),
    ...collectionFields,
  })
  .partial()
  .strict();

export const setCollectionDesignsSchema = z.object({
  designIds: z.array(z.uuid()).max(200),
  contentVersion: z.number().int().min(1).optional(),
});

export const listDesignsQuerySchema = z.object({
  visibility: z.enum(['private', 'draft', 'public']).optional(),
  archived: z.enum(['true', 'false']).optional(),
});

export type CreateDesignInput = z.infer<typeof createDesignSchema>;
export type UpdateDesignInput = z.infer<typeof updateDesignSchema>;
export type CreateCollectionInput = z.infer<typeof createCollectionSchema>;
export type UpdateCollectionInput = z.infer<typeof updateCollectionSchema>;
