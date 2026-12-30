import { z } from 'zod';

export const selectDesignerOfMonthSchema = z.object({
  profileId: z.string().min(1).max(128),
  month: z.coerce.number().int().min(1).max(12),
  year: z.coerce.number().int().min(1900).max(3000),
  citation: z.string().min(1).max(2000),
});

export type SelectDesignerOfMonthInput = z.infer<typeof selectDesignerOfMonthSchema>;
