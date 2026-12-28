import pino, { type DestinationStream, type Logger, type LoggerOptions } from 'pino';

export type { Logger };

export interface CreateLoggerOptions {
  /** Logical service name attached to every log record. */
  service: string;
  /** Pino level (`trace` | `debug` | `info` | `warn` | `error` | `fatal` | `silent`). */
  level?: string;
  /** Optional explicit destination stream, useful for tests. */
  destination?: DestinationStream;
}

const redactedPaths = [
  'req.headers.authorization',
  'req.headers.cookie',
  'res.headers["set-cookie"]',
  '*.password',
  '*.secret',
  '*.token',
  '*.accessToken',
];

export function createLogger(options: CreateLoggerOptions): Logger {
  const pinoOptions: LoggerOptions = {
    level: options.level ?? 'info',
    base: { service: options.service },
    timestamp: pino.stdTimeFunctions.isoTime,
    redact: { paths: redactedPaths, censor: '[redacted]' },
  };

  return options.destination ? pino(pinoOptions, options.destination) : pino(pinoOptions);
}
