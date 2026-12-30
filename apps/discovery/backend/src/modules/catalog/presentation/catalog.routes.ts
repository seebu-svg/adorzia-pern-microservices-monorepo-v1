import { parseWithSchema } from '@adorzia/validation';
import { Router, type Request } from 'express';

import { getPrismaClient } from '../../../infrastructure/database/client.js';
import { cachedPublic } from '../../../infrastructure/cache/publicCache.js';
import { ok } from '../../../utils/http.js';
import { paginated, parsePageQuery } from '../../shared/http.js';
import { verifyPassportCode } from '../../verification/application/verificationService.js';
import * as catalogService from '../application/catalogQueryService.js';
import * as validators from './catalog.validators.js';

function param(req: Request, name: string): string {
  const value = req.params[name];
  if (typeof value !== 'string' || !value) throw new Error(`Missing route parameter ${name}`);
  return value;
}

/** Public, unauthenticated discovery API. Reads only Discovery's own projection tables. */
export const discoveryPublicRouter = Router();

discoveryPublicRouter.get('/designers', (req, res, next) => {
  const query = parseWithSchema(validators.listDesignersQuerySchema, req.query);
  const page = parsePageQuery(req);
  void cachedPublic(`designers:${page.page}:${page.pageSize}:${JSON.stringify(query)}`, () =>
    catalogService.listDesigners(getPrismaClient(), page, query),
  )
    .then(({ items, total }) => ok(res, paginated(items, total, page)))
    .catch(next);
});

discoveryPublicRouter.get('/designers/:slug', (req, res, next) => {
  const slug = param(req, 'slug');
  void cachedPublic(`designer:${slug}`, () =>
    catalogService.getDesignerBySlug(getPrismaClient(), slug),
  )
    .then((data) => ok(res, data))
    .catch(next);
});

discoveryPublicRouter.get('/collections', (req, res, next) => {
  const page = parsePageQuery(req);
  void cachedPublic(`collections:${page.page}:${page.pageSize}`, () =>
    catalogService.listCollections(getPrismaClient(), page),
  )
    .then(({ items, total }) => ok(res, paginated(items, total, page)))
    .catch(next);
});

discoveryPublicRouter.get('/collections/:slug', (req, res, next) => {
  const slug = param(req, 'slug');
  void cachedPublic(`collection:${slug}`, () =>
    catalogService.getCollectionBySlug(getPrismaClient(), slug),
  )
    .then((data) => ok(res, data))
    .catch(next);
});

discoveryPublicRouter.get('/collections/:slug/creations/:creationSlug', (req, res, next) => {
  const slug = param(req, 'slug');
  const creationSlug = param(req, 'creationSlug');
  void cachedPublic(`collection:${slug}:creation:${creationSlug}`, () =>
    catalogService.getCollectionCreation(getPrismaClient(), slug, creationSlug),
  )
    .then((data) => ok(res, data))
    .catch(next);
});

discoveryPublicRouter.get('/designs/:id', (req, res, next) => {
  const id = param(req, 'id');
  void cachedPublic(`design:${id}`, () => catalogService.getDesignById(getPrismaClient(), id))
    .then((data) => ok(res, data))
    .catch(next);
});

discoveryPublicRouter.get('/publications/:slug', (req, res, next) => {
  const slug = param(req, 'slug');
  void cachedPublic(`publication:${slug}`, () =>
    catalogService.getPublicationBySlug(getPrismaClient(), slug),
  )
    .then((data) => ok(res, data))
    .catch(next);
});

discoveryPublicRouter.get('/passports/:code', (req, res, next) => {
  const code = param(req, 'code');
  void cachedPublic(`passport:${code}`, () =>
    catalogService.getCatalogPassport(getPrismaClient(), code),
  )
    .then((data) => ok(res, data))
    .catch(next);
});

// Live verification is never cached: it pulls the attestation from Studio and checks the signature.
discoveryPublicRouter.get('/verify', (req, res, next) => {
  const query = parseWithSchema(validators.verifyQuerySchema, req.query);
  void verifyPassportCode(getPrismaClient(), query.code)
    .then((data) => ok(res, data))
    .catch(next);
});

discoveryPublicRouter.get('/leaderboard', (req, res, next) => {
  const page = parsePageQuery(req);
  void cachedPublic(`leaderboard:${page.page}:${page.pageSize}`, () =>
    catalogService.listLeaderboard(getPrismaClient(), page),
  )
    .then(({ items, total }) => ok(res, paginated(items, total, page)))
    .catch(next);
});

discoveryPublicRouter.get('/search', (req, res, next) => {
  const query = parseWithSchema(validators.searchQuerySchema, req.query);
  const page = parsePageQuery(req);
  void cachedPublic(`search:${page.page}:${page.pageSize}:${JSON.stringify(query)}`, () =>
    catalogService.searchCatalog(getPrismaClient(), page, query),
  )
    .then(({ items, total }) => ok(res, paginated(items, total, page)))
    .catch(next);
});
