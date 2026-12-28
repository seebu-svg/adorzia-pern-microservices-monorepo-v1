import { z } from 'zod';

/**
 * Public (browser-exposed) configuration. Only `VITE_*` values belong here —
 * never place backend secrets in frontend environment files.
 */
export const envSchema = z.object({
  VITE_API_URL: z
    .union([z.url(), z.string().startsWith('/')])
    .default('http://localhost:4004/api/v1'),
  VITE_API_GATEWAY_URL: z.url().default('http://api.adorzia.localhost'),
  VITE_KEYCLOAK_URL: z.url().default('http://auth.adorzia.localhost'),
  VITE_KEYCLOAK_REALM: z.string().min(1).default('adorzia'),
  VITE_KEYCLOAK_CLIENT_ID: z.string().min(1).default('spotlight-frontend'),
});

export type FrontendEnv = z.infer<typeof envSchema>;

/** Validate a raw environment source; throws with a readable summary on failure. */
export function parseFrontendEnv(source: Record<string, string | undefined>): FrontendEnv {
  const result = envSchema.safeParse(source);
  if (!result.success) {
    const summary = result.error.issues
      .map((issue) => `${issue.path.join('.') || '(root)'}: ${issue.message}`)
      .join('; ');
    throw new Error(`Invalid frontend environment configuration: ${summary}`);
  }
  return result.data;
}

const rawEnv = import.meta.env as unknown as Record<string, string | undefined>;

export const env: FrontendEnv = parseFrontendEnv(rawEnv);
