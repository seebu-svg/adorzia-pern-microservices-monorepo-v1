import type { ServiceName } from '@adorzia/types';

export const SERVICE = {
  name: 'spotlight' satisfies ServiceName,
  title: 'Adorzia Spotlight API',
  description: 'Featured showcases, awards and editorial spotlight API.',
  domain: 'spotlight.adorzia.com',
  version: '0.1.0',
  apiPrefix: '/api/v1',
  defaultPort: 4004,
  frontendPort: 3004,
  keycloakAudience: 'spotlight-api',
  keycloakClientId: 'spotlight-frontend',
  defaultCorsOrigins: 'http://localhost:3004,http://spotlight.adorzia.localhost',
  defaultDatabaseUrl: 'postgresql://spotlight_user:local_spotlight_only@localhost:5432/spotlight_db?schema=public',
} as const;
