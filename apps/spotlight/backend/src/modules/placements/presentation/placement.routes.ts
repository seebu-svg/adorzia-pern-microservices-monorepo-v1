import { parseWithSchema } from '@adorzia/validation';
import { Router, type Request } from 'express';

import { getPrismaClient } from '../../../infrastructure/database/client.js';
import { authenticate, requireRoles } from '../../../middleware/auth.js';
import { ok } from '../../../utils/http.js';
import { paginated, parsePageQuery } from '../../shared/http.js';
import { idempotencyMiddleware } from '../../shared/idempotency.js';
import * as placementService from '../application/placementService.js';
import * as validators from './placement.validators.js';

function requireUser(req: Request) {
  if (!req.user) throw new Error('authenticate middleware did not populate req.user');
  return req.user;
}

export const placementRouter = Router();
placementRouter.use(authenticate);
placementRouter.use(requireRoles('editor', 'admin', 'super_admin'));
placementRouter.use(idempotencyMiddleware(getPrismaClient()));

placementRouter.get('/', (req, res, next) => {
  const page = parsePageQuery(req);
  void placementService
    .listDesignerOfMonth(getPrismaClient(), page)
    .then(({ items, total }) => ok(res, paginated(items, total, page)))
    .catch(next);
});

placementRouter.post('/', (req, res, next) => {
  const body = parseWithSchema(validators.selectDesignerOfMonthSchema, req.body);
  void placementService
    .selectDesignerOfMonth(getPrismaClient(), requireUser(req), body)
    .then((placement) => ok(res, placement, 201))
    .catch(next);
});
