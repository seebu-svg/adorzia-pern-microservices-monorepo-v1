import { z } from 'zod';

const creditFields = {
  brandId: z.string().trim().min(1).max(120).nullable().optional(),
  brandName: z.string().trim().min(1).max(200).nullable().optional(),
  title: z.string().trim().min(1).max(200),
  category: z.string().trim().max(120).nullable().optional(),
  roles: z.array(z.string().trim().min(1).max(120)).max(20).optional(),
  summary: z.string().trim().max(4000).nullable().optional(),
  contribution: z.string().trim().max(8000).nullable().optional(),
  responsibilities: z.array(z.string().trim().min(1).max(300)).max(50).optional(),
  collaborators: z
    .array(
      z.object({
        name: z.string().trim().min(1).max(160),
        role: z.string().trim().max(120).optional(),
      }),
    )
    .max(50)
    .optional(),
  season: z.string().trim().max(60).nullable().optional(),
  year: z.number().int().min(1900).max(2200).nullable().optional(),
  releaseDate: z.iso.datetime().nullable().optional(),
  issuingOrganization: z.string().trim().max(200).nullable().optional(),
  designId: z.uuid().nullable().optional(),
  publicationId: z.uuid().nullable().optional(),
  collectionId: z.uuid().nullable().optional(),
  passportId: z.uuid().nullable().optional(),
};

export const createCreditSchema = z.object(creditFields).strict();

export const updateCreditSchema = z.object(creditFields).partial().strict();

export const submitCreditSchema = z.object({}).strict();

export const disputeCreditSchema = z
  .object({
    reason: z.string().trim().min(3).max(2000),
    note: z.string().trim().max(2000).optional(),
  })
  .strict();

export const listCreditsQuerySchema = z.object({
  status: z
    .enum([
      'draft',
      'submitted',
      'awaiting_brand_confirmation',
      'brand_confirmed',
      'under_review',
      'verified',
      'disputed',
      'rejected',
      'withdrawn',
    ])
    .optional(),
});

export type CreateCreditInput = z.infer<typeof createCreditSchema>;
export type UpdateCreditInput = z.infer<typeof updateCreditSchema>;
