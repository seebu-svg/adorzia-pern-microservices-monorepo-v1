import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react';
import type { HTMLAttributes, ReactNode } from 'react';

import { cn } from '../utils/cn.js';
import {
  TONE_SOFT_BG_CLASS,
  TONE_TEXT_CLASS,
} from './tone.js';
import type {
  DashboardTone,
  DashboardTrend,
  DashboardTrendTone,
} from './types.js';

const TREND_ICON: Record<DashboardTrend, typeof ArrowUpRight> = {
  up: ArrowUpRight,
  down: ArrowDownRight,
  flat: Minus,
};

const TREND_TONE_CLASS: Record<DashboardTrendTone, string> = {
  positive: 'text-success-text',
  negative: 'text-error-text',
  neutral: 'text-muted-foreground',
};

export interface MetricCardProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  label: string;
  value: ReactNode;
  icon?: ReactNode;
  tone?: DashboardTone;
  delta?: ReactNode;
  trend?: DashboardTrend;
  trendTone?: DashboardTrendTone;
  context?: ReactNode;
  footer?: ReactNode;
}

/**
 * Reusable dashboard KPI card with an optional icon tile, trend delta,
 * supporting context and footer slot.
 */
export function MetricCard({
  label,
  value,
  icon,
  tone = 'primary',
  delta,
  trend,
  trendTone,
  context,
  footer,
  className,
  ...rest
}: MetricCardProps) {
  const TrendIcon = trend ? TREND_ICON[trend] : null;
  const resolvedTrendTone: DashboardTrendTone =
    trendTone ??
    (trend === 'up'
      ? 'positive'
      : trend === 'down'
        ? 'negative'
        : 'neutral');

  return (
    <div
      className={cn(
        'flex min-w-0 flex-col gap-2 rounded-card border border-border bg-card p-4 shadow-card',
        className,
      )}
      {...rest}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          {label}
        </p>
        {icon ? (
          <span
            aria-hidden="true"
            className={cn(
              'inline-flex size-8 shrink-0 items-center justify-center rounded-button',
              TONE_SOFT_BG_CLASS[tone],
              TONE_TEXT_CLASS[tone],
            )}
          >
            {icon}
          </span>
        ) : null}
      </div>
      <p className="font-sans text-2xl font-semibold tracking-tight text-foreground">
        {value}
      </p>
      {delta || context ? (
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-[11px]">
          {delta ? (
            <span
              className={cn(
                'inline-flex items-center gap-0.5 font-medium',
                TREND_TONE_CLASS[resolvedTrendTone],
              )}
            >
              {TrendIcon ? (
                <TrendIcon aria-hidden="true" className="size-3" />
              ) : null}
              {delta}
            </span>
          ) : null}
          {context ? (
            <span className="text-muted-foreground">{context}</span>
          ) : null}
        </div>
      ) : null}
      {footer ? (
        <div className="mt-auto border-t border-border pt-2.5 text-xs text-muted-foreground">
          {footer}
        </div>
      ) : null}
    </div>
  );
}
