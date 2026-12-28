import { randomUUID } from 'node:crypto';

import type { NextFunction, Request, Response } from 'express';

import { logger } from '../infrastructure/logger.js';

const REQUEST_ID_PATTERN = /^[A-Za-z0-9._-]{1,128}$/;
const QUIET_PATHS = new Set([
  '/health',
  '/ready',
  '/metrics',
  '/api/v1/health',
  '/api/v1/ready',
]);

function resolveRequestId(incoming: string | string[] | undefined): string {
  const value = Array.isArray(incoming) ? incoming[0] : incoming;
  if (value && REQUEST_ID_PATTERN.test(value)) return value;
  return randomUUID();
}

/** Assigns a correlation id (honoring a valid `X-Request-ID`) to the request and response. */
export function attachRequestId(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  const requestId = resolveRequestId(req.headers['x-request-id']);
  req.requestId = requestId;
  res.locals.requestId = requestId;
  res.setHeader('X-Request-ID', requestId);
  next();
}

/** Emits one structured access log line per completed request. */
export function requestLogger(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  const startedAt = process.hrtime.bigint();
  let logged = false;

  const log = (): void => {
    if (logged) return;
    logged = true;
    const durationMs = Number(process.hrtime.bigint() - startedAt) / 1e6;
    const path = req.originalUrl.split('?')[0] ?? req.path;
    const quiet = QUIET_PATHS.has(path);
    logger[quiet ? 'debug' : 'info'](
      {
        requestId: req.requestId,
        method: req.method,
        path,
        statusCode: res.statusCode,
        durationMs: Math.round(durationMs * 100) / 100,
      },
      'request completed',
    );
  };

  res.on('finish', log);
  res.on('close', log);
  next();
}
