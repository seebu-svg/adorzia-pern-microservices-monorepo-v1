import { parseWithSchema } from '@adorzia/validation';
import { Router, type Request } from 'express';

import { getPrismaClient } from '../../../infrastructure/database/client.js';
import { authenticate, requireRoles } from '../../../middleware/auth.js';
import { ok } from '../../../utils/http.js';
import { paginated, parsePageQuery } from '../../shared/http.js';
import { idempotencyMiddleware } from '../../shared/idempotency.js';
import * as featureService from '../application/featureService.js';
import * as validators from './feature.validators.js';

function requireUser(req: Request) {
  if (!req.user) throw new Error('authenticate middleware did not populate req.user');
  return req.user;
}

function idParam(req: Request): string {
  const value = req.params.id;
  if (typeof value !== 'string' || !value) throw new Error('Missing route parameter id');
  return value;
}

export const featureRouter = Router();
featureRouter.use(authenticate);
featureRouter.use(requireRoles('editor', 'admin', 'super_admin'));
featureRouter.use(idempotencyMiddleware(getPrismaClient()));

featureRouter.get('/', (req, res, next) => {
  const query = parseWithSchema(validators.listFeaturesQuerySchema, req.query);
  const page = parsePageQuery(req);
  void featureService
    .listFeatures(getPrismaClient(), page, query)
    .then(({ items, total }) => ok(res, paginated(items, total, page)))
    .catch(next);
});

featureRouter.post('/', (req, res, next) => {
  const body = parseWithSchema(validators.createFeatureSchema, req.body);
  void featureService
    .createFeature(getPrismaClient(), requireUser(req), body)
    .then((feature) => ok(res, feature, 201))
    .catch(next);
});

featureRouter.get('/:id', (req, res, next) => {
  void featureService
    .getFeature(getPrismaClient(), idParam(req))
    .then((feature) => ok(res, feature))
    .catch(next);
});

featureRouter.post('/:id/publish', (req, res, next) => {
  void featureService
    .publishFeature(getPrismaClient(), idParam(req))
    .then((feature) => ok(res, feature))
    .catch(next);
});

featureRouter.post('/:id/unpublish', (req, res, next) => {
  void featureService
    .unpublishFeature(getPrismaClient(), idParam(req))
    .then((feature) => ok(res, feature))
    .catch(next);
});
