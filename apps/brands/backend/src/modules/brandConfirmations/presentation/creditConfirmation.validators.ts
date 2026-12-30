import { z } from 'zod';

export const listCreditConfirmationsQuerySchema = z.object({
  status: z.enum(['pending', 'confirmed', 'declined']).optional(),
});

export const creditConfirmationDecisionSchema = z.object({
  decision: z.enum(['confirmed', 'declined']),
  note: z.string().min(1).max(2000).optional(),
  decisionRef: z.string().min(1).max(120).optional(),
});

export type CreditConfirmationDecisionInput = z.infer<typeof creditConfirmationDecisionSchema>;
