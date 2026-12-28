import type { ServiceName } from '@adorzia/types';

export const SERVICE = {
  name: 'studio' satisfies ServiceName,
  title: 'Adorzia Studio API',
  description: 'Creative studio workspace API for designers and brands.',
  domain: 'studio.adorzia.com',
  version: '0.1.0',
  apiPrefix: '/api/v1',
  defaultPort: 4001,
  frontendPort: 3001,
  keycloakAudience: 'studio-api',
  keycloakClientId: 'studio-frontend',
  defaultCorsOrigins: 'http://localhost:3001,http://studio.adorzia.localhost',
  defaultDatabaseUrl: 'postgresql://studio_user:local_studio_only@localhost:5432/studio_db?schema=public',
} as const;
