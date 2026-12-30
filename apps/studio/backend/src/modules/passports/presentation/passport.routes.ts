import { Router, type Request } from 'express';

import { getPrismaClient } from '../../../infrastructure/database/client.js';
import { authenticate } from '../../../middleware/auth.js';
import { ok } from '../../../utils/http.js';
import { paginated, parsePageQuery } from '../../shared/http.js';
import { idempotencyMiddleware } from '../../shared/idempotency.js';
import * as passportService from '../application/passportService.js';

function requireUser(req: Request) {
  if (!req.user) throw new Error('authenticate middleware did not populate req.user');
  return req.user;
}

function idParam(req: Request, name = 'id'): string {
  const value = req.params[name];
  if (typeof value !== 'string' || !value) throw new Error(`Missing route parameter ${name}`);
  return value;
}

export const passportRouter = Router();
passportRouter.use(authenticate);
passportRouter.use(idempotencyMiddleware(getPrismaClient()));

passportRouter.get('/me', (req, res, next) => {
  void passportService
    .getDesignerPassportMe(getPrismaClient(), requireUser(req))
    .then((passport) => ok(res, passport))
    .catch(next);
});

passportRouter.post('/me/request', (req, res, next) => {
  void passportService
    .requestDesignerPassportVerification(getPrismaClient(), requireUser(req))
    .then((passport) => ok(res, passport, 202))
    .catch(next);
});

passportRouter.get('/', (req, res, next) => {
  const page = parsePageQuery(req);
  void passportService
    .listDesignPassports(getPrismaClient(), requireUser(req), page)
    .then(({ items, total }) => ok(res, paginated(items, total, page)))
    .catch(next);
});

passportRouter.post('/designs/:designId/request', (req, res, next) => {
  void passportService
    .requestDesignPassport(getPrismaClient(), requireUser(req), idParam(req, 'designId'))
    .then((passport) => ok(res, passport, 202))
    .catch(next);
});

passportRouter.get('/:id', (req, res, next) => {
  void passportService
    .getDesignPassport(getPrismaClient(), requireUser(req), idParam(req))
    .then((passport) => ok(res, passport))
    .catch(next);
});

passportRouter.get('/:id/share', (req, res, next) => {
  void passportService
    .getDesignPassportShare(getPrismaClient(), requireUser(req), idParam(req))
    .then((share) => ok(res, share))
    .catch(next);
});
