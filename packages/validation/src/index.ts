import { z } from 'zod';

export const uuidSchema = z.uuid();

export const emailSchema = z.email().max(254);

export const slugSchema = z
  .string()
  .min(1)
  .max(120)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Must be a lowercase slug');

export const sortOrderSchema = z.enum(['asc', 'desc']).default('desc');

export const paginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

export const idParamSchema = z.object({
  id: uuidSchema,
});

export const requestIdSchema = z.uuid();

export interface ValidationIssue {
  path: string;
  message: string;
}

export class ValidationError extends Error {
  readonly code = 'VALIDATION_ERROR';
  readonly issues: ValidationIssue[];

  constructor(issues: ValidationIssue[], message = 'Request validation failed') {
    super(message);
    this.name = 'ValidationError';
    this.issues = issues;
  }
}

export function toValidationIssues(error: z.ZodError): ValidationIssue[] {
  return error.issues.map((issue) => ({
    path: issue.path.join('.') || '(root)',
    message: issue.message,
  }));
}

export function parseWithSchema<TSchema extends z.ZodType>(
  schema: TSchema,
  input: unknown,
): z.infer<TSchema> {
  const result = schema.safeParse(input);
  if (!result.success) {
    throw new ValidationError(toValidationIssues(result.error));
  }
  return result.data;
}

export type PaginationQuery = z.infer<typeof paginationQuerySchema>;
export type SortOrder = z.infer<typeof sortOrderSchema>;
