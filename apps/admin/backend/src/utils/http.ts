import type { ApiSuccess, ResponseMeta } from '@adorzia/types';
import type { Response } from 'express';

/** Build the metadata block attached to every API response. */
export function responseMeta(res: Response): ResponseMeta {
  const requestId =
    typeof res.locals.requestId === 'string' ? res.locals.requestId : '';
  return { requestId, timestamp: new Date().toISOString() };
}

/** Send a standard success envelope: `{ data, meta }`. */
export function ok<TData>(res: Response, data: TData, status = 200): void {
  const body: ApiSuccess<TData> = { data, meta: responseMeta(res) };
  res.status(status).json(body);
}

/** Send a standard error envelope: `{ error, meta }`. */
export function fail(
  res: Response,
  status: number,
  code: string,
  message: string,
  details?: unknown,
): void {
  const error: { code: string; message: string; details?: unknown } = {
    code,
    message,
  };
  if (details !== undefined) error.details = details;
  res.status(status).json({ error, meta: responseMeta(res) });
}

/** Error carrying an HTTP status, machine-readable code and optional details. */
export class HttpError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details?: unknown;

  constructor(
    status: number,
    code: string,
    message: string,
    details?: unknown,
  ) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
    this.code = code;
    if (details !== undefined) this.details = details;
  }
}
