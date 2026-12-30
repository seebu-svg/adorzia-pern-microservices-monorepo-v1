import { z } from 'zod';

export const listPublicationSignoffsQuerySchema = z.object({
  status: z.enum(['pending', 'granted', 'declined']).optional(),
});

export const publicationSignoffDecisionSchema = z.object({
  decision: z.enum(['granted', 'declined']),
  note: z.string().min(1).max(2000).optional(),
  decisionRef: z.string().min(1).max(120).optional(),
});

export type PublicationSignoffDecisionInput = z.infer<typeof publicationSignoffDecisionSchema>;
