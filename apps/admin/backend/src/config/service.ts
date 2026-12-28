import type { ServiceName } from '@adorzia/types';

export const SERVICE = {
  name: 'admin' satisfies ServiceName,
  title: 'Adorzia Admin API',
  description: 'Platform administration, moderation and governance API.',
  domain: 'admin.adorzia.com',
  version: '0.1.0',
  apiPrefix: '/api/v1',
  defaultPort: 4003,
  frontendPort: 3003,
  keycloakAudience: 'admin-api',
  keycloakClientId: 'admin-frontend',
  defaultCorsOrigins: 'http://localhost:3003,http://admin.adorzia.localhost',
  defaultDatabaseUrl:
    'postgresql://admin_user:local_admin_only@localhost:5432/admin_db?schema=public',
} as const;
