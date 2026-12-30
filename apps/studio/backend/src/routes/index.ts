import { timingSafeEqual } from 'node:crypto';

import type {
  DependencyCheck,
  HealthPayload,
  ReadinessPayload,
  ServiceInfoPayload,
} from '@adorzia/types';
import { Router, type Request, type RequestHandler } from 'express';
import swaggerUi from 'swagger-ui-express';

import { env } from '../config/env.js';
import { SERVICE } from '../config/service.js';
import { checkRedis } from '../infrastructure/cache/redis.js';
import { checkDatabase } from '../infrastructure/database/client.js';
import { checkRabbitMq } from '../infrastructure/messaging/rabbitmq.js';
import { checkStorage } from '../infrastructure/storage/s3.js';
import { renderMetrics } from '../middleware/metrics.js';
import { authRouter } from '../modules/auth/presentation/auth.routes.js';
import { achievementRouter } from '../modules/achievements/presentation/achievement.routes.js';
import { studioInternalRouter } from '../modules/catalog/presentation/internal.routes.js';
import { creditRouter } from '../modules/credits/presentation/credit.routes.js';
import { passportRouter } from '../modules/passports/presentation/passport.routes.js';
import { portfolioRouter } from '../modules/portfolio/presentation/portfolio.routes.js';
import { mediaRouter, profileRouter } from '../modules/profiles/presentation/profile.routes.js';
import { publicationRouter } from '../modules/publications/presentation/publication.routes.js';
import { rankRouter } from '../modules/rankings/presentation/rank.routes.js';
import { styleboxRouter, styleboxSubmissionRouter } from '../modules/styleboxes/presentation/stylebox.routes.js';
import { fail, ok } from '../utils/http.js';
import { buildOpenApiDocument } from '../utils/openapi.js';

const CHECK_TIMEOUT_MS = 3000;

