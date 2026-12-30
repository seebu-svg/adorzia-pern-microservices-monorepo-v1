import type { LucideIcon } from 'lucide-react';
import { cn } from '@adorzia/ui';

export type MedallionTone =
  | 'primary'
  | 'accent'
  | 'success'
  | 'info'
  | 'warning'
  | 'danger'
  | 'muted';

const TONE_CLASS: Record<MedallionTone, string> = {
  primary: 'border-primary/30 bg-primary/10 text-primary',
  accent: 'border-accent/50 bg-accent/15 text-gold-text',
  success: 'border-success/40 bg-success/10 text-success-text',
  info: 'border-info/40 bg-info/10 text-info-text',
  warning: 'border-warning/40 bg-warning/10 text-warning-text',
  danger: 'border-error/40 bg-error/10 text-error-text',
  muted: 'border-border bg-background/60 text-muted-foreground',
};

const SIZE_CLASS = {
  sm: 'size-7',
  md: 'size-9',
  lg: 'size-11',
} as const;

const ICON_SIZE_CLASS = {
  sm: 'size-3.5',
  md: 'size-4',
  lg: 'size-5',
} as const;

export interface IconMedallionProps {
  icon: LucideIcon;
  tone?: MedallionTone;
  size?: keyof typeof SIZE_CLASS;
  className?: string;
}

/** Ringed medallion for lucide icons used across panels and lists. */
export function IconMedallion({
  icon: Icon,
  tone = 'muted',
  size = 'md',
  className,
}: IconMedallionProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full border',
        SIZE_CLASS[size],
        TONE_CLASS[tone],
        className,
      )}
    >
      <Icon className={ICON_SIZE_CLASS[size]} />
    </span>
  );
}
