import { LOCAL_DEV_APP_URLS, resolvePublicAppUrls } from '@adorzia/types';
import { z } from 'zod';

/**
 * Public (browser-exposed) configuration. Only `VITE_*` values belong here.
 * Never place backend secrets in frontend environment files.
 */
export const envSchema = z.object({
  VITE_API_URL: z
    .union([z.url(), z.string().startsWith('/')])
    .default('http://localhost:4000/api/v1'),
  VITE_API_GATEWAY_URL: z.url().default('http://api.adorzia.localhost'),
  VITE_KEYCLOAK_URL: z.url().default('http://auth.adorzia.localhost'),
  VITE_KEYCLOAK_REALM: z.string().min(1).default('adorzia'),
  VITE_KEYCLOAK_CLIENT_ID: z.string().min(1).default('discovery-frontend'),
  VITE_DISCOVERY_URL: z.url().default(LOCAL_DEV_APP_URLS.discovery),
  VITE_STUDIO_URL: z.url().default(LOCAL_DEV_APP_URLS.studio),
  VITE_BRANDS_URL: z.url().default(LOCAL_DEV_APP_URLS.brands),
  VITE_ADMIN_URL: z.url().default(LOCAL_DEV_APP_URLS.admin),
  VITE_SPOTLIGHT_URL: z.url().default(LOCAL_DEV_APP_URLS.spotlight),
  VITE_STYLEATHON_URL: z.union([z.url(), z.literal('')]).default(''),
});

export type FrontendEnv = z.infer<typeof envSchema>;

/** Validate a raw environment source; throws with a readable summary on failure. */
export function parseFrontendEnv(
  source: Record<string, string | undefined>,
): FrontendEnv {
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

/** Public base URLs for every Adorzia application, resolved from the current environment. */
export const appUrls = resolvePublicAppUrls({
  VITE_DISCOVERY_URL: env.VITE_DISCOVERY_URL,
  VITE_STUDIO_URL: env.VITE_STUDIO_URL,
  VITE_BRANDS_URL: env.VITE_BRANDS_URL,
  VITE_ADMIN_URL: env.VITE_ADMIN_URL,
  VITE_SPOTLIGHT_URL: env.VITE_SPOTLIGHT_URL,
});
