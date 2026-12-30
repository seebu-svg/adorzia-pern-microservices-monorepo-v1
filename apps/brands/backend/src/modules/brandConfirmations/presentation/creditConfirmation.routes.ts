import { parseWithSchema } from '@adorzia/validation';
import { Router, type Request } from 'express';

import { getPrismaClient } from '../../../infrastructure/database/client.js';
import { authenticate, requireRoles } from '../../../middleware/auth.js';
import { HttpError, ok } from '../../../utils/http.js';
import { paginated, parsePageQuery } from '../../shared/http.js';
import { idempotencyMiddleware } from '../../shared/idempotency.js';
import * as creditConfirmationService from '../application/creditConfirmationService.js';
import * as validators from './creditConfirmation.validators.js';

function requireBrandScope(req: Request) {
  if (!req.user) throw new Error('authenticate middleware did not populate req.user');
  const brandOrgId = req.user.brandOrgId;
  if (!brandOrgId) {
    throw new HttpError(403, 'BRAND_ORG_REQUIRED', 'A brand organization scope is required');
  }
  return { user: req.user, brandOrgId };
}

function idParam(req: Request): string {
  const value = req.params.id;
  if (typeof value !== 'string' || !value) throw new Error('Missing route parameter id');
  return value;
}

export const creditConfirmationRouter = Router();
creditConfirmationRouter.use(authenticate);
creditConfirmationRouter.use(requireRoles('brand'));
creditConfirmationRouter.use(idempotencyMiddleware(getPrismaClient()));

creditConfirmationRouter.get('/', (req, res, next) => {
  const { brandOrgId } = requireBrandScope(req);
  const query = parseWithSchema(validators.listCreditConfirmationsQuerySchema, req.query);
  const page = parsePageQuery(req);
  void creditConfirmationService
    .listCreditConfirmations(getPrismaClient(), brandOrgId, page, query)
    .then(({ items, total }) => ok(res, paginated(items, total, page)))
    .catch(next);
});

creditConfirmationRouter.get('/:id', (req, res, next) => {
  const { brandOrgId } = requireBrandScope(req);
  void creditConfirmationService
    .getCreditConfirmation(getPrismaClient(), brandOrgId, idParam(req))
    .then((request) => ok(res, request))
    .catch(next);
});

creditConfirmationRouter.post('/:id/decision', (req, res, next) => {
  const { user, brandOrgId } = requireBrandScope(req);
  const body = parseWithSchema(validators.creditConfirmationDecisionSchema, req.body);
  void creditConfirmationService
    .decideCreditConfirmation(getPrismaClient(), user, brandOrgId, idParam(req), body)
    .then((result) => ok(res, result))
    .catch(next);
});
