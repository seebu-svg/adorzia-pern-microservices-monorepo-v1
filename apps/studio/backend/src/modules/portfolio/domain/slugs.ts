import { slugSchema } from '@adorzia/validation';
import { parseWithSchema } from '@adorzia/validation';

export function slugifyTitle(input: string): string {
  const normalized = input
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
  return normalized || 'untitled';
}

export function normalizeSlug(input: string): string {
  return parseWithSchema(slugSchema, input);
}
