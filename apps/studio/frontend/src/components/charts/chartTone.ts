export type ChartTone =
  | 'primary'
  | 'accent'
  | 'info'
  | 'success'
  | 'warning'
  | 'danger'
  | 'muted';

/** Stroke/currentColor utility for SVG chart marks. */
export const CHART_TONE_STROKE: Record<ChartTone, string> = {
  primary: 'text-primary',
  accent: 'text-gold-text',
  info: 'text-info-text',
  success: 'text-success-text',
  warning: 'text-warning-text',
  danger: 'text-error-text',
  muted: 'text-muted-foreground',
};

/** Solid background utility for bars and swatches. */
export const CHART_TONE_BG: Record<ChartTone, string> = {
  primary: 'bg-primary',
  accent: 'bg-accent',
  info: 'bg-info',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-error',
  muted: 'bg-muted-foreground/40',
};

/** Soft tinted background utility for treemap tiles and active states. */
export const CHART_TONE_SOFT: Record<ChartTone, string> = {
  primary: 'bg-primary/10',
  accent: 'bg-accent/15',
  info: 'bg-info/10',
  success: 'bg-success/10',
  warning: 'bg-warning/10',
  danger: 'bg-error/10',
  muted: 'bg-muted-foreground/10',
};

/** CSS custom property per tone for gradient-free fills and inline styles. */
export const CHART_TONE_VAR: Record<ChartTone, string> = {
  primary: 'var(--primary)',
  accent: 'var(--accent)',
  info: 'var(--info)',
  success: 'var(--success)',
  warning: 'var(--warning)',
  danger: 'var(--error)',
  muted: 'var(--muted-foreground)',
};
