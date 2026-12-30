import { z } from 'zod';

export const createAttributionReportSchema = z.object({
  targetType: z.enum(['designer', 'design', 'collection', 'publication', 'passport', 'credit', 'other']),
  targetId: z.string().trim().min(1).max(200),
  reason: z.string().trim().min(10).max(2000),
  details: z.string().trim().max(4000).optional(),
});

export type CreateAttributionReportInput = z.infer<typeof createAttributionReportSchema>;
