/**
 * Vercel Services configuration for the Adorzia monorepo.
 *
 * Public host routing is derived from the same per-application URL env vars
 * that the frontends consume (see `packages/types/src/domains.ts`). Changing
 * domains (for example moving from `*.vercel.app` back to `adorzia.com`) is a
 * matter of updating these environment variables in Vercel and redeploying.
 */
const PUBLIC_URL_ENV_VARS = {
  discovery: 'VITE_DISCOVERY_URL',
  studio: 'VITE_STUDIO_URL',
  brands: 'VITE_BRANDS_URL',
  admin: 'VITE_ADMIN_URL',
  spotlight: 'VITE_SPOTLIGHT_URL',
};

/** Local development defaults, matching `LOCAL_DEV_APP_URLS` in `@adorzia/types`. */
const LOCAL_DEV_APP_URLS = {
  discovery: 'http://localhost:3000',
  studio: 'http://localhost:3001',
  brands: 'http://localhost:3002',
  admin: 'http://localhost:3003',
  spotlight: 'http://localhost:3004',
};

const APPS = ['discovery', 'studio', 'brands', 'admin', 'spotlight'];

function resolveHost(app) {
  const envKey = PUBLIC_URL_ENV_VARS[app];
  const raw = process.env[envKey]?.trim();
  const candidate = raw && raw.length > 0 ? raw : LOCAL_DEV_APP_URLS[app];
  try {
    return new URL(candidate).host;
  } catch {
    throw new Error(`Invalid public URL for ${envKey}: "${candidate}"`);
  }
}

const hosts = Object.fromEntries(APPS.map((app) => [app, resolveHost(app)]));

const services = {};
for (const app of APPS) {
  services[`${app}-api`] = {
    root: `apps/${app}/backend`,
    framework: 'express',
    entrypoint: 'src/app.ts',
    routes: [
      {
        src: `/api/v1/${app}/(.*)`,
        transforms: [
          {
            type: 'request.path',
            op: 'set',
            args: '/api/v1/$1',
          },
        ],
      },
    ],
    functions: {
      'src/app.ts': {
        includeFiles: '**/generated/prisma-client/**',
      },
    },
  };

  services[`${app}-web`] = {
    root: `apps/${app}/frontend`,
    framework: 'vite',
    buildCommand: `cd ../.. && pnpm --filter @adorzia/${app}-frontend... build`,
    outputDirectory: 'dist',
    // History-API SPA fallback: deep links and refreshes resolve to index.html.
    trailingSlash: false,
    rewrites: [{ source: '/(.*)', destination: '/index.html' }],
  };
}

export const config = {
  services,
  rewrites: [
    ...APPS.map((app) => ({
      source: `/api/v1/${app}/(.*)`,
      destination: { service: `${app}-api` },
    })),
    ...APPS.map((app) => ({
      source: '/(.*)',
      has: [{ type: 'host', value: hosts[app] }],
      destination: { service: `${app}-web` },
    })),
    { source: '/(.*)', destination: { service: 'discovery-web' } },
  ],
};
