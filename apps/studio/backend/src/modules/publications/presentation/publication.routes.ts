import { parseWithSchema } from '@adorzia/validation';
import { Router, type Request } from 'express';

import { getPrismaClient } from '../../../infrastructure/database/client.js';
import { authenticate } from '../../../middleware/auth.js';
import { ok } from '../../../utils/http.js';
import { paginated, parsePageQuery } from '../../shared/http.js';
import { idempotencyMiddleware } from '../../shared/idempotency.js';
import * as publicationService from '../application/publicationService.js';
import * as validators from './publication.validators.js';

function requireUser(req: Request) {
  if (!req.user) throw new Error('authenticate middleware did not populate req.user');
  return req.user;
}

function idParam(req: Request, name = 'id'): string {
  const value = req.params[name];
  if (typeof value !== 'string' || !value) throw new Error(`Missing route parameter ${name}`);
  return value;
}

export const publicationRouter = Router();
publicationRouter.use(authenticate);
publicationRouter.use(idempotencyMiddleware(getPrismaClient()));

publicationRouter.get('/', (req, res, next) => {
  const query = parseWithSchema(validators.listPublicationsQuerySchema, req.query);
  const page = parsePageQuery(req);
  void publicationService
    .listPublications(getPrismaClient(), requireUser(req), page, { status: query.status })
    .then(({ items, total }) => ok(res, paginated(items, total, page)))
    .catch(next);
});

publicationRouter.post('/', (req, res, next) => {
  const body = parseWithSchema(validators.createPublicationSchema, req.body);
  void publicationService
    .createPublication(getPrismaClient(), requireUser(req), body)
    .then((publication) => ok(res, publication, 201))
    .catch(next);
});

publicationRouter.get('/:id', (req, res, next) => {
  void publicationService
    .getPublication(getPrismaClient(), requireUser(req), idParam(req))
    .then((publication) => ok(res, publication))
    .catch(next);
});

publicationRouter.patch('/:id', (req, res, next) => {
  const body = parseWithSchema(validators.updatePublicationSchema, req.body);
  void publicationService
    .updatePublication(getPrismaClient(), requireUser(req), idParam(req), body, req)
    .then((publication) => ok(res, publication))
    .catch(next);
});

publicationRouter.post('/:id/submit', (req, res, next) => {
  void publicationService
    .submitPublication(getPrismaClient(), requireUser(req), idParam(req))
    .then((publication) => ok(res, publication))
    .catch(next);
});

publicationRouter.post('/:id/withdraw', (req, res, next) => {
  void publicationService
    .withdrawPublication(getPrismaClient(), requireUser(req), idParam(req))
    .then((publication) => ok(res, publication))
    .catch(next);
});

publicationRouter.post('/:id/unpublish', (req, res, next) => {
  void publicationService
    .unpublishPublication(getPrismaClient(), requireUser(req), idParam(req))
    .then((publication) => ok(res, publication))
    .catch(next);
});

publicationRouter.post('/:id/schedule', (req, res, next) => {
  const body = parseWithSchema(validators.schedulePublicationSchema, req.body);
  void publicationService
    .schedulePublication(getPrismaClient(), requireUser(req), idParam(req), body.scheduledFor)
    .then((publication) => ok(res, publication))
    .catch(next);
});

publicationRouter.get('/:id/history', (req, res, next) => {
  parseWithSchema(validators.historyQuerySchema, req.query);
  void publicationService
    .getPublicationHistory(getPrismaClient(), requireUser(req), idParam(req))
    .then((history) => ok(res, history))
    .catch(next);
});
