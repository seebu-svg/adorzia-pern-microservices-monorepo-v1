import { useState } from 'react';
import { cn } from '@adorzia/ui';

import { STUDIO_ILLUSTRATIONS } from '../../data/studioImagery';
import { ChartEmptyState } from './ChartChrome';
import { formatChartValue, formatPercent } from './chartMath';
import { CHART_TONE_STROKE, type ChartTone } from './chartTone';

export interface DonutSegment {
  readonly id: string;
  readonly label: string;
  readonly value: number;
  readonly tone?: ChartTone;
}

export interface DonutChartProps {
  segments: readonly DonutSegment[];
  ariaLabel: string;
  centerLabel?: string;
  centerValue?: string;
  valuePrefix?: string;
  valueSuffix?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyIllustration?: string;
  className?: string;
}

const RADIUS = 44;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/** Interactive donut chart with hover/focus segment highlighting and legend. */
export function DonutChart({
  segments,
  ariaLabel,
  centerLabel,
  centerValue,
  valuePrefix = '',
  valueSuffix = '',
  emptyTitle = 'Nothing to split yet',
  emptyDescription = 'Breakdown segments appear once activity is recorded.',
  emptyIllustration = STUDIO_ILLUSTRATIONS.emptyLibrary,
  className,
}: DonutChartProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const total = segments.reduce(
    (sum, segment) => sum + Math.max(0, segment.value),
    0,
  );

  if (segments.length === 0 || total <= 0) {
    return (
      <ChartEmptyState
        title={emptyTitle}
        description={emptyDescription}
        illustration={emptyIllustration}
        className={className}
      />
    );
  }

  let accumulated = 0;
  const arcs = segments.map((segment) => {
    const value = Math.max(0, segment.value);
    const fraction = value / total;
    const arc = {
      segment,
      fraction,
      offset: accumulated,
    };
    accumulated += fraction;
    return arc;
  });
  const active = segments.find((segment) => segment.id === activeId) ?? null;
  const format = (value: number) =>
    formatChartValue(value, { prefix: valuePrefix, suffix: valueSuffix });

  return (
    <div
      className={cn(
        'flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center',
        className,
      )}
    >
      <div className="relative inline-flex size-36 shrink-0 items-center justify-center self-center">
        <svg viewBox="0 0 120 120" aria-hidden="true" className="size-full">
          <circle
            cx={60}
            cy={60}
            r={RADIUS}
            fill="none"
            stroke="currentColor"
            strokeWidth={12}
            className="text-border"
          />
          {arcs.map(({ segment, fraction, offset }) => {
            const isActive = activeId === segment.id;
            const dimmed = activeId !== null && !isActive;
            return (
              <circle
                key={segment.id}
                cx={60}
                cy={60}
                r={RADIUS}
                fill="none"
                stroke="currentColor"
                strokeWidth={isActive ? 16 : 12}
                strokeDasharray={`${(fraction * CIRCUMFERENCE).toFixed(2)} ${CIRCUMFERENCE.toFixed(2)}`}
                strokeDashoffset={(-offset * CIRCUMFERENCE).toFixed(2)}
                transform="rotate(-90 60 60)"
                onMouseEnter={() => setActiveId(segment.id)}
                onMouseLeave={() => setActiveId(null)}
                className={cn(
                  'chart-ring-in cursor-default transition-[stroke-width,opacity]',
                  CHART_TONE_STROKE[segment.tone ?? 'accent'],
                  dimmed && 'opacity-35',
                )}
              />
            );
          })}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
          <span className="font-sans text-base font-semibold tracking-tight text-foreground">
            {active ? format(active.value) : (centerValue ?? format(total))}
          </span>
          <span className="mt-0.5 line-clamp-2 text-[9px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            {active ? active.label : (centerLabel ?? ariaLabel)}
          </span>
        </div>
      </div>

      <ul className="flex min-w-0 flex-1 flex-col gap-1">
        {segments.map((segment) => {
          const isActive = activeId === segment.id;
          return (
            <li key={segment.id}>
              <button
                type="button"
                aria-pressed={isActive}
                onMouseEnter={() => setActiveId(segment.id)}
                onMouseLeave={() => setActiveId(null)}
                onFocus={() => setActiveId(segment.id)}
                onBlur={() => setActiveId(null)}
                onClick={() =>
                  setActiveId((current) =>
                    current === segment.id ? null : segment.id,
                  )
                }
                className={cn(
                  'flex w-full items-center justify-between gap-3 rounded-button px-2 py-1 text-left text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  isActive ? 'bg-background' : 'hover:bg-background/70',
                )}
              >
                <span className="inline-flex min-w-0 items-center gap-2 text-foreground">
                  <span
                    aria-hidden="true"
                    className={cn(
                      'size-2.5 shrink-0 rounded-full',
                      CHART_TONE_STROKE[segment.tone ?? 'accent'],
                      'bg-current',
                    )}
                  />
                  <span className="truncate">{segment.label}</span>
                </span>
                <span className="shrink-0 text-[11px] font-medium tabular-nums text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    {format(segment.value)}
                  </span>{' '}
                  · {formatPercent(segment.value, total)}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="sr-only">
        {ariaLabel}.{' '}
        {segments
          .map(
            (segment) =>
              `${segment.label}: ${format(segment.value)} (${formatPercent(segment.value, total)})`,
          )
          .join('. ')}
      </p>
    </div>
  );
}
