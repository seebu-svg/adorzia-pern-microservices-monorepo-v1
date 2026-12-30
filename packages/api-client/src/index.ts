import type { ApiErrorBody, ApiSuccess } from '@adorzia/types';

export interface ApiClientOptions {
  /** Base URL of the API (gateway or direct service), without trailing slash. */
  baseUrl: string;
  /** Optional token provider invoked for every request. */
  getAccessToken?: () => string | null | undefined | Promise<string | null | undefined>;
  /** Injectable fetch implementation for tests or non-standard runtimes. */
  fetchImpl?: typeof fetch;
  /** Default request timeout in milliseconds. Defaults to 15 000. */
  timeoutMs?: number;
  /** Headers merged into every request. */
  defaultHeaders?: Record<string, string>;
}

export interface RequestOptions {
  headers?: Record<string, string>;
  query?: Record<string, string | number | boolean | undefined | null>;
  signal?: AbortSignal;
  timeoutMs?: number;
}

export interface ApiClientErrorInit {
  status: number;
  code: string;
  message: string;
  details?: unknown;
  requestId?: string;
}

export class ApiClientError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details?: unknown;
  readonly requestId?: string;

  constructor(init: ApiClientErrorInit) {
    super(init.message);
    this.name = 'ApiClientError';
    this.status = init.status;
    this.code = init.code;
    this.details = init.details;
    this.requestId = init.requestId;
  }
}

export interface ApiClient {
  readonly baseUrl: string;
  request<TData>(
    method: string,
    path: string,
    body?: unknown,
    options?: RequestOptions,
  ): Promise<TData>;
  get<TData>(path: string, options?: RequestOptions): Promise<TData>;
  post<TData>(path: string, body?: unknown, options?: RequestOptions): Promise<TData>;
  put<TData>(path: string, body?: unknown, options?: RequestOptions): Promise<TData>;
  patch<TData>(path: string, body?: unknown, options?: RequestOptions): Promise<TData>;
  delete<TData>(path: string, options?: RequestOptions): Promise<TData>;
}

export function generateRequestId(): string {
  return crypto.randomUUID();
}

/** Resolve a root-relative base URL (e.g. `/api/v1/discovery`) against the browser origin. */
function resolveBaseUrl(baseUrl: string): string {
  if (/^[a-z][a-z\d+.-]*:\/\//i.test(baseUrl)) return baseUrl;
  const origin = (globalThis as { location?: { origin?: string } }).location?.origin;
  if (!origin) {
    throw new Error(`Relative API base URL "${baseUrl}" requires a browser origin`);
  }
  return `${origin}${baseUrl}`;
}

function buildUrl(
  baseUrl: string,
  path: string,
  query?: RequestOptions['query'],
): string {
  const normalizedBase = resolveBaseUrl(baseUrl).replace(/\/+$/, '');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = new URL(`${normalizedBase}${normalizedPath}`);

  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value === undefined || value === null) continue;
      url.searchParams.set(key, String(value));
    }
  }

  return url.toString();
}

async function parseBody(response: Response): Promise<unknown> {
  const text = await response.text();
  if (!text) return undefined;
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return text;
  }
}

function isErrorEnvelope(value: unknown): value is ApiErrorBody {
  return (
    typeof value === 'object' &&
    value !== null &&
    'error' in value &&
    typeof (value as ApiErrorBody).error?.code === 'string'
  );
}

function unwrapSuccess<TData>(payload: unknown): TData {
  if (typeof payload === 'object' && payload !== null && 'data' in payload) {
    return (payload as ApiSuccess<TData>).data;
  }
  return payload as TData;
}

export function createApiClient(options: ApiClientOptions): ApiClient {
  const fetchImpl = options.fetchImpl ?? fetch;
  const defaultTimeoutMs = options.timeoutMs ?? 15_000;

  async function request<TData>(
    method: string,
    path: string,
    body?: unknown,
    requestOptions: RequestOptions = {},
  ): Promise<TData> {
    const controller = new AbortController();
    const timeoutMs = requestOptions.timeoutMs ?? defaultTimeoutMs;
    const timer = setTimeout(() => controller.abort(new Error('Request timed out')), timeoutMs);
    const callerSignal = requestOptions.signal;
    const onCallerAbort = () => controller.abort(callerSignal?.reason);
    callerSignal?.addEventListener('abort', onCallerAbort, { once: true });

    try {
      const headers: Record<string, string> = {
        Accept: 'application/json',
        ...options.defaultHeaders,
        ...requestOptions.headers,
      };

      if (body !== undefined && headers['Content-Type'] === undefined) {
        headers['Content-Type'] = 'application/json';
      }
      if (headers['X-Request-ID'] === undefined) {
        headers['X-Request-ID'] = generateRequestId();
      }
      if (headers.Authorization === undefined) {
        const token = await options.getAccessToken?.();
        if (token) headers.Authorization = `Bearer ${token}`;
      }

      const response = await fetchImpl(buildUrl(options.baseUrl, path, requestOptions.query), {
        method,
        headers,
        ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
        signal: controller.signal,
      });

      const payload = await parseBody(response);
      const headerRequestId = response.headers.get('x-request-id') ?? undefined;

      if (!response.ok) {
        if (isErrorEnvelope(payload)) {
          throw new ApiClientError({
            status: response.status,
            code: payload.error.code,
            message: payload.error.message,
            details: payload.error.details,
            requestId: payload.meta?.requestId ?? headerRequestId,
          });
        }
        throw new ApiClientError({
          status: response.status,
          code: 'HTTP_ERROR',
          message: `Request failed with status ${response.status}`,
          requestId: headerRequestId,
        });
      }

      return unwrapSuccess<TData>(payload);
    } catch (error) {
      if (error instanceof ApiClientError) throw error;
      if (controller.signal.aborted) {
        const abortedByCaller = callerSignal?.aborted ?? false;
        throw new ApiClientError({
          status: 0,
          code: abortedByCaller ? 'REQUEST_ABORTED' : 'REQUEST_TIMEOUT',
          message: abortedByCaller ? 'Request was aborted' : `Request timed out after ${timeoutMs}ms`,
        });
      }
      throw new ApiClientError({
        status: 0,
        code: 'NETWORK_ERROR',
        message: error instanceof Error ? error.message : 'Network request failed',
      });
    } finally {
      clearTimeout(timer);
      callerSignal?.removeEventListener('abort', onCallerAbort);
    }
  }

  return {
    baseUrl: options.baseUrl,
    request,
    get: <TData>(path: string, requestOptions?: RequestOptions) =>
      request<TData>('GET', path, undefined, requestOptions),
    post: <TData>(path: string, body?: unknown, requestOptions?: RequestOptions) =>
      request<TData>('POST', path, body, requestOptions),
    put: <TData>(path: string, body?: unknown, requestOptions?: RequestOptions) =>
      request<TData>('PUT', path, body, requestOptions),
    patch: <TData>(path: string, body?: unknown, requestOptions?: RequestOptions) =>
      request<TData>('PATCH', path, body, requestOptions),
    delete: <TData>(path: string, requestOptions?: RequestOptions) =>
      request<TData>('DELETE', path, undefined, requestOptions),
  };
}

export * from './pkce.js';
