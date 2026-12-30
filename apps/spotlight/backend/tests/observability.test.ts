import { describe, expect, it } from 'vitest';

import {
  observeOutboxBacklog,
  recordDeadLetter,
  recordOutboxRelay,
  renderMetrics,
  setDeadLetterDepth,
} from '../src/middleware/metrics.js';

describe('event pipeline metrics', () => {
  it('exposes outbox backlog and lag gauges', async () => {
    const now = new Date('2026-01-01T00:02:00.000Z');
    observeOutboxBacklog({
      pending: 4,
      failed: 2,
      oldestPendingAt: new Date('2026-01-01T00:00:30.000Z'),
      now,
    });

    const { body } = await renderMetrics();

    expect(body).toMatch(/outbox_pending_events(?:\{[^}]*\})? 4/);
    expect(body).toMatch(/outbox_failed_events(?:\{[^}]*\})? 2/);
    expect(body).toMatch(/outbox_oldest_pending_age_seconds(?:\{[^}]*\})? 90/);
  });

  it('tracks relay publishes, failures and dead-letter depth', async () => {
    recordOutboxRelay({ published: 3, failed: 1 });
    recordDeadLetter('spotlight.domain-sync');
    setDeadLetterDepth('spotlight.domain-sync', 5);

    const { body } = await renderMetrics();

    expect(body).toMatch(/outbox_relay_published_total(?:\{[^}]*\})? 3/);
    expect(body).toMatch(/outbox_relay_failures_total(?:\{[^}]*\})? 1/);
    expect(body).toMatch(
      /dlq_messages_total\{[^}]*queue="studio\.domain-sync"[^}]*\} 1/,
    );
    expect(body).toMatch(
      /dlq_depth\{[^}]*queue="studio\.domain-sync"[^}]*\} 5/,
    );
  });
});
