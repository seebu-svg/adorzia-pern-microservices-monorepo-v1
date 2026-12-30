import { parseWithSchema } from '@adorzia/validation';
import { Router, type Request } from 'express';

import { getPrismaClient } from '../../../infrastructure/database/client.js';
import { authenticate } from '../../../middleware/auth.js';
import { ok } from '../../../utils/http.js';
import { paginated, parsePageQuery } from '../../shared/http.js';
import { idempotencyMiddleware } from '../../shared/idempotency.js';
import * as styleboxService from '../application/styleboxService.js';
import * as validators from './stylebox.validators.js';

function requireUser(req: Request) {
  if (!req.user) throw new Error('authenticate middleware did not populate req.user');
  return req.user;
}

function param(req: Request, name: string): string {
  const value = req.params[name];
  if (typeof value !== 'string' || !value) throw new Error(`Missing route parameter ${name}`);
  return value;
}

export const styleboxRouter = Router();
styleboxRouter.use(authenticate);
styleboxRouter.use(idempotencyMiddleware(getPrismaClient()));

styleboxRouter.get('/', (req, res, next) => {
  const page = parsePageQuery(req);
  void styleboxService
    .listStyleBoxes(getPrismaClient(), requireUser(req), page)
    .then(({ items, total }) => ok(res, paginated(items, total, page)))
    .catch(next);
});

styleboxRouter.get('/:slug', (req, res, next) => {
  void styleboxService
    .getStyleBox(getPrismaClient(), requireUser(req), param(req, 'slug'))
    .then((stylebox) => ok(res, stylebox))
    .catch(next);
});

styleboxRouter.get('/:id/submissions', (req, res, next) => {
  void styleboxService
    .listMySubmissions(getPrismaClient(), requireUser(req), param(req, 'id'))
    .then((submissions) => ok(res, submissions))
    .catch(next);
});

styleboxRouter.post('/:id/submissions', (req, res, next) => {
  const body = parseWithSchema(validators.createStyleboxSubmissionSchema, req.body ?? {});
  void styleboxService
    .createStyleboxSubmission(getPrismaClient(), requireUser(req), param(req, 'id'), body)
    .then((submission) => ok(res, submission, 201))
    .catch(next);
});

export const styleboxSubmissionRouter = Router();
styleboxSubmissionRouter.use(authenticate);
styleboxSubmissionRouter.use(idempotencyMiddleware(getPrismaClient()));

styleboxSubmissionRouter.post('/:id/submit', (req, res, next) => {
  parseWithSchema(validators.submitStyleboxSubmissionSchema, req.body ?? {});
  void styleboxService
    .submitStyleboxSubmission(getPrismaClient(), requireUser(req), param(req, 'id'))
    .then((submission) => ok(res, submission))
    .catch(next);
});
