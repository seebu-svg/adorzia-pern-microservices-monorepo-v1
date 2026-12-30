import { parseWithSchema } from '@adorzia/validation';
import { Router, type Request } from 'express';

import { getPrismaClient } from '../../../infrastructure/database/client.js';
import { authenticate } from '../../../middleware/auth.js';
import { ok } from '../../../utils/http.js';
import { idempotencyMiddleware } from '../../shared/idempotency.js';
import * as profileService from '../application/profileService.js';
import * as validators from './profile.validators.js';

function requireUser(req: Request) {
  if (!req.user) throw new Error('authenticate middleware did not populate req.user');
  return req.user;
}

export const profileRouter = Router();
profileRouter.use(authenticate);

profileRouter.get('/', (req, res, next) => {
  void profileService
    .getOwnerProfile(getPrismaClient(), requireUser(req))
    .then((profile) => ok(res, profileService.serializeOwnerProfile(profile)))
    .catch(next);
});

profileRouter.patch('/', (req, res, next) => {
  const body = parseWithSchema(validators.updateProfileSchema, req.body);
  void profileService
    .updateOwnerProfile(getPrismaClient(), requireUser(req), body)
    .then((profile) => ok(res, profileService.serializeOwnerProfile(profile)))
    .catch(next);
});

profileRouter.post('/publish', (req, res, next) => {
  void profileService
    .publishOwnerProfile(getPrismaClient(), requireUser(req))
    .then((result) => ok(res, result))
    .catch(next);
});

profileRouter.post('/unpublish', (req, res, next) => {
  void profileService
    .unpublishOwnerProfile(getPrismaClient(), requireUser(req))
    .then((result) => ok(res, result))
    .catch(next);
});

profileRouter.post(
  '/verification-requests',
  idempotencyMiddleware(getPrismaClient()),
  (req, res, next) => {
    const body = parseWithSchema(validators.verificationRequestSchema, req.body ?? {});
    void profileService
      .requestProfileVerification(getPrismaClient(), requireUser(req), body.note)
      .then((result) => ok(res, result, 202))
      .catch(next);
  },
);

export const mediaRouter = Router();
mediaRouter.use(authenticate);
mediaRouter.use(idempotencyMiddleware(getPrismaClient()));

mediaRouter.post('/uploads', (req, res, next) => {
  const body = parseWithSchema(validators.createMediaUploadSchema, req.body);
  void profileService
    .createMediaUpload(getPrismaClient(), requireUser(req), body)
    .then((result) => ok(res, result, 201))
    .catch(next);
});

mediaRouter.post('/:id/complete', (req, res, next) => {
  const body = parseWithSchema(validators.completeMediaUploadSchema, req.body ?? {});
  void profileService
    .completeMediaUpload(
      getPrismaClient(),
      requireUser(req),
      String(req.params.id),
      body.releasePublic,
    )
    .then((result) => ok(res, result))
    .catch(next);
});

mediaRouter.delete('/:id', (req, res, next) => {
  void profileService
    .deleteMediaAsset(getPrismaClient(), requireUser(req), String(req.params.id))
    .then(() => ok(res, { deleted: true }))
    .catch(next);
});
