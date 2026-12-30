import { z } from 'zod';

export const listDesignersQuerySchema = z.object({
  country: z.string().trim().min(1).max(100).optional(),
  q: z.string().trim().min(1).max(100).optional(),
});

export const searchQuerySchema = z.object({
  q: z.string().trim().min(1).max(200).optional(),
  type: z
    .enum(['designer', 'design', 'collection', 'publication', 'passport', 'credit', 'achievement'])
    .optional(),
});

export const verifyQuerySchema = z.object({
  code: z.string().trim().min(3).max(120),
});

export type ListDesignersQuery = z.infer<typeof listDesignersQuerySchema>;
export type SearchQuery = z.infer<typeof searchQuerySchema>;
export type VerifyQuery = z.infer<typeof verifyQuerySchema>;
