import { useState, type CSSProperties } from 'react';
import { cn } from '@adorzia/ui';

import { STUDIO_ILLUSTRATIONS } from '../../data/studioImagery';
import { ChartEmptyState, ChartReadout } from './ChartChrome';
import { formatChartValue, formatPercent } from './chartMath';
import { CHART_TONE_BG, type ChartTone } from './chartTone';

export interface FunnelStage {
  readonly id: string;
  readonly label: string;
  readonly value: number;
  readonly tone?: ChartTone;
  readonly hint?: string;
}

export interface FunnelChartProps {
  stages: readonly FunnelStage[];
  ariaLabel: string;
  valueSuffix?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyIllustration?: string;
  className?: string;
}

/** Ordered conversion funnel with stage-to-stage percentages and details. */
export function FunnelChart({
  stages,
  ariaLabel,
  valueSuffix = '',
  emptyTitle = 'No pipeline activity yet',
  emptyDescription = 'Stages fill in as records move through the workflow.',
  emptyIllustration = STUDIO_ILLUSTRATIONS.emptyMessages,
  className,
}: FunnelChartProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const max = Math.max(1, ...stages.map((stage) => stage.value));
  const hasData = stages.length > 0 && stages.some((stage) => stage.value > 0);
  const activeIndex = stages.findIndex((stage) => stage.id === activeId);
  const active = activeIndex >= 0 ? stages[activeIndex] : null;
  const format = (value: number) =>
    formatChartValue(value, { suffix: valueSuffix });

  if (!hasData) {
    return (
      <ChartEmptyState
        title={emptyTitle}
        description={emptyDescription}
        illustration={emptyIllustration}
        className={className}
      />
    );
  }

  return (
    <div className={cn('flex min-w-0 flex-col gap-2', className)}>
      <ol aria-label={ariaLabel} className="flex flex-col gap-2">
        {stages.map((stage, index) => {
          const previous = index > 0 ? stages[index - 1] : null;
          const width = Math.max(4, (stage.value / max) * 100);
          const conversion = previous
            ? formatPercent(stage.value, previous.value)
            : '100%';
          const isActive = activeId === stage.id;
          return (
            <li key={stage.id}>
              <button
                type="button"
                aria-pressed={isActive}
                onMouseEnter={() => setActiveId(stage.id)}
                onMouseLeave={() => setActiveId(null)}
                onFocus={() => setActiveId(stage.id)}
                onBlur={() => setActiveId(null)}
                onClick={() =>
                  setActiveId((current) =>
                    current === stage.id ? null : stage.id,
                  )
                }
                className={cn(
                  'group flex w-full flex-col gap-1 rounded-button border px-3 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  isActive
                    ? 'border-accent/50 bg-accent/10'
                    : 'border-border bg-background/50 hover:border-accent/40',
                )}
              >
                <span className="flex items-baseline justify-between gap-3">
                  <span className="min-w-0 truncate text-xs font-semibold text-foreground">
                    {stage.label}
                  </span>
                  <span className="shrink-0 text-[11px] font-semibold tabular-nums text-foreground">
                    {format(stage.value)}
                    {previous ? (
                      <span className="ml-2 font-medium text-muted-foreground">
                        {conversion} of {previous.label}
                      </span>
                    ) : null}
                  </span>
                </span>
                <span className="relative block h-2 w-full overflow-hidden rounded-full bg-border">
                  <span
                    aria-hidden="true"
                    className={cn(
                      'chart-funnel-bar block h-full rounded-full',
                      CHART_TONE_BG[stage.tone ?? 'primary'],
                    )}
                    style={{ '--bar-width': `${width}%` } as CSSProperties}
                  />
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <ChartReadout>
        {active
          ? `${active.label}: ${format(active.value)}${
              activeIndex > 0
                ? ` · ${formatPercent(active.value, stages[activeIndex - 1]!.value)} of ${stages[activeIndex - 1]!.label}`
                : ' · starting stage'
            }${active.hint ? ` · ${active.hint}` : ''}`
          : 'Hover or focus a stage to inspect conversion.'}
      </ChartReadout>
      <p className="sr-only">
        {ariaLabel}.{' '}
        {stages
          .map((stage) => `${stage.label}: ${format(stage.value)}`)
          .join('. ')}
      </p>
    </div>
  );
}
