import { slugSchema } from '@adorzia/validation';
import { z } from 'zod';

const attributionSchema = z.object({
  name: z.string().trim().min(1).max(160),
  role: z.string().trim().min(1).max(120),
  creditLabel: z.string().trim().max(120).nullable().optional(),
  publicCredit: z.boolean().optional(),
  contributorProfileId: z.uuid().nullable().optional(),
  position: z.number().int().min(0).max(200).optional(),
});

const publicationFields = {
  title: z.string().trim().min(1).max(180),
  kind: z.enum(['lookbook', 'editorial', 'campaign', 'collection']).optional(),
  collectionId: z.uuid().nullable().optional(),
  brandOrgId: z.string().trim().min(1).max(120).nullable().optional(),
  description: z.string().trim().max(8000).nullable().optional(),
  tags: z.array(z.string().trim().min(1).max(60)).max(30).optional(),
  coverMediaId: z.uuid().nullable().optional(),
  designIds: z.array(z.uuid()).max(100).optional(),
  attributions: z.array(attributionSchema).max(50).optional(),
};

export const createPublicationSchema = z
  .object({
    slug: slugSchema.optional(),
    ...publicationFields,
  })
  .strict();

export const updatePublicationSchema = z
  .object({
    contentVersion: z.number().int().min(1).optional(),
    ...publicationFields,
  })
  .partial()
  .strict();

export const schedulePublicationSchema = z.object({
  scheduledFor: z.iso.datetime(),
});

export const historyQuerySchema = z.object({});

export const listPublicationsQuerySchema = z.object({
  status: z
    .enum([
      'draft',
      'submitted',
      'in_review',
      'changes_requested',
      'approved',
      'scheduled',
      'published',
      'rejected',
      'withdrawn',
      'unpublished',
      'taken_down',
      'archived',
    ])
    .optional(),
});

export type CreatePublicationInput = z.infer<typeof createPublicationSchema>;
export type UpdatePublicationInput = z.infer<typeof updatePublicationSchema>;
