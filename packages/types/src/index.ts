/** Canonical Adorzia realm roles provisioned in Keycloak. */
export const REALM_ROLES = [
  'user',
  'designer',
  'brand',
  'moderator',
  'admin',
  'super_admin',
  'editor',
] as const;

export type RealmRole = (typeof REALM_ROLES)[number];

/** Domain service identifiers used in events, headers and configuration. */
export const SERVICE_NAMES = [
  'discovery',
  'studio',
  'brands',
  'admin',
  'spotlight',
] as const;

export type ServiceName = (typeof SERVICE_NAMES)[number];

export interface ResponseMeta {
  requestId: string;
  timestamp: string;
}

/** Standard success envelope returned by every Adorzia API. */
export interface ApiSuccess<TData> {
  data: TData;
  meta: ResponseMeta;
}

/** Standard error envelope returned by every Adorzia API. */
export interface ApiErrorBody {
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
  meta: ResponseMeta;
}

export type ApiResponse<TData> = ApiSuccess<TData> | ApiErrorBody;

export interface PaginationMeta {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface Paginated<TItem> {
  items: TItem[];
  pagination: PaginationMeta;
}

export interface HealthPayload {
  status: 'ok';
  service: ServiceName;
  uptimeSeconds: number;
}

export interface DependencyCheck {
  ok: boolean;
  latencyMs?: number;
  error?: string;
}

export interface ReadinessPayload {
  status: 'ready' | 'not_ready';
  service: ServiceName;
  checks: Record<string, DependencyCheck>;
}

export interface ServiceInfoPayload {
  service: ServiceName;
  domain: string;
  version: string;
  environment: string;
  apiVersion: 'v1';
  uptimeSeconds: number;
}

/** Claims-safe representation of an authenticated caller. */
export interface AuthenticatedUser {
  subject: string;
  username?: string;
  email?: string;
  name?: string;
  roles: string[];
  /** OAuth client that signed the token (Keycloak `azp` claim). */
  clientId?: string;
  /** Brand organization scope carried by brand user tokens, when configured. */
  brandOrgId?: string;
}

export type SortOrder = 'asc' | 'desc';

export * from './domains.js';
