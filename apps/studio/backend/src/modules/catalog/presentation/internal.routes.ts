import { Router, type Request } from 'express';

import { getPrismaClient } from '../../../infrastructure/database/client.js';
import { authenticateService } from '../../../middleware/serviceAuth.js';
import { fail, ok } from '../../../utils/http.js';
import { getPassportSigningKeys } from '../../passports/application/passportService.js';
import { listCatalogChanges } from '../application/catalogService.js';
import {
  getCatalogSnapshot,
  getPassportVerificationRecord,
  getPublicationReviewPackage,
} from '../application/snapshotService.js';

const CATALOG_ENTITIES = new Set([
  'designers',
  'designs',
  'collections',
  'publications',
  'passports',
  'credits',
  'ranks',
  'achievements',
]);

const ENTITY_SINGULAR: Record<string, string> = {
  designers: 'designer',
  designs: 'design',
  collections: 'collection',
  publications: 'publication',
  passports: 'passport',
  credits: 'credit',
  ranks: 'rank',
  achievements: 'achievement',
};

function param(req: Request, name: string): string {
  const value = req.params[name];
  if (typeof value !== 'string' || !value) throw new Error(`Missing route parameter ${name}`);
  return value;
}

export const studioInternalRouter = Router();
studioInternalRouter.use(authenticateService);

studioInternalRouter.get('/passport-keys', (_req, res) => {
  ok(res, getPassportSigningKeys());
});

studioInternalRouter.get('/catalog/changes', (req, res, next) => {
  const cursor = typeof req.query.cursor === 'string' ? req.query.cursor : undefined;
  const limitRaw = Number(req.query.limit ?? 100);
  const limit = Number.isFinite(limitRaw) ? Math.floor(limitRaw) : 100;
  void listCatalogChanges(getPrismaClient(), { cursor, limit })
    .then((result) => ok(res, result))
    .catch((error: unknown) => {
      if (error instanceof Error && error.message === 'INVALID_CURSOR') {
        fail(res, 400, 'INVALID_CURSOR', 'Catalog cursor is invalid');
        return;
      }
      next(error);
    });
});

studioInternalRouter.get('/catalog/:entity/:id', (req, res, next) => {
  const entity = param(req, 'entity');
  const id = param(req, 'id');
  if (!CATALOG_ENTITIES.has(entity)) {
    fail(res, 404, 'CATALOG_ENTITY_UNKNOWN', 'Unknown catalog entity type');
    return;
  }
  const singular = ENTITY_SINGULAR[entity] ?? entity;
  void getCatalogSnapshot(getPrismaClient(), singular, id)
    .then((snapshot) => {
      if (!snapshot) {
        fail(res, 404, 'CATALOG_ENTITY_NOT_PUBLIC', 'Catalog entity is not publicly visible');
        return;
      }
      ok(res, { entityType: singular, entityId: id, snapshot });
    })
    .catch(next);
});

studioInternalRouter.get('/passports/:code/attestation', (req, res, next) => {
  void getPassportVerificationRecord(getPrismaClient(), param(req, 'code'))
    .then((record) => {
      if (!record.found) {
        fail(res, 404, 'PASSPORT_NOT_FOUND', 'Passport was not found');
        return;
      }
      ok(res, record);
    })
    .catch(next);
});

studioInternalRouter.get('/publications/:id/review-package', (req, res, next) => {
  void getPublicationReviewPackage(getPrismaClient(), param(req, 'id'))
    .then((reviewPackage) => {
      if (!reviewPackage) {
        fail(res, 404, 'PUBLICATION_NOT_FOUND', 'Publication was not found');
        return;
      }
      ok(res, reviewPackage);
    })
    .catch(next);
});
