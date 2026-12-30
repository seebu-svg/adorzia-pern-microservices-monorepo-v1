import { parseWithSchema } from '@adorzia/validation';
import { Router, type Request } from 'express';

import { getPrismaClient } from '../../../infrastructure/database/client.js';
import { authenticate, requireRoles } from '../../../middleware/auth.js';
import { ok } from '../../../utils/http.js';
import { paginated, parsePageQuery } from '../../shared/http.js';
import { idempotencyMiddleware } from '../../shared/idempotency.js';
import * as awardService from '../application/awardService.js';
import * as validators from './award.validators.js';

function requireUser(req: Request) {
  if (!req.user) throw new Error('authenticate middleware did not populate req.user');
  return req.user;
}

function param(req: Request, name: string): string {
  const value = req.params[name];
  if (typeof value !== 'string' || !value) throw new Error(`Missing route parameter ${name}`);
  return value;
}

export const awardRouter = Router();
awardRouter.use(authenticate);
awardRouter.use(requireRoles('editor', 'admin', 'super_admin'));
awardRouter.use(idempotencyMiddleware(getPrismaClient()));

awardRouter.get('/', (req, res, next) => {
  const query = parseWithSchema(validators.listAwardsQuerySchema, req.query);
  const page = parsePageQuery(req);
  void awardService
    .listAwards(getPrismaClient(), page, query)
    .then(({ items, total }) => ok(res, paginated(items, total, page)))
    .catch(next);
});

awardRouter.post('/', (req, res, next) => {
  const body = parseWithSchema(validators.createAwardSchema, req.body);
  void awardService
    .createAward(getPrismaClient(), requireUser(req), body)
    .then((award) => ok(res, award, 201))
    .catch(next);
});

awardRouter.get('/:id', (req, res, next) => {
  void awardService
    .getAward(getPrismaClient(), param(req, 'id'))
    .then((award) => ok(res, award))
    .catch(next);
});

awardRouter.post('/:id/grants', (req, res, next) => {
  const body = parseWithSchema(validators.grantAwardSchema, req.body);
  void awardService
    .grantAward(getPrismaClient(), requireUser(req), param(req, 'id'), body)
    .then((grant) => ok(res, grant, 201))
    .catch(next);
});

awardRouter.post('/:id/grants/:grantId/revoke', (req, res, next) => {
  void awardService
    .revokeAwardGrant(
      getPrismaClient(),
      requireUser(req),
      param(req, 'id'),
      param(req, 'grantId'),
    )
    .then((grant) => ok(res, grant))
    .catch(next);
});
