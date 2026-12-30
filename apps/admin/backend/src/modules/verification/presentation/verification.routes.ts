import { parseWithSchema } from '@adorzia/validation';
import { Router, type Request } from 'express';

import { getPrismaClient } from '../../../infrastructure/database/client.js';
import { authenticate, requireRoles } from '../../../middleware/auth.js';
import { ok } from '../../../utils/http.js';
import { paginated, parsePageQuery } from '../../shared/http.js';
import { idempotencyMiddleware } from '../../shared/idempotency.js';
import * as verificationService from '../application/verificationService.js';
import * as validators from './verification.validators.js';

function requireUser(req: Request) {
  if (!req.user) throw new Error('authenticate middleware did not populate req.user');
  return req.user;
}

function idParam(req: Request): string {
  const value = req.params.id;
  if (typeof value !== 'string' || !value) throw new Error('Missing route parameter id');
  return value;
}

export const verificationRouter = Router();
verificationRouter.use(authenticate);
verificationRouter.use(requireRoles('moderator', 'admin', 'super_admin'));
verificationRouter.use(idempotencyMiddleware(getPrismaClient()));

verificationRouter.get('/', (req, res, next) => {
  const query = parseWithSchema(validators.listVerificationCasesQuerySchema, req.query);
  const page = parsePageQuery(req);
  void verificationService
    .listVerificationCases(getPrismaClient(), page, query)
    .then(({ items, total }) => ok(res, paginated(items, total, page)))
    .catch(next);
});

verificationRouter.get('/:id', (req, res, next) => {
  void verificationService
    .getVerificationCase(getPrismaClient(), idParam(req))
    .then((verificationCase) => ok(res, verificationCase))
    .catch(next);
});

verificationRouter.post('/:id/decision', (req, res, next) => {
  const body = parseWithSchema(validators.verificationDecisionSchema, req.body);
  void verificationService
    .decideVerificationCase(getPrismaClient(), requireUser(req), idParam(req), body)
    .then((result) => ok(res, result))
    .catch(next);
});
