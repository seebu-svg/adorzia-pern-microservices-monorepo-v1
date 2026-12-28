/** Column span within the shared responsive 12-column dashboard grid. */
export type DashboardSpan =
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9
  | 10
  | 11
  | 12;

/** Tablet (two-column) span override for a dashboard panel. */
export type DashboardTabletSpan = 'half' | 'full';

/** Semantic accent tone shared by dashboard primitives. */
export type DashboardTone =
  | 'primary'
  | 'accent'
  | 'info'
  | 'success'
  | 'warning'
  | 'danger'
  | 'muted';

/** Trend direction used by metric cards and chart summaries. */
export type DashboardTrend = 'up' | 'down' | 'flat';

/** Colour sentiment of a metric delta. */
export type DashboardTrendTone = 'positive' | 'negative' | 'neutral';

/** Data lifecycle state supported by dashboard panels. */
export type DashboardDataState = 'ready' | 'loading' | 'empty' | 'error';
