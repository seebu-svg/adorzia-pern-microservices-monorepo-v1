import type { ServiceName } from '@adorzia/types';

export const SERVICE = {
  name: 'brands' satisfies ServiceName,
  title: 'Adorzia Brands API',
  description: 'Brand profile, collaboration and campaign API for brands.',
  domain: 'brands.adorzia.com',
  version: '0.1.0',
  apiPrefix: '/api/v1',
  defaultPort: 4002,
  frontendPort: 3002,
  keycloakAudience: 'brands-api',
  keycloakClientId: 'brands-frontend',
  defaultCorsOrigins: 'http://localhost:3002,http://brands.adorzia.localhost',
  defaultDatabaseUrl: 'postgresql://brands_user:local_brands_only@localhost:5432/brands_db?schema=public',
} as const;
