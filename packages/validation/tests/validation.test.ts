import { describe, expect, it } from 'vitest';
import {
  ValidationError,
  emailSchema,
  paginationQuerySchema,
  parseWithSchema,
  slugSchema,
  uuidSchema,
} from '../src/index.js';

describe('validation primitives', () => {
  it('accepts UUIDs and rejects malformed identifiers', () => {
    expect(uuidSchema.safeParse('00000000-0000-4000-8000-000000000000').success).toBe(true);
    expect(uuidSchema.safeParse('not-a-uuid').success).toBe(false);
  });

  it('coerces pagination query strings and clamps the upper bound', () => {
    expect(paginationQuerySchema.parse({})).toEqual({ page: 1, pageSize: 20 });
    expect(paginationQuerySchema.parse({ page: '3', pageSize: '50' })).toEqual({
      page: 3,
      pageSize: 50,
    });
    expect(paginationQuerySchema.safeParse({ pageSize: '500' }).success).toBe(false);
  });

  it('validates emails and slugs', () => {
    expect(emailSchema.safeParse('dev@adorzia.localhost').success).toBe(true);
    expect(emailSchema.safeParse('not-an-email').success).toBe(false);
    expect(slugSchema.safeParse('summer-collection').success).toBe(true);
    expect(slugSchema.safeParse('Summer Collection').success).toBe(false);
  });

  it('throws a structured ValidationError through parseWithSchema', () => {
    expect(() => parseWithSchema(paginationQuerySchema, { page: '0' })).toThrow(ValidationError);
    try {
      parseWithSchema(paginationQuerySchema, { page: '0' });
    } catch (error) {
      expect(error).toBeInstanceOf(ValidationError);
      expect((error as ValidationError).issues[0]?.path).toBe('page');
    }
  });
});
