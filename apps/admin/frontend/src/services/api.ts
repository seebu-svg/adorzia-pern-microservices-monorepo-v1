import { createApiClient } from '@adorzia/api-client';

import { DOMAIN } from '../app/domain';
import { env } from '../utils/env';

/**
 * Direct client for this domain's API (localhost:4000-4004 in local development).
 * Access tokens will be attached by a Keycloak-aware token provider in a later milestone.
 */
export const apiClient = createApiClient({
  baseUrl: env.VITE_API_URL,
});

/** Client routed through the NGINX API gateway when requests should share the gateway boundary. */
export const gatewayClient = createApiClient({
  baseUrl: `${env.VITE_API_GATEWAY_URL}/api/v1/${DOMAIN.service}`,
});
