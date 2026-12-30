import { parseWithSchema } from '@adorzia/validation';
import { Router, type Request } from 'express';

import { getPrismaClient } from '../../../infrastructure/database/client.js';
import { authenticate, requireRoles } from '../../../middleware/auth.js';
import { ok } from '../../../utils/http.js';
import { paginated, parsePageQuery } from '../../shared/http.js';
import { idempotencyMiddleware } from '../../shared/idempotency.js';
import * as reviewService from '../application/reviewService.js';
import * as validators from './review.validators.js';

function requireUser(req: Request) {
  if (!req.user) throw new Error('authenticate middleware did not populate req.user');
  return req.user;
}

function idParam(req: Request): string {
  const value = req.params.id;
  if (typeof value !== 'string' || !value) throw new Error('Missing route parameter id');
  return value;
}

export const publicationReviewRouter = Router();
publicationReviewRouter.use(authenticate);
publicationReviewRouter.use(requireRoles('moderator', 'admin', 'super_admin'));
publicationReviewRouter.use(idempotencyMiddleware(getPrismaClient()));

publicationReviewRouter.get('/', (req, res, next) => {
  const query = parseWithSchema(validators.listReviewTasksQuerySchema, req.query);
  const page = parsePageQuery(req);
  void reviewService
    .listReviewTasks(getPrismaClient(), page, query)
    .then(({ items, total }) => ok(res, paginated(items, total, page)))
    .catch(next);
});

publicationReviewRouter.get('/:id', (req, res, next) => {
  void reviewService
    .getReviewTask(getPrismaClient(), idParam(req))
    .then((task) => ok(res, task))
    .catch(next);
});

publicationReviewRouter.post('/:id/decision', (req, res, next) => {
  const body = parseWithSchema(validators.reviewDecisionSchema, req.body);
  void reviewService
    .decideReviewTask(getPrismaClient(), requireUser(req), idParam(req), body)
    .then((result) => ok(res, result))
    .catch(next);
});
