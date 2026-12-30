import { createApiClient } from '@adorzia/api-client';

import { DOMAIN } from '../app/domain';
import { env } from '../utils/env';
import { getAccessToken } from './auth';

/**
 * Same-origin API prefix served by the Vercel Services gateway in production builds.
 * Locally the NGINX gateway exposes the same `/api/v1/<service>` shape.
 */
const publicApiBaseUrl = `/api/v1/${DOMAIN.service}`;

/**
 * Direct client for this domain's API (localhost:4000-4004 in local development).
 * Requests attach the Keycloak bearer token through the OIDC token provider.
 */
export const apiClient = createApiClient({
  baseUrl: import.meta.env.PROD ? publicApiBaseUrl : env.VITE_API_URL,
  getAccessToken,
});

/** Client routed through the NGINX API gateway when requests should share the gateway boundary. */
export const gatewayClient = createApiClient({
  baseUrl: import.meta.env.PROD
    ? publicApiBaseUrl
    : `${env.VITE_API_GATEWAY_URL}/api/v1/${DOMAIN.service}`,
  getAccessToken,
});
