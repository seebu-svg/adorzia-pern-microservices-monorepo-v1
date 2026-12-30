import { z } from 'zod';

export const createAwardSchema = z.object({
  title: z.string().min(1).max(200),
  issuer: z.string().min(1).max(200).optional(),
  category: z.string().min(1).max(120).optional(),
  description: z.string().max(4000).optional(),
});

export const listAwardsQuerySchema = z.object({
  active: z.enum(['true', 'false']).optional(),
});

export const grantAwardSchema = z.object({
  profileId: z.string().min(1).max(128),
  year: z.coerce.number().int().min(1900).max(3000).optional(),
  title: z.string().min(1).max(200).optional(),
  note: z.string().min(1).max(2000).optional(),
});

export type CreateAwardInput = z.infer<typeof createAwardSchema>;
export type GrantAwardInput = z.infer<typeof grantAwardSchema>;
