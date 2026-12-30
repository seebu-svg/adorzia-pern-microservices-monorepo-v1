import type { NextFunction, Request, Response } from 'express';
import { collectDefaultMetrics, Counter, Gauge, Histogram, Registry } from 'prom-client';

import { SERVICE } from '../config/service.js';

export const metricsRegistry = new Registry();
metricsRegistry.setDefaultLabels({ service: SERVICE.name });
collectDefaultMetrics({ register: metricsRegistry });

const httpRequestsTotal = new Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests handled by the service',
  labelNames: ['method', 'route', 'status_code'] as const,
  registers: [metricsRegistry],
});

const httpRequestDurationSeconds = new Histogram({
  name: 'http_request_duration_seconds',
  help: 'HTTP request duration in seconds',
  labelNames: ['method', 'route', 'status_code'] as const,
  buckets: [0.005, 0.01, 0.025, 0.05, 0.1, 0.25, 0.5, 1, 2.5, 5, 10],
  registers: [metricsRegistry],
});

const outboxPendingEvents = new Gauge({
  name: 'outbox_pending_events',
  help: 'Outbox events waiting to be published',
  registers: [metricsRegistry],
});

const outboxFailedEvents = new Gauge({
  name: 'outbox_failed_events',
  help: 'Outbox events that exhausted delivery attempts',
  registers: [metricsRegistry],
});

const outboxOldestPendingAgeSeconds = new Gauge({
  name: 'outbox_oldest_pending_age_seconds',
  help: 'Age in seconds of the oldest unpublished outbox event (outbox lag)',
  registers: [metricsRegistry],
});

const outboxRelayPublishedTotal = new Counter({
  name: 'outbox_relay_published_total',
  help: 'Outbox events published by the relay',
  registers: [metricsRegistry],
});

const outboxRelayFailuresTotal = new Counter({
  name: 'outbox_relay_failures_total',
  help: 'Outbox relay delivery failures',
  registers: [metricsRegistry],
});

const dlqMessagesTotal = new Counter({
  name: 'dlq_messages_total',
  help: 'Events routed to a dead-letter queue',
  labelNames: ['queue'] as const,
  registers: [metricsRegistry],
});

const dlqDepth = new Gauge({
  name: 'dlq_depth',
  help: 'Approximate number of messages waiting in a dead-letter queue',
  labelNames: ['queue'] as const,
  registers: [metricsRegistry],
});

const catalogSyncLastEventAgeSeconds = new Gauge({
  name: 'catalog_sync_last_event_age_seconds',
  help: 'Seconds since the catalog sync cursor last advanced',
  registers: [metricsRegistry],
});

const catalogSyncLastFullSyncAgeSeconds = new Gauge({
  name: 'catalog_sync_last_full_sync_age_seconds',
  help: 'Seconds since the catalog change feed was last fully drained',
  registers: [metricsRegistry],
});

const catalogReconcileProcessedTotal = new Counter({
  name: 'catalog_reconcile_processed_total',
  help: 'Catalog changes processed by reconciliation',
  registers: [metricsRegistry],
});

const catalogReconcileChangedTotal = new Counter({
  name: 'catalog_reconcile_changed_total',
  help: 'Catalog projection rows repaired by reconciliation',
  registers: [metricsRegistry],
});

const catalogReconcileFailuresTotal = new Counter({
  name: 'catalog_reconcile_failures_total',
  help: 'Catalog reconciliation failures for individual changes',
  registers: [metricsRegistry],
});

/** Records a relay tick so dashboards can alert on publish failures. */
export function recordOutboxRelay(result: {
  published: number;
  failed: number;
}): void {
  if (result.published > 0) outboxRelayPublishedTotal.inc(result.published);
  if (result.failed > 0) outboxRelayFailuresTotal.inc(result.failed);
}

/** Refreshes outbox backlog and lag gauges from a database sample. */
export function observeOutboxBacklog(stats: {
  pending: number;
  failed: number;
  oldestPendingAt: Date | null;
  now?: Date;
}): void {
  outboxPendingEvents.set(stats.pending);
  outboxFailedEvents.set(stats.failed);
  const now = stats.now ?? new Date();
  const ageSeconds = stats.oldestPendingAt
    ? Math.max(0, (now.getTime() - stats.oldestPendingAt.getTime()) / 1000)
    : 0;
  outboxOldestPendingAgeSeconds.set(ageSeconds);
}

/** Increments the dead-letter counter when a consumer gives up on an event. */
export function recordDeadLetter(queue: string): void {
  dlqMessagesTotal.inc({ queue });
}

/** Updates the dead-letter depth gauge for a consumer queue. */
export function setDeadLetterDepth(queue: string, depth: number): void {
  dlqDepth.set({ queue }, Math.max(0, depth));
}

/** Refreshes catalog sync lag gauges from catalog_sync_state timestamps. */
export function observeCatalogSync(stats: {
  lastEventAt: Date | null;
  lastFullSyncAt: Date | null;
  now?: Date;
}): void {
  const nowMs = (stats.now ?? new Date()).getTime();
  const ageSeconds = (value: Date | null): number =>
    value ? Math.max(0, (nowMs - value.getTime()) / 1000) : 0;
  catalogSyncLastEventAgeSeconds.set(ageSeconds(stats.lastEventAt));
  catalogSyncLastFullSyncAgeSeconds.set(ageSeconds(stats.lastFullSyncAt));
}

/** Records reconciliation progress and per-change failures. */
export function recordCatalogReconcile(result: {
  processed: number;
  changed: number;
  failures?: number;
}): void {
  if (result.processed > 0) catalogReconcileProcessedTotal.inc(result.processed);
  if (result.changed > 0) catalogReconcileChangedTotal.inc(result.changed);
  if (result.failures && result.failures > 0) {
    catalogReconcileFailuresTotal.inc(result.failures);
  }
}

function routeLabel(req: Request): string {
  const route = req.route as { path?: unknown } | undefined;
  if (route && typeof route.path === 'string') {
    return `${req.baseUrl}${route.path}`;
  }
  return 'unmatched';
}

/** Records request counts and latency for Prometheus once the response finishes. */
export function metricsMiddleware(req: Request, res: Response, next: NextFunction): void {
  if (req.path === '/metrics') {
    next();
    return;
  }

  const startedAt = process.hrtime.bigint();
  res.on('finish', () => {
    const labels = {
      method: req.method,
      route: routeLabel(req),
      status_code: String(res.statusCode),
    };
    httpRequestsTotal.inc(labels);
    httpRequestDurationSeconds.observe(
      labels,
      Number(process.hrtime.bigint() - startedAt) / 1e9,
    );
  });

  next();
}

export async function renderMetrics(): Promise<{ contentType: string; body: string }> {
  return {
    contentType: metricsRegistry.contentType,
    body: await metricsRegistry.metrics(),
  };
}
