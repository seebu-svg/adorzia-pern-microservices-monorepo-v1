import { parseWithSchema } from '@adorzia/validation';
import { Router, type Request } from 'express';
import { z } from 'zod';

import { getPrismaClient } from '../../../infrastructure/database/client.js';
import { authenticate } from '../../../middleware/auth.js';
import { ok } from '../../../utils/http.js';
import { idempotencyMiddleware } from '../../shared/idempotency.js';
import * as achievementService from '../application/achievementService.js';

const visibilitySchema = z.object({ visibility: z.enum(['private', 'public']) }).strict();

function requireUser(req: Request) {
  if (!req.user) throw new Error('authenticate middleware did not populate req.user');
  return req.user;
}

function idParam(req: Request): string {
  const value = req.params.id;
  if (typeof value !== 'string' || !value) throw new Error('Missing route parameter id');
  return value;
}

export const achievementRouter = Router();
achievementRouter.use(authenticate);
achievementRouter.use(idempotencyMiddleware(getPrismaClient()));

achievementRouter.get('/', (req, res, next) => {
  void achievementService
    .listAchievements(getPrismaClient(), requireUser(req))
    .then((achievements) => ok(res, achievements))
    .catch(next);
});

achievementRouter.patch('/:id/visibility', (req, res, next) => {
  const body = parseWithSchema(visibilitySchema, req.body);
  void achievementService
    .setAchievementVisibility(getPrismaClient(), requireUser(req), idParam(req), body.visibility)
    .then((achievement) => ok(res, achievement))
    .catch(next);
});
