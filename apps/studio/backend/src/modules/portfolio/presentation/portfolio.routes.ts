import { parseWithSchema } from '@adorzia/validation';
import { Router, type Request } from 'express';

import { getPrismaClient } from '../../../infrastructure/database/client.js';
import { authenticate } from '../../../middleware/auth.js';
import { ok } from '../../../utils/http.js';
import { paginated, parsePageQuery } from '../../shared/http.js';
import { idempotencyMiddleware } from '../../shared/idempotency.js';
import * as portfolioService from '../application/portfolioService.js';
import * as validators from './portfolio.validators.js';

function requireUser(req: Request) {
  if (!req.user) throw new Error('authenticate middleware did not populate req.user');
  return req.user;
}

function idParam(req: Request, name = 'id'): string {
  const value = req.params[name];
  if (typeof value !== 'string' || !value) throw new Error(`Missing route parameter ${name}`);
  return value;
}

export const portfolioRouter = Router();
portfolioRouter.use(authenticate);
portfolioRouter.use(idempotencyMiddleware(getPrismaClient()));

// --- Designs ---------------------------------------------------------------

portfolioRouter.get('/designs', (req, res, next) => {
  const query = parseWithSchema(validators.listDesignsQuerySchema, req.query);
  const page = parsePageQuery(req);
  void portfolioService
    .listDesigns(getPrismaClient(), requireUser(req), page, {
      visibility: query.visibility,
      archived: query.archived === undefined ? undefined : query.archived === 'true',
    })
    .then(({ items, total }) => ok(res, paginated(items, total, page)))
    .catch(next);
});

portfolioRouter.post('/designs', (req, res, next) => {
  const body = parseWithSchema(validators.createDesignSchema, req.body);
  void portfolioService
    .createDesign(getPrismaClient(), requireUser(req), body)
    .then((design) => ok(res, design, 201))
    .catch(next);
});

portfolioRouter.get('/designs/:id', (req, res, next) => {
  void portfolioService
    .getDesign(getPrismaClient(), requireUser(req), idParam(req))
    .then((design) => ok(res, design))
    .catch(next);
});

portfolioRouter.patch('/designs/:id', (req, res, next) => {
  const body = parseWithSchema(validators.updateDesignSchema, req.body);
  void portfolioService
    .updateDesign(getPrismaClient(), requireUser(req), idParam(req), body, req)
    .then((design) => ok(res, design))
    .catch(next);
});

portfolioRouter.delete('/designs/:id', (req, res, next) => {
  void portfolioService
    .deleteDesign(getPrismaClient(), requireUser(req), idParam(req))
    .then(() => ok(res, { deleted: true }))
    .catch(next);
});

portfolioRouter.put('/designs/:id/visibility', (req, res, next) => {
  const body = parseWithSchema(validators.designVisibilitySchema, req.body);
  void portfolioService
    .setDesignVisibility(
      getPrismaClient(),
      requireUser(req),
      idParam(req),
      body.visibility,
      req,
      body.contentVersion,
    )
    .then((design) => ok(res, design))
    .catch(next);
});

portfolioRouter.put('/designs/:id/archive', (req, res, next) => {
  const body = parseWithSchema(validators.archiveDesignSchema, req.body ?? {});
  void portfolioService
    .archiveDesign(getPrismaClient(), requireUser(req), idParam(req), body.reason)
    .then((design) => ok(res, design))
    .catch(next);
});

// --- Collections -----------------------------------------------------------

portfolioRouter.get('/collections', (req, res, next) => {
  const page = parsePageQuery(req);
  void portfolioService
    .listCollections(getPrismaClient(), requireUser(req), page)
    .then(({ items, total }) => ok(res, paginated(items, total, page)))
    .catch(next);
});

portfolioRouter.post('/collections', (req, res, next) => {
  const body = parseWithSchema(validators.createCollectionSchema, req.body);
  void portfolioService
    .createCollection(getPrismaClient(), requireUser(req), body)
    .then((collection) => ok(res, collection, 201))
    .catch(next);
});

portfolioRouter.get('/collections/:id', (req, res, next) => {
  void portfolioService
    .getCollection(getPrismaClient(), requireUser(req), idParam(req))
    .then((collection) => ok(res, collection))
    .catch(next);
});

portfolioRouter.patch('/collections/:id', (req, res, next) => {
  const body = parseWithSchema(validators.updateCollectionSchema, req.body);
  void portfolioService
    .updateCollection(getPrismaClient(), requireUser(req), idParam(req), body, req)
    .then((collection) => ok(res, collection))
    .catch(next);
});

portfolioRouter.put('/collections/:id/designs', (req, res, next) => {
  const body = parseWithSchema(validators.setCollectionDesignsSchema, req.body);
  void portfolioService
    .setCollectionDesigns(
      getPrismaClient(),
      requireUser(req),
      idParam(req),
      body.designIds,
      req,
      body.contentVersion,
    )
    .then((collection) => ok(res, collection))
    .catch(next);
});

portfolioRouter.delete('/collections/:id', (req, res, next) => {
  void portfolioService
    .deleteCollection(getPrismaClient(), requireUser(req), idParam(req))
    .then(() => ok(res, { deleted: true }))
    .catch(next);
});
