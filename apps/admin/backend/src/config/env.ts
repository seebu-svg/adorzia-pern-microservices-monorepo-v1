import { resolve } from 'node:path';

import { loadEnvFile, parseEnv } from '@adorzia/config';
import { z } from 'zod';

import { SERVICE } from './service.js';

loadEnvFile(resolve(process.cwd(), '.env'));

const booleanString = z
  .string()
  .default('false')
  .transform((value) => value === 'true');

export const envSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'test', 'production'])
    .default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(SERVICE.defaultPort),
  DATABASE_URL: z.string().min(1).default(SERVICE.defaultDatabaseUrl),
  REDIS_URL: z.string().min(1).default('redis://localhost:6379'),
  RABBITMQ_URL: z
    .string()
    .min(1)
    .default('amqp://adorzia:local_dev_only_change_me@localhost:5672'),
  KEYCLOAK_ISSUER: z
    .url()
    .default('http://auth.adorzia.localhost/realms/adorzia'),
  KEYCLOAK_AUDIENCE: z.string().min(1).default(SERVICE.keycloakAudience),
  KEYCLOAK_JWKS_URI: z.url().optional(),
  S3_ENDPOINT: z.url().default('http://localhost:9000'),
  S3_REGION: z.string().min(1).default('us-east-1'),
  S3_ACCESS_KEY: z.string().min(1).default('minioadmin'),
  S3_SECRET_KEY: z.string().min(1).default('local_dev_only_change_me'),
  S3_BUCKET: z.string().min(1).default('adorzia-local'),
  CORS_ORIGINS: z.string().min(1).default(SERVICE.defaultCorsOrigins),
  LOG_LEVEL: z
    .enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent'])
    .default('info'),
  METRICS_TOKEN: z.string().min(1).optional(),
  TRUST_PROXY: booleanString,
});

export type Env = z.infer<typeof envSchema>;

export const env: Env = parseEnv(
  envSchema,
  process.env,
  `${SERVICE.name}-backend`,
);
