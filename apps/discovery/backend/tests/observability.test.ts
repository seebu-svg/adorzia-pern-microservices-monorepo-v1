import { describe, expect, it } from 'vitest';

import {
  observeCatalogSync,
  observeOutboxBacklog,
  recordCatalogReconcile,
  recordDeadLetter,
  recordOutboxRelay,
  renderMetrics,
  setDeadLetterDepth,
} from '../src/middleware/metrics.js';

describe('event pipeline metrics', () => {
  it('exposes outbox backlog and lag gauges', async () => {
    observeOutboxBacklog({
      pending: 4,
      failed: 2,
      oldestPendingAt: new Date('2026-01-01T00:00:30.000Z'),
      now: new Date('2026-01-01T00:02:00.000Z'),
    });

    const { body } = await renderMetrics();

    expect(body).toMatch(/outbox_pending_events(?:\{[^}]*\})? 4/);
    expect(body).toMatch(/outbox_failed_events(?:\{[^}]*\})? 2/);
    expect(body).toMatch(/outbox_oldest_pending_age_seconds(?:\{[^}]*\})? 90/);
  });

  it('tracks relay publishes, failures and dead-letter depth', async () => {
    recordOutboxRelay({ published: 3, failed: 1 });
    recordDeadLetter('discovery.catalog-sync');
    setDeadLetterDepth('discovery.catalog-sync', 5);

    const { body } = await renderMetrics();

    expect(body).toMatch(/outbox_relay_published_total(?:\{[^}]*\})? 3/);
    expect(body).toMatch(/outbox_relay_failures_total(?:\{[^}]*\})? 1/);
    expect(body).toMatch(
      /dlq_messages_total\{[^}]*queue="discovery\.catalog-sync"[^}]*\} 1/,
    );
    expect(body).toMatch(
      /dlq_depth\{[^}]*queue="discovery\.catalog-sync"[^}]*\} 5/,
    );
  });

  it('exposes catalog sync lag and reconciliation counters', async () => {
    observeCatalogSync({
      lastEventAt: new Date('2026-01-01T00:05:00.000Z'),
      lastFullSyncAt: new Date('2026-01-01T00:00:00.000Z'),
      now: new Date('2026-01-01T00:15:00.000Z'),
    });
    recordCatalogReconcile({ processed: 7, changed: 2, failures: 1 });

    const { body } = await renderMetrics();

    expect(body).toMatch(
      /catalog_sync_last_event_age_seconds(?:\{[^}]*\})? 600/,
    );
    expect(body).toMatch(
      /catalog_sync_last_full_sync_age_seconds(?:\{[^}]*\})? 900/,
    );
    expect(body).toMatch(
      /catalog_reconcile_processed_total(?:\{[^}]*\})? 7/,
    );
    expect(body).toMatch(/catalog_reconcile_changed_total(?:\{[^}]*\})? 2/);
    expect(body).toMatch(/catalog_reconcile_failures_total(?:\{[^}]*\})? 1/);
  });
});
