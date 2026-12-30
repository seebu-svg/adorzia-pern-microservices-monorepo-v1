import { z } from 'zod';

export const takedownSchema = z.object({
  entityType: z.enum(['publication', 'design', 'collection', 'designer', 'passport', 'credit']),
  entityId: z.string().min(1).max(128),
  reason: z.string().min(1).max(2000),
  decisionRef: z.string().min(1).max(120).optional(),
});

export type TakedownInput = z.infer<typeof takedownSchema>;
