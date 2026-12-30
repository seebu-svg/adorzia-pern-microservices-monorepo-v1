import { parseWithSchema } from '@adorzia/validation';
import { Router, type Request } from 'express';

import { getPrismaClient } from '../../../infrastructure/database/client.js';
import { authenticate } from '../../../middleware/auth.js';
import { ok } from '../../../utils/http.js';
import { idempotencyMiddleware } from '../../shared/idempotency.js';
import * as attributionReportService from '../application/attributionReportService.js';
import * as validators from './report.validators.js';

function requireUser(req: Request) {
  if (!req.user) throw new Error('authenticate middleware did not populate req.user');
  return req.user;
}

export const attributionReportRouter = Router();

attributionReportRouter.post(
  '/',
  authenticate,
  idempotencyMiddleware(getPrismaClient()),
  (req, res, next) => {
    const body = parseWithSchema(validators.createAttributionReportSchema, req.body);
    void attributionReportService
      .createAttributionReport(getPrismaClient(), requireUser(req), body)
      .then((report) =>
        ok(
          res,
          {
            id: report.id,
            status: report.status,
            targetType: report.targetType,
            targetId: report.targetId,
            createdAt: report.createdAt,
          },
          201,
        ),
      )
      .catch(next);
  },
);
