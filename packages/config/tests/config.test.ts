import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';
import { z } from 'zod';

import {
  EnvValidationError,
  loadEnvFile,
  parseCorsOrigins,
  parseEnv,
} from '../src/index.js';

describe('config helpers', () => {
  it('validates and coerces environment variables with Zod', () => {
    const schema = z.object({
      PORT: z.coerce.number().int().default(4000),
      NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
    });

    expect(parseEnv(schema, {})).toEqual({ PORT: 4000, NODE_ENV: 'development' });
    expect(parseEnv(schema, { PORT: '4123', NODE_ENV: 'test' })).toEqual({
      PORT: 4123,
      NODE_ENV: 'test',
    });
    expect(() => parseEnv(schema, { PORT: 'abc' })).toThrow(EnvValidationError);
  });

  it('loads .env files without overriding existing variables', () => {
    const dir = mkdtempSync(join(tmpdir(), 'adorzia-config-'));
    const file = join(dir, '.env');
    writeFileSync(file, '# comment\nA=one\nB="two"\nC=three\n');

    const target: Record<string, string | undefined> = { C: 'existing' };
    const loaded = loadEnvFile(file, { target });

    expect(loaded).toEqual(['A', 'B']);
    expect(target).toEqual({ A: 'one', B: 'two', C: 'existing' });
    expect(loadEnvFile(join(dir, 'missing.env'), { target })).toEqual([]);
  });

  it('normalizes a comma-separated CORS allowlist', () => {
    expect(
      parseCorsOrigins('http://localhost:3000/, https://studio.adorzia.com, '),
    ).toEqual(['http://localhost:3000', 'https://studio.adorzia.com']);
  });
});
