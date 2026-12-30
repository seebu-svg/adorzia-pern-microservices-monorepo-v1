import { createHash } from 'node:crypto';

import type { PrismaClient } from '#prisma-client';
import type { NextFunction, Request, RequestHandler, Response } from 'express';

import { firstHeader } from './http.js';

function hashRequest(req: Request): string {
  const payload = JSON.stringify({ method: req.method, path: req.baseUrl + req.path, body: req.body });
  return createHash('sha256').update(payload).digest('hex');
}

/**
 * Replays stored responses for repeated `Idempotency-Key` requests on POST this router.
 * Mount after `authenticate` so the scope is bound to the caller's subject.
 */
export function idempotencyMiddleware(prisma: PrismaClient): RequestHandler {
  return (req: Request, res: Response, next: NextFunction): void => {
    const key = firstHeader(req, 'idempotency-key');
    if (req.method !== 'POST' || !key) {
      next();
      return;
    }
    if (key.length < 8 || key.length > 128) {
      res.status(400).json({
        error: { code: 'INVALID_IDEMPOTENCY_KEY', message: 'Idempotency-Key must be 8-128 characters' },
        meta: { requestId: req.requestId, timestamp: new Date().toISOString() },
      });
      return;
    }
    const subject = req.user?.subject ?? 'anonymous';
    const scope = `${subject}:${req.method}:${req.baseUrl}${req.path}`;
    const requestHash = hashRequest(req);

    void prisma.idempotencyRecord
      .findUnique({ where: { key_scope: { key, scope } } })
      .then((record) => {
        if (record) {
          if (record.requestHash !== requestHash) {
            res.status(422).json({
              error: {
                code: 'IDEMPOTENCY_KEY_REUSED',
                message: 'Idempotency-Key was already used with a different request body',
              },
              meta: { requestId: req.requestId, timestamp: new Date().toISOString() },
            });
            return;
          }
          res.status(record.statusCode).json(record.response);
          return;
        }

        const originalJson = res.json.bind(res);
        res.json = ((body: unknown) => {
          if (res.statusCode >= 200 && res.statusCode < 300) {
            void prisma.idempotencyRecord
              .create({
                data: {
                  key,
                  scope,
                  requestHash,
                  statusCode: res.statusCode,
                  response: body as object,
                },
              })
              .catch(() => undefined);
          }
          return originalJson(body);
        }) as Response['json'];
        next();
      })
      .catch(next);
  };
}
