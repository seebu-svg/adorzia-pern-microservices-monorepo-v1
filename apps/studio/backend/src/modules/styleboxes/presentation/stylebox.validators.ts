import { z } from 'zod';

export const createStyleboxSubmissionSchema = z
  .object({
    title: z.string().trim().max(200).nullable().optional(),
    content: z.record(z.string(), z.unknown()).optional(),
  })
  .strict();

export const submitStyleboxSubmissionSchema = z.object({}).strict();

export type CreateStyleboxSubmissionInput = z.infer<typeof createStyleboxSubmissionSchema>;
