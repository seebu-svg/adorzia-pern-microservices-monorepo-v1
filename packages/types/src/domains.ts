import type { ServiceName } from './index.js';

/**
 * Environment variable names that hold each public application's base URL.
 * Shared by the frontends (public links/auth redirects) and the Vercel
 * routing config so switching domains is a configuration change only.
 */
export const PUBLIC_APP_URL_ENV_VARS = {
  discovery: 'VITE_DISCOVERY_URL',
  studio: 'VITE_STUDIO_URL',
  brands: 'VITE_BRANDS_URL',
  admin: 'VITE_ADMIN_URL',
  spotlight: 'VITE_SPOTLIGHT_URL',
} as const satisfies Record<ServiceName, string>;

export type PublicAppUrlEnvKey = (typeof PUBLIC_APP_URL_ENV_VARS)[ServiceName];

/** Environment variable for the optional standalone Styleathon experience. */
export const STYLEATHON_URL_ENV_VAR = 'VITE_STYLEATHON_URL';

/** Local development defaults; deployed environments override these via env vars. */
export const LOCAL_DEV_APP_URLS = {
  discovery: 'http://localhost:3000',
  studio: 'http://localhost:3001',
  brands: 'http://localhost:3002',
  admin: 'http://localhost:3003',
  spotlight: 'http://localhost:3004',
} as const satisfies Record<ServiceName, string>;

export type PublicAppUrlEnvSource = Partial<
  Record<PublicAppUrlEnvKey, string | undefined>
>;

/** Trims whitespace and trailing slashes from a public base URL. */
export function normalizePublicUrl(value: string): string {
  return value.trim().replace(/\/+$/, '');
}

/** Resolves every application's public base URL from the environment, falling back to local dev. */
export function resolvePublicAppUrls(
  source: PublicAppUrlEnvSource,
): Record<ServiceName, string> {
  const urls = {} as Record<ServiceName, string>;
  for (const service of Object.keys(PUBLIC_APP_URL_ENV_VARS) as ServiceName[]) {
    const envKey = PUBLIC_APP_URL_ENV_VARS[service];
    const raw = source[envKey]?.trim();
    const candidate = raw && raw.length > 0 ? raw : LOCAL_DEV_APP_URLS[service];
    let parsed: URL;
    try {
      parsed = new URL(candidate);
    } catch {
      throw new Error(`Invalid public URL for ${envKey}: "${candidate}"`);
    }
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      throw new Error(`Invalid public URL for ${envKey}: "${candidate}"`);
    }
    urls[service] = normalizePublicUrl(parsed.toString());
  }
  return urls;
}

/** Returns the hostname (with port when present) for the given public URL. */
export function hostFromPublicUrl(url: string): string {
  return new URL(url).host;
}
