import { z } from 'zod';

export const listReviewTasksQuerySchema = z.object({
  status: z
    .enum(['pending', 'in_progress', 'approved', 'changes_requested', 'rejected'])
    .optional(),
  gate: z.enum(['editorial', 'administrative']).optional(),
});

export const reviewDecisionSchema = z.object({
  decision: z.enum(['approve', 'request_changes', 'reject']),
  note: z.string().min(1).max(2000).optional(),
  decisionRef: z.string().min(1).max(120).optional(),
});

export type ReviewDecisionInput = z.infer<typeof reviewDecisionSchema>;
