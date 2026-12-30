import type { CSSProperties } from 'react';
import { cn } from '@adorzia/ui';

import { clamp } from './chartMath';
import { CHART_TONE_STROKE, type ChartTone } from './chartTone';

export interface RadialGaugeProps {
  /** Completion percentage from 0 to 100. */
  value: number;
  label?: string;
  valueLabel?: string;
  description?: string;
  ariaLabel?: string;
  tone?: ChartTone;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASS = {
  sm: 'size-24',
  md: 'size-32',
  lg: 'size-36',
} as const;

const RADIUS = 44;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/** Radial progression ring with accessible meter semantics. */
export function RadialGauge({
  value,
  label,
  valueLabel,
  description,
  ariaLabel,
  tone = 'accent',
  size = 'md',
  className,
}: RadialGaugeProps) {
  const clamped = clamp(Math.round(value), 0, 100);
  const dashOffset = CIRCUMFERENCE * (1 - clamped / 100);
  const style = {
    '--gauge-circ': CIRCUMFERENCE.toFixed(2),
    '--gauge-offset': dashOffset.toFixed(2),
  } as CSSProperties;

  return (
    <div
      className={cn(
        'flex min-w-0 items-center gap-4 sm:flex-col sm:text-center',
        className,
      )}
    >
      <div
        role="img"
        aria-label={
          ariaLabel ?? `${label ?? 'Progress'}: ${valueLabel ?? `${clamped}%`}`
        }
        className={cn('relative inline-flex shrink-0', SIZE_CLASS[size])}
      >
        <svg
          viewBox="0 0 120 120"
          aria-hidden="true"
          className="size-full -rotate-90"
        >
          <circle
            cx={60}
            cy={60}
            r={RADIUS}
            fill="none"
            stroke="currentColor"
            strokeWidth={10}
            className="text-border"
          />
          <circle
            cx={60}
            cy={60}
            r={RADIUS}
            fill="none"
            stroke="currentColor"
            strokeWidth={10}
            strokeLinecap="round"
            strokeDasharray={`${CIRCUMFERENCE.toFixed(2)} ${CIRCUMFERENCE.toFixed(2)}`}
            strokeDashoffset={dashOffset}
            style={style}
            className={cn('chart-gauge-ring', CHART_TONE_STROKE[tone])}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="font-sans text-lg font-semibold tracking-tight text-foreground">
            {valueLabel ?? `${clamped}%`}
          </span>
          {label ? (
            <span className="mt-0.5 max-w-[5.5rem] truncate text-[9px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              {label}
            </span>
          ) : null}
        </div>
      </div>
      {description ? (
        <p className="text-[11px] leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  );
}
