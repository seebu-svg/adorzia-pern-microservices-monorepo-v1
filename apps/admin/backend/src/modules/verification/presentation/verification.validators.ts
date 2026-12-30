import { z } from 'zod';

export const listVerificationCasesQuerySchema = z.object({
  status: z.enum(['pending', 'approved', 'rejected']).optional(),
  type: z
    .enum(['designer_identity', 'design_passport', 'designer_passport', 'credit'])
    .optional(),
});

export const verificationDecisionSchema = z.object({
  decision: z.enum(['approved', 'rejected']),
  note: z.string().min(1).max(2000).optional(),
  decisionRef: z.string().min(1).max(120).optional(),
});

export type VerificationDecisionInput = z.infer<typeof verificationDecisionSchema>;
