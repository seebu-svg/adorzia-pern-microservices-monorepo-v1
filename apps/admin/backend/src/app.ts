import express, { type Express } from 'express';

import { env } from './config/env.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { metricsMiddleware } from './middleware/metrics.js';
import { attachRequestId, requestLogger } from './middleware/requestContext.js';
import { corsMiddleware, securityHeaders } from './middleware/security.js';
import { createRoutes } from './routes/index.js';

/** Compose the Express application from middleware and routes. */
export function createApp(): Express {
  const app = express();

  app.disable('x-powered-by');
  app.set('trust proxy', env.TRUST_PROXY);

  app.use(attachRequestId);
  app.use(requestLogger);
  app.use(securityHeaders);
  app.use(corsMiddleware);

  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true, limit: '1mb' }));

  app.use(metricsMiddleware);
  app.use(createRoutes());

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

/** Shared application instance used by the HTTP server, tests and the Vercel Express entrypoint. */
export const app = createApp();

export default app;
