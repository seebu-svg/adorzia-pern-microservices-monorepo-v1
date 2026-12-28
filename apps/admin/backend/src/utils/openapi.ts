import type { ServiceName } from '@adorzia/types';

export interface ServiceDescriptor {
  readonly name: ServiceName;
  readonly title: string;
  readonly description: string;
  readonly domain: string;
  readonly version: string;
  readonly apiPrefix: string;
}

const metaSchema = {
  type: 'object',
  required: ['requestId', 'timestamp'],
  properties: {
    requestId: { type: 'string', description: 'Correlation identifier for the request' },
    timestamp: { type: 'string', format: 'date-time' },
  },
} as const;

const errorResponseSchema = {
  type: 'object',
  required: ['error', 'meta'],
  properties: {
    error: {
      type: 'object',
      required: ['code', 'message'],
      properties: {
        code: { type: 'string' },
        message: { type: 'string' },
        details: {},
      },
    },
    meta: metaSchema,
  },
} as const;

function successEnvelope(dataSchema: Record<string, unknown>): Record<string, unknown> {
  return {
    type: 'object',
    required: ['data', 'meta'],
    properties: { data: dataSchema, meta: metaSchema },
  };
}

function jsonResponse(description: string, schema: Record<string, unknown>): Record<string, unknown> {
  return {
    description,
    content: { 'application/json': { schema } },
  };
}

/** Build the OpenAPI 3.1 document served at `/docs`. */
export function buildOpenApiDocument(service: ServiceDescriptor): Record<string, unknown> {
  const errorResponses = {
    '400': jsonResponse('Validation or malformed request', errorResponseSchema),
    '401': jsonResponse('Missing or invalid access token', errorResponseSchema),
    '403': jsonResponse('Authenticated but not authorized', errorResponseSchema),
    '500': jsonResponse('Unexpected server error', errorResponseSchema),
  };

  return {
    openapi: '3.1.0',
    info: {
      title: service.title,
      version: service.version,
      description: service.description,
    },
    servers: [{ url: service.apiPrefix, description: 'Direct service API prefix' }],
    tags: [
      { name: 'System', description: 'Liveness, readiness and service metadata' },
      { name: 'Auth', description: 'Token verification probe' },
    ],
    paths: {
      '/health': {
        get: {
          tags: ['System'],
          operationId: 'getHealth',
          summary: 'Liveness probe',
          responses: {
            '200': jsonResponse(
              'Service is alive',
              successEnvelope({
                type: 'object',
                required: ['status', 'service', 'uptimeSeconds'],
                properties: {
                  status: { const: 'ok' },
                  service: { type: 'string' },
                  uptimeSeconds: { type: 'number' },
                },
              }),
            ),
          },
        },
      },
      '/ready': {
        get: {
          tags: ['System'],
          operationId: 'getReadiness',
          summary: 'Readiness probe',
          description: 'Checks database, Redis, RabbitMQ and object storage connectivity.',
          responses: {
            '200': jsonResponse(
              'All dependencies are reachable',
              successEnvelope({
                type: 'object',
                required: ['status', 'service', 'checks'],
                properties: {
                  status: { const: 'ready' },
                  service: { type: 'string' },
                  checks: { type: 'object', additionalProperties: true },
                },
              }),
            ),
            '503': jsonResponse(
              'One or more dependencies are unavailable',
              successEnvelope({
                type: 'object',
                required: ['status', 'service', 'checks'],
                properties: {
                  status: { const: 'not_ready' },
                  service: { type: 'string' },
                  checks: { type: 'object', additionalProperties: true },
                },
              }),
            ),
          },
        },
      },
      '/info': {
        get: {
          tags: ['System'],
          operationId: 'getServiceInfo',
          summary: 'Service metadata',
          responses: {
            '200': jsonResponse(
              'Service identity and environment',
              successEnvelope({
                type: 'object',
                required: ['service', 'domain', 'version', 'environment', 'apiVersion'],
                properties: {
                  service: { type: 'string' },
                  domain: { type: 'string' },
                  version: { type: 'string' },
                  environment: { type: 'string' },
                  apiVersion: { const: 'v1' },
                  uptimeSeconds: { type: 'number' },
                },
              }),
            ),
          },
        },
      },
      '/auth/me': {
        get: {
          tags: ['Auth'],
          operationId: 'getCurrentUser',
          summary: 'Return the authenticated caller resolved from the bearer token',
          security: [{ bearerAuth: [] }],
          responses: {
            '200': jsonResponse(
              'Authenticated caller',
              successEnvelope({
                type: 'object',
                required: ['subject', 'roles'],
                properties: {
                  subject: { type: 'string' },
                  username: { type: 'string' },
                  email: { type: 'string' },
                  name: { type: 'string' },
                  roles: { type: 'array', items: { type: 'string' } },
                },
              }),
            ),
            '401': errorResponses['401'],
            '403': errorResponses['403'],
            '500': errorResponses['500'],
          },
        },
      },
    },
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Keycloak-issued access token for this API audience',
        },
      },
    },
  };
}
