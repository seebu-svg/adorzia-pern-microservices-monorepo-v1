import { z } from 'zod';
import { parseWithSchema } from '@adorzia/validation';
import { Router } from 'express';

import { getPrismaClient } from '../../../infrastructure/database/client.js';
import { authenticate, requireRoles } from '../../../middleware/auth.js';
import { ok } from '../../../utils/http.js';
import { paginated, parsePageQuery } from '../../shared/http.js';
import * as auditService from '../application/auditService.js';

const listAuditQuerySchema = z.object({
  entityType: z.string().min(1).max(100).optional(),
  entityId: z.string().min(1).max(128).optional(),
});

export const auditRouter = Router();
auditRouter.use(authenticate);
auditRouter.use(requireRoles('moderator', 'admin', 'super_admin'));

auditRouter.get('/', (req, res, next) => {
  const query = parseWithSchema(listAuditQuerySchema, req.query);
  const page = parsePageQuery(req);
  void auditService
    .listAuditLog(getPrismaClient(), page, query)
    .then(({ items, total }) => ok(res, paginated(items, total, page)))
    .catch(next);
});
