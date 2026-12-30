import { createServer } from 'node:http';

import { app } from './app.js';
import { env } from './config/env.js';
import { SERVICE } from './config/service.js';
import { startAdminRuntime, type AdminRuntimeHandle } from './events/runtime.js';
import { resetPublisherChannel } from './events/index.js';
import { closeRedis } from './infrastructure/cache/redis.js';
import { closeDatabase, getPrismaClient } from './infrastructure/database/client.js';
import { logger } from './infrastructure/logger.js';
import { closeRabbitMq } from './infrastructure/messaging/rabbitmq.js';

const server = createServer(app);
let runtime: AdminRuntimeHandle | undefined;

server.listen(env.PORT, '0.0.0.0', () => {
  logger.info(
    { port: env.PORT, environment: env.NODE_ENV, service: SERVICE.name },
    `${SERVICE.name} backend listening`,
  );
  runtime = startAdminRuntime(getPrismaClient());
});

let shuttingDown = false;

async function shutdown(signal: string, exitCode = 0): Promise<void> {
  if (shuttingDown) return;
  shuttingDown = true;
  logger.info({ signal }, 'graceful shutdown started');

  const forceExit = setTimeout(() => {
    logger.error('graceful shutdown timed out; forcing exit');
    process.exit(1);
  }, 10_000);
  forceExit.unref();

  server.close((closeError) => {
    void (async () => {
      try {
        await runtime?.stop();
        resetPublisherChannel();
        await Promise.allSettled([
          closeDatabase(),
          closeRedis(),
          closeRabbitMq(),
        ]);
      } catch (error) {
        logger.error(
          { err: error instanceof Error ? error.message : String(error) },
          'error during shutdown cleanup',
        );
      }
      clearTimeout(forceExit);
      if (closeError) {
        logger.error({ err: closeError.message }, 'http server close failed');
        process.exit(1);
      }
      logger.info('graceful shutdown completed');
      process.exit(exitCode);
    })();
  });
  server.closeIdleConnections();
}

process.on('SIGTERM', () => void shutdown('SIGTERM'));
process.on('SIGINT', () => void shutdown('SIGINT'));

process.on('unhandledRejection', (reason) => {
  logger.error(
    { err: reason instanceof Error ? reason.message : String(reason) },
    'unhandled promise rejection',
  );
});

process.on('uncaughtException', (error) => {
  logger.fatal(
    { err: error.message, stack: error.stack },
    'uncaught exception',
  );
  void shutdown('uncaughtException', 1);
});
