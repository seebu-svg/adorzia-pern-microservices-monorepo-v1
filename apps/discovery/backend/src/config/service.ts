import type { ServiceName } from '@adorzia/types';

export const SERVICE = {
  name: 'discovery' satisfies ServiceName,
  title: 'Adorzia Discovery API',
  description: 'Public discovery and recognition API for the Adorzia platform.',
  domain: 'localhost',
  version: '0.1.0',
  apiPrefix: '/api/v1',
  defaultPort: 4000,
  frontendPort: 3000,
  keycloakAudience: 'discovery-api',
  keycloakClientId: 'discovery-frontend',
  defaultCorsOrigins: 'http://localhost:3000,http://adorzia.localhost',
  defaultDatabaseUrl:
    'postgresql://discovery_user:local_discovery_only@localhost:5432/discovery_db?schema=public',
} as const;
