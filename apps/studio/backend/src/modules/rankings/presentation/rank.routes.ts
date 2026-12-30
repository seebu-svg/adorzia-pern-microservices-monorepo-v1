import { parseWithSchema } from '@adorzia/validation';
import { Router, type Request } from 'express';
import { z } from 'zod';

import { getPrismaClient } from '../../../infrastructure/database/client.js';
import { authenticate } from '../../../middleware/auth.js';
import { ok } from '../../../utils/http.js';
import { paginated, parsePageQuery } from '../../shared/http.js';
import { idempotencyMiddleware } from '../../shared/idempotency.js';
import * as rankService from '../application/rankService.js';

const rankOptInSchema = z.object({ publicRankOptIn: z.boolean() }).strict();

function requireUser(req: Request) {
  if (!req.user) throw new Error('authenticate middleware did not populate req.user');
  return req.user;
}

export const rankRouter = Router();
rankRouter.use(authenticate);
rankRouter.use(idempotencyMiddleware(getPrismaClient()));

rankRouter.get('/me', (req, res, next) => {
  void rankService
    .getMyRank(getPrismaClient(), requireUser(req))
    .then((rank) => ok(res, rank))
    .catch(next);
});

rankRouter.patch('/me', (req, res, next) => {
  const body = parseWithSchema(rankOptInSchema, req.body);
  void rankService
    .setRankOptIn(getPrismaClient(), requireUser(req), body.publicRankOptIn)
    .then((rank) => ok(res, rank))
    .catch(next);
});

rankRouter.get('/leaderboard', (req, res, next) => {
  const page = parsePageQuery(req);
  void rankService
    .getLeaderboard(getPrismaClient(), page)
    .then(({ items, total }) => ok(res, paginated(items, total, page)))
    .catch(next);
});
