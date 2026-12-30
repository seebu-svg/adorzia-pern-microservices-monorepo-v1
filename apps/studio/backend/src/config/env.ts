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
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(SERVICE.defaultPort),
  DATABASE_URL: z.string().min(1).default(SERVICE.defaultDatabaseUrl),
  REDIS_URL: z.string().min(1).default('redis://localhost:6379'),
  RABBITMQ_URL: z
    .string()
    .min(1)
    .default('amqp://adorzia:local_dev_only_change_me@localhost:5672'),
  KEYCLOAK_ISSUER: z.url().default('http://localhost:8080/realms/adorzia'),
  KEYCLOAK_AUDIENCE: z.string().min(1).default(SERVICE.keycloakAudience),
  KEYCLOAK_JWKS_URI: z.url().optional(),
  /** Explicit token endpoint override when the issuer hostname is not resolvable locally. */
  KEYCLOAK_TOKEN_ENDPOINT: z.url().optional(),
  /** Audience carried by service-to-service tokens addressed to this service. */
  KEYCLOAK_INTERNAL_AUDIENCE: z.string().min(1).default(`${SERVICE.name}-internal`),
  /** OAuth clients allowed to call this service's /internal/v1 API. */
  INTERNAL_ALLOWED_CLIENTS: z
    .string()
    .min(1)
    .default('discovery-service,admin-service,brands-service,spotlight-service'),
  SERVICE_CLIENT_ID: z.string().min(1).default(`${SERVICE.name}-service`),
  SERVICE_CLIENT_SECRET: z.string().min(1).default(`local_${SERVICE.name}_service_secret`),
  /** Base URL of the Studio backend's internal API used for catalog/attestation pulls. */
  STUDIO_INTERNAL_URL: z.url().default('http://localhost:4001'),
  SERVICE_TOKEN_REFRESH_SKEW_SECONDS: z.coerce.number().int().min(0).max(600).default(30),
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
  /** Ed25519 PKCS#8 private key (base64) used to sign passport attestations; dev default when omitted. */
  PASSPORT_SIGNING_KEY: z.string().min(1).optional(),
  PASSPORT_SIGNING_KEY_ID: z.string().min(1).default('adorzia-passport-dev-1'),
  /** Force a live attestation check on every Discovery /verify call. */
  PASSPORT_LIVE_CHECK: z
    .string()
    .default('true')
    .transform((value) => value === 'true'),
});

export type Env = z.infer<typeof envSchema>;

export const env: Env = parseEnv(envSchema, process.env, `${SERVICE.name}-backend`);
