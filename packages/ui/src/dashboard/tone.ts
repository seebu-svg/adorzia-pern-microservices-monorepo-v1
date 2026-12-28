import type { DashboardTone } from './types.js';

/** Solid background utility for chart marks and progress fills. */
export const TONE_BG_CLASS: Record<DashboardTone, string> = {
  primary: 'bg-primary',
  accent: 'bg-accent',
  info: 'bg-info',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-error',
  muted: 'bg-muted-foreground/40',
};

/** Soft tinted background utility for icon tiles and markers. */
export const TONE_SOFT_BG_CLASS: Record<DashboardTone, string> = {
  primary: 'bg-primary/10',
  accent: 'bg-accent/15',
  info: 'bg-info/10',
  success: 'bg-success/10',
  warning: 'bg-warning/10',
  danger: 'bg-error/10',
  muted: 'bg-muted-foreground/10',
};

/** Text utility for tone-coloured labels and SVG strokes (via currentColor). */
export const TONE_TEXT_CLASS: Record<DashboardTone, string> = {
  primary: 'text-primary',
  accent: 'text-gold-text',
  info: 'text-info-text',
  success: 'text-success-text',
  warning: 'text-warning-text',
  danger: 'text-error-text',
  muted: 'text-muted-foreground',
};

/** Text utility for high-contrast neutral or gold accents on dark surfaces. */
export const TONE_STRONG_TEXT_CLASS: Record<DashboardTone, string> = {
  primary: 'text-primary',
  accent: 'text-accent',
  info: 'text-info',
  success: 'text-success',
  warning: 'text-warning',
  danger: 'text-error',
  muted: 'text-muted-foreground',
};