async function withTimeout<TValue>(promise: Promise<TValue>, ms: number): Promise<TValue> {
  let timer: NodeJS.Timeout | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<never>((_resolve, reject) => {
        timer = setTimeout(() => reject(new Error(`Timed out after ${ms}ms`)), ms);
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

async function runCheck(probe: () => Promise<void>): Promise<DependencyCheck> {
  const startedAt = Date.now();
  try {
    await withTimeout(probe(), CHECK_TIMEOUT_MS);
    return { ok: true, latencyMs: Date.now() - startedAt };
  } catch (error) {
    return {
      ok: false,
      latencyMs: Date.now() - startedAt,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

function isPrivateAddress(ip: string | undefined): boolean {
  if (!ip) return false;
  const normalized = ip.replace(/^::ffff:/, '');
  if (normalized === '::1' || normalized.startsWith('127.') || normalized.startsWith('10.')) {
    return true;
  }
  if (normalized.startsWith('192.168.')) return true;
  const match = /^172\.(\d+)\./.exec(normalized);
  if (match?.[1]) {
    const octet = Number(match[1]);
    return octet >= 16 && octet <= 31;
  }
  return false;
}

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

interface MetricsAuthorization {
  allowed: boolean;
  status?: number;
  code?: string;
  message?: string;
}

/** Metrics are open locally, restricted to private networks or a token in production. */
function authorizeMetrics(req: Request): MetricsAuthorization {
  if (env.NODE_ENV !== 'production') return { allowed: true };

  if (env.METRICS_TOKEN) {
    const bearer = /^Bearer\s+(.+)$/i.exec(req.headers.authorization ?? '')?.[1]?.trim();
    const header = req.headers['x-metrics-token'];
    const headerToken = Array.isArray(header) ? header[0] : header;
    const provided = bearer ?? headerToken;
    if (provided && safeEqual(provided, env.METRICS_TOKEN)) return { allowed: true };
    return {
      allowed: false,
      status: 401,
      code: 'UNAUTHORIZED',
      message: 'A valid metrics token is required',
    };
  }

  if (isPrivateAddress(req.ip)) return { allowed: true };
  return {
    allowed: false,
    status: 403,
    code: 'FORBIDDEN',
    message: 'Metrics are restricted to internal networks',
  };
}

export function createRoutes(): Router {
  const router = Router();
  const startedAt = Date.now();
  const uptimeSeconds = (): number => Math.round((Date.now() - startedAt) / 1000);

  const healthHandler: RequestHandler = (_req, res) => {
    const payload: HealthPayload = {
      status: 'ok',
      service: SERVICE.name,
      uptimeSeconds: uptimeSeconds(),
    };
    ok(res, payload);
  };

  const readyHandler: RequestHandler = (_req, res, next) => {
    void (async () => {
      const [database, redis, rabbitmq, storage] = await Promise.all([
        runCheck(checkDatabase),
        runCheck(checkRedis),
        runCheck(checkRabbitMq),
        runCheck(checkStorage),
      ]);
      const checks = { database, redis, rabbitmq, storage };
      const ready = Object.values(checks).every((check) => check.ok);
      const payload: ReadinessPayload = {
        status: ready ? 'ready' : 'not_ready',
        service: SERVICE.name,
        checks,
      };
      ok(res, payload, ready ? 200 : 503);
    })().catch(next);
  };

  const infoHandler: RequestHandler = (req, res) => {
    const forwardedHost = req.headers['x-forwarded-host'];
    const requestHost = Array.isArray(forwardedHost) ? forwardedHost[0] : forwardedHost ?? req.headers.host;
    const payload: ServiceInfoPayload = {
      service: SERVICE.name,
      domain: requestHost?.split(',')[0]?.trim() || SERVICE.domain,
      version: SERVICE.version,
      environment: env.NODE_ENV,
      apiVersion: 'v1',
      uptimeSeconds: uptimeSeconds(),
    };
    ok(res, payload);
  };

  const metricsHandler: RequestHandler = (req, res, next) => {
    const authorization = authorizeMetrics(req);
    if (!authorization.allowed) {
      fail(
        res,
        authorization.status ?? 403,
        authorization.code ?? 'FORBIDDEN',
        authorization.message ?? 'Metrics access denied',
      );
      return;
    }

    renderMetrics()
      .then(({ contentType, body }) => {
        res.setHeader('Content-Type', contentType);
        res.setHeader('Cache-Control', 'no-store');
        res.status(200).send(body);
      })
      .catch(next);
  };

  // Operational probes (direct service paths plus gateway-friendly aliases).
  router.get('/health', healthHandler);
  router.get('/ready', readyHandler);
  router.get(`${SERVICE.apiPrefix}/health`, healthHandler);
  router.get(`${SERVICE.apiPrefix}/ready`, readyHandler);
  router.get('/metrics', metricsHandler);

  // Versioned API surface.
  router.get(`${SERVICE.apiPrefix}/info`, infoHandler);
  router.use(`${SERVICE.apiPrefix}/auth`, authRouter);
  router.use(`${SERVICE.apiPrefix}/profile`, profileRouter);
  router.use(`${SERVICE.apiPrefix}/media`, mediaRouter);
  router.use(`${SERVICE.apiPrefix}/portfolio`, portfolioRouter);
  router.use(`${SERVICE.apiPrefix}/publications`, publicationRouter);
  router.use(`${SERVICE.apiPrefix}/credits`, creditRouter);
  router.use(`${SERVICE.apiPrefix}/passports`, passportRouter);
  router.use(`${SERVICE.apiPrefix}/styleboxes`, styleboxRouter);
  router.use(`${SERVICE.apiPrefix}/stylebox-submissions`, styleboxSubmissionRouter);
  router.use(`${SERVICE.apiPrefix}/rankings`, rankRouter);
  router.use(`${SERVICE.apiPrefix}/achievements`, achievementRouter);

  // Service-to-service internal API (not exposed by the edge gateway).
  router.use('/internal/v1', studioInternalRouter);

  // OpenAPI document + Swagger UI.
  const openApiDocument = buildOpenApiDocument(SERVICE);
  router.get('/docs/openapi.json', (_req, res) => {
    res.json(openApiDocument);
  });
  router.use(
    '/docs',
    ...swaggerUi.serve,
    swaggerUi.setup(openApiDocument, {
      customSiteTitle: `${SERVICE.title} Documentation`,
    }),
  );

  return router;
}
