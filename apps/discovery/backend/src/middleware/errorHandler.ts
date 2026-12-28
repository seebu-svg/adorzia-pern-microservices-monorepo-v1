import { ValidationError } from '@adorzia/validation';
import type { NextFunction, Request, Response } from 'express';

import { env } from '../config/env.js';
import { logger } from '../infrastructure/logger.js';
import { fail, HttpError } from '../utils/http.js';

/** Terminal middleware returning a standardized 404 error envelope. */
export function notFoundHandler(req: Request, res: Response): void {
  fail(res, 404, 'NOT_FOUND', `Route ${req.method} ${req.path} not found`);
}

interface BodyParserError extends SyntaxError {
  status?: number;
  type?: string;
}

function isInvalidJsonError(error: unknown): error is BodyParserError {
  return (
    error instanceof SyntaxError &&
    (error as BodyParserError).status === 400 &&
    (error as BodyParserError).type === 'entity.parse.failed'
  );
}

/** Global error handler translating known errors into the standard error envelope. */
export function errorHandler(
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  if (res.headersSent) {
    next(error);
    return;
  }

  if (error instanceof ValidationError) {
    fail(res, 400, error.code, error.message, { issues: error.issues });
    return;
  }

  if (error instanceof HttpError) {
    fail(res, error.status, error.code, error.message, error.details);
    return;
  }

  if (isInvalidJsonError(error)) {
    fail(res, 400, 'INVALID_JSON', 'Request body is not valid JSON');
    return;
  }

  const message = error instanceof Error ? error.message : 'Unknown error';
  logger.error(
    {
      requestId: req.requestId,
      method: req.method,
      path: req.path,
      err: message,
      stack: error instanceof Error ? error.stack : undefined,
    },
    'unhandled request error',
  );

  fail(
    res,
    500,
    'INTERNAL_ERROR',
    env.NODE_ENV === 'production' ? 'Internal server error' : message,
  );
}
