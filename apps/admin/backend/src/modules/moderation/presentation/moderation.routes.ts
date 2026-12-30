import { parseWithSchema } from '@adorzia/validation';
import { Router, type Request } from 'express';

import { getPrismaClient } from '../../../infrastructure/database/client.js';
import { authenticate, requireRoles } from '../../../middleware/auth.js';
import { ok } from '../../../utils/http.js';
import { paginated, parsePageQuery } from '../../shared/http.js';
import { idempotencyMiddleware } from '../../shared/idempotency.js';
import * as moderationService from '../application/moderationService.js';
import * as validators from './moderation.validators.js';

function requireUser(req: Request) {
  if (!req.user) throw new Error('authenticate middleware did not populate req.user');
  return req.user;
}

export const moderationRouter = Router();
moderationRouter.use(authenticate);
moderationRouter.use(requireRoles('moderator', 'admin', 'super_admin'));
moderationRouter.use(idempotencyMiddleware(getPrismaClient()));

moderationRouter.get('/takedowns', (req, res, next) => {
  const page = parsePageQuery(req);
  void moderationService
    .listTakedowns(getPrismaClient(), page)
    .then(({ items, total }) => ok(res, paginated(items, total, page)))
    .catch(next);
});

moderationRouter.post('/takedowns', (req, res, next) => {
  const body = parseWithSchema(validators.takedownSchema, req.body);
  void moderationService
    .orderTakedown(getPrismaClient(), requireUser(req), body)
    .then((result) => ok(res, result, 201))
    .catch(next);
});
