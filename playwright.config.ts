import { defineConfig } from '@playwright/test';

const timeout = Number(process.env.E2E_TIMEOUT_MS ?? 120_000);
const expectTimeout = Number(process.env.E2E_EXPECT_TIMEOUT_MS ?? 30_000);

/**
 * API-level end-to-end suite for cross-service flows.
 * Requires the local stack (infra + migrated/seeded databases + backends) to be running.
 * Run with `pnpm test:e2e`. No browser binaries are needed.
 */
export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout,
  expect: { timeout: expectTimeout },
  reporter: [['list']],
  use: {
    extraHTTPHeaders: { Accept: 'application/json' },
  },
});
