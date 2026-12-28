import { existsSync, readFileSync } from 'node:fs';

import type { z } from 'zod';

export interface EnvIssue {
  path: string;
  message: string;
}

export class EnvValidationError extends Error {
  readonly code = 'INVALID_ENVIRONMENT';
  readonly issues: EnvIssue[];

  constructor(issues: EnvIssue[], label = 'environment') {
    const summary = issues.map((issue) => `${issue.path}: ${issue.message}`).join('; ');
    super(`Invalid ${label} configuration: ${summary}`);
    this.name = 'EnvValidationError';
    this.issues = issues;
  }
}

/**
 * Parse and validate an environment source using a Zod schema.
 * Throws `EnvValidationError` with a readable summary on failure.
 */
export function parseEnv<TSchema extends z.ZodType>(
  schema: TSchema,
  source: Record<string, string | undefined> = process.env,
  label = 'environment',
): z.infer<TSchema> {
  const result = schema.safeParse(source);
  if (!result.success) {
    const issues: EnvIssue[] = result.error.issues.map((issue) => ({
      path: issue.path.join('.') || '(root)',
      message: issue.message,
    }));
    throw new EnvValidationError(issues, label);
  }
  return result.data;
}

function unquote(value: string): string {
  const trimmed = value.trim();
  if (
    trimmed.length >= 2 &&
    ((trimmed.startsWith('"') && trimmed.endsWith('"')) ||
      (trimmed.startsWith("'") && trimmed.endsWith("'")))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

export interface LoadEnvFileOptions {
  /** When true, values already present in the target environment are replaced. Defaults to false. */
  override?: boolean;
  target?: Record<string, string | undefined>;
}

/**
 * Minimal `.env` loader (KEY=VALUE, optional quotes and `#` comments).
 * Existing process environment values always win unless `override` is true.
 */
export function loadEnvFile(filePath: string, options: LoadEnvFileOptions = {}): string[] {
  if (!existsSync(filePath)) return [];

  const target = options.target ?? process.env;
  const loaded: string[] = [];

  for (const rawLine of readFileSync(filePath, 'utf8').split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;

    const separatorIndex = line.indexOf('=');
    if (separatorIndex <= 0) continue;

    const key = line.slice(0, separatorIndex).trim();
    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(key)) continue;

    const value = unquote(line.slice(separatorIndex + 1));
    if (!options.override && target[key] !== undefined) continue;

    target[key] = value;
    loaded.push(key);
  }

  return loaded;
}

/** Parse a comma-separated CORS origin allowlist into a normalized array. */
export function parseCorsOrigins(value: string): string[] {
  return value
    .split(',')
    .map((origin) => origin.trim().replace(/\/$/, ''))
    .filter((origin) => origin.length > 0);
}
