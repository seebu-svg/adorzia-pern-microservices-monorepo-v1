import { parseWithSchema } from '@adorzia/validation';
import { Router, type Request } from 'express';

import { getPrismaClient } from '../../../infrastructure/database/client.js';
import { authenticate } from '../../../middleware/auth.js';
import { ok } from '../../../utils/http.js';
import { paginated, parsePageQuery } from '../../shared/http.js';
import { idempotencyMiddleware } from '../../shared/idempotency.js';
import * as creditService from '../application/creditService.js';
import * as validators from './credit.validators.js';

function requireUser(req: Request) {
  if (!req.user) throw new Error('authenticate middleware did not populate req.user');
  return req.user;
}

function idParam(req: Request): string {
  const value = req.params.id;
  if (typeof value !== 'string' || !value) throw new Error('Missing route parameter id');
  return value;
}

export const creditRouter = Router();
creditRouter.use(authenticate);
creditRouter.use(idempotencyMiddleware(getPrismaClient()));

creditRouter.get('/', (req, res, next) => {
  const query = parseWithSchema(validators.listCreditsQuerySchema, req.query);
  const page = parsePageQuery(req);
  void creditService
    .listCredits(getPrismaClient(), requireUser(req), page, { status: query.status })
    .then(({ items, total }) => ok(res, paginated(items, total, page)))
    .catch(next);
});

creditRouter.post('/', (req, res, next) => {
  const body = parseWithSchema(validators.createCreditSchema, req.body);
  void creditService
    .createCredit(getPrismaClient(), requireUser(req), body)
    .then((credit) => ok(res, credit, 201))
    .catch(next);
});

creditRouter.get('/:id', (req, res, next) => {
  void creditService
    .getCredit(getPrismaClient(), requireUser(req), idParam(req))
    .then((credit) => ok(res, credit))
    .catch(next);
});

creditRouter.patch('/:id', (req, res, next) => {
  const body = parseWithSchema(validators.updateCreditSchema, req.body);
  void creditService
    .updateCredit(getPrismaClient(), requireUser(req), idParam(req), body)
    .then((credit) => ok(res, credit))
    .catch(next);
});

creditRouter.post('/:id/submit', (req, res, next) => {
  parseWithSchema(validators.submitCreditSchema, req.body ?? {});
  void creditService
    .submitCredit(getPrismaClient(), requireUser(req), idParam(req))
    .then((credit) => ok(res, credit))
    .catch(next);
});

creditRouter.post('/:id/dispute', (req, res, next) => {
  const body = parseWithSchema(validators.disputeCreditSchema, req.body);
  void creditService
    .disputeCredit(getPrismaClient(), requireUser(req), idParam(req), body.reason, body.note)
    .then((credit) => ok(res, credit))
    .catch(next);
});

creditRouter.post('/:id/withdraw', (req, res, next) => {
  void creditService
    .withdrawCredit(getPrismaClient(), requireUser(req), idParam(req))
    .then((credit) => ok(res, credit))
    .catch(next);
});
