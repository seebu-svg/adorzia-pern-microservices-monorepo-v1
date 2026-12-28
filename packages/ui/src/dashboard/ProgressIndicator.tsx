import type { ReactNode } from 'react';

import { cn } from '../utils/cn.js';
import { TONE_BG_CLASS } from './tone.js';
import type { DashboardTone } from './types.js';

export interface ProgressIndicatorProps {
  /** Completion percentage from 0 to 100. */
  value: number;
  label?: ReactNode;
  /** Accessible name when the visual label is omitted or non-textual. */
  ariaLabel?: string;
  valueLabel?: ReactNode;
  description?: ReactNode;
  tone?: DashboardTone;
  size?: 'sm' | 'md';
  showValue?: boolean;
  className?: string;
}

/** Reusable progress bar with accessible progressbar semantics. */
export function ProgressIndicator({
  value,
  label,
  ariaLabel,
  valueLabel,
  description,
  tone = 'accent',
  size = 'sm',
  showValue = true,
  className,
}: ProgressIndicatorProps) {
  const clamped = Math.min(100, Math.max(0, Math.round(value)));
  const resolvedAriaLabel =
    ariaLabel ?? (typeof label === 'string' ? label : 'Progress');

  return (
    <div className={cn('flex min-w-0 flex-col gap-1.5', className)}>
      {label || showValue ? (
        <div className="flex items-baseline justify-between gap-2 text-xs">
          {label ? (
            <span className="min-w-0 truncate font-medium text-foreground">
              {label}
            </span>
          ) : (
            <span />
          )}
          {showValue ? (
            <span className="shrink-0 text-[11px] font-medium text-muted-foreground">
              {valueLabel ?? `${clamped}%`}
            </span>
          ) : null}
        </div>
      ) : null}
      <div
        role="progressbar"
        aria-label={resolvedAriaLabel}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={clamped}
        className={cn(
          'w-full overflow-hidden rounded-full bg-border',
          size === 'md' ? 'h-2.5' : 'h-1.5',
        )}
      >
        <div
          className={cn('h-full rounded-full transition-[width]', TONE_BG_CLASS[tone])}
          style={{ width: `${clamped}%` }}
        />
      </div>
      {description ? (
        <p className="text-[11px] text-muted-foreground">{description}</p>
      ) : null}
    </div>
  );
}
