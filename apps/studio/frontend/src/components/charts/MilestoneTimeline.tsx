import { useState, type CSSProperties } from 'react';
import { cn } from '@adorzia/ui';

import { STUDIO_ILLUSTRATIONS } from '../../data/studioImagery';
import { ChartEmptyState, ChartReadout } from './ChartChrome';
import { clamp, formatChartValue } from './chartMath';
import { CHART_TONE_BG, type ChartTone } from './chartTone';

export interface Milestone {
  readonly id: string;
  readonly label: string;
  readonly value: number;
  readonly description?: string;
  readonly tone?: ChartTone;
}

export interface MilestoneTimelineProps {
  milestones: readonly Milestone[];
  currentValue: number;
  ariaLabel: string;
  currentLabel?: string;
  valuePrefix?: string;
  valueSuffix?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyIllustration?: string;
  className?: string;
}

/** Horizontal progress track with tier milestones and a current-position marker. */
export function MilestoneTimeline({
  milestones,
  currentValue,
  ariaLabel,
  currentLabel = 'You are here',
  valuePrefix = '',
  valueSuffix = '',
  emptyTitle = 'No milestones defined yet',
  emptyDescription = 'Tier milestones appear once a track is configured.',
  emptyIllustration = STUDIO_ILLUSTRATIONS.achievementLaurel,
  className,
}: MilestoneTimelineProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const format = (value: number) =>
    formatChartValue(value, { prefix: valuePrefix, suffix: valueSuffix });

  if (milestones.length === 0) {
    return (
      <ChartEmptyState
        title={emptyTitle}
        description={emptyDescription}
        illustration={emptyIllustration}
        className={className}
      />
    );
  }

  const max = Math.max(1, currentValue, ...milestones.map((m) => m.value));
  const pct = (value: number) => clamp((value / max) * 100, 0, 100);
  const currentPct = pct(currentValue);
  const active = milestones.find((milestone) => milestone.id === activeId);

  return (
    <div className={cn('flex min-w-0 flex-col gap-2', className)}>
      <div className="overflow-x-auto px-1 pb-1 pt-8">
        <div className="relative min-w-[320px]">
          <div className="relative h-2 rounded-full bg-border">
            <span
              aria-hidden="true"
              className="chart-funnel-bar absolute inset-y-0 left-0 rounded-full bg-primary/70"
              style={{ '--bar-width': `${currentPct}%` } as CSSProperties}
            />
            <span
              aria-hidden="true"
              className="absolute -top-7 -translate-x-1/2"
              style={{ left: `${currentPct}%` }}
            >
              <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-primary/40 bg-primary/10 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-primary">
                {currentLabel}
              </span>
            </span>
            <span
              aria-hidden="true"
              className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-card bg-primary"
              style={{ left: `${currentPct}%` }}
            />
            {milestones.map((milestone) => {
              const position = pct(milestone.value);
              const reached = currentValue >= milestone.value;
              const isActive = activeId === milestone.id;
              const labelPos = clamp(position, 11, 89);
              return (
                <div key={milestone.id}>
                  <button
                    type="button"
                    aria-pressed={isActive}
                    aria-label={`${milestone.label}: ${format(milestone.value)}${reached ? ', reached' : ''}`}
                    onMouseEnter={() => setActiveId(milestone.id)}
                    onMouseLeave={() => setActiveId(null)}
                    onFocus={() => setActiveId(milestone.id)}
                    onBlur={() => setActiveId(null)}
                    onClick={() =>
                      setActiveId((current) =>
                        current === milestone.id ? null : milestone.id,
                      )
                    }
                    className={cn(
                      'absolute top-1/2 z-10 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-card transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      reached
                        ? CHART_TONE_BG[milestone.tone ?? 'accent']
                        : 'bg-muted-foreground/30',
                      isActive && 'scale-125 ring-2 ring-ring',
                    )}
                    style={{ left: `${position}%` }}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute mt-3.5 -translate-x-1/2 text-center"
                    style={{ left: `${labelPos}%` }}
                  >
                    <span
                      className={cn(
                        'block whitespace-nowrap text-[10px] font-semibold',
                        reached ? 'text-foreground' : 'text-muted-foreground',
                      )}
                    >
                      {milestone.label}
                    </span>
                    <span className="block whitespace-nowrap text-[9px] tabular-nums text-muted-foreground">
                      {format(milestone.value)}
                    </span>
                  </span>
                </div>
              );
            })}
          </div>
          <div className="h-9" aria-hidden="true" />
        </div>
      </div>
      <ChartReadout>
        {active
          ? `${active.label}: ${format(active.value)} · ${currentValue >= active.value ? 'reached' : `${format(active.value - currentValue)} to go`}${active.description ? ` · ${active.description}` : ''}`
          : `${ariaLabel}: ${format(currentValue)} of ${format(max)}`}
      </ChartReadout>
      <p className="sr-only">
        {ariaLabel}. Current ${format(currentValue)}. Milestones:{' '}
        {milestones
          .map(
            (milestone) => `${milestone.label} at ${format(milestone.value)}`,
          )
          .join(', ')}
        .
      </p>
    </div>
  );
}
