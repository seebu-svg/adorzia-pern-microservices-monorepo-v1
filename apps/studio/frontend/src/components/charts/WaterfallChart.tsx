import { useState } from 'react';
import { cn } from '@adorzia/ui';

import { STUDIO_ILLUSTRATIONS } from '../../data/studioImagery';
import { ChartEmptyState, ChartReadout } from './ChartChrome';
import { formatChartValue } from './chartMath';
import { CHART_TONE_BG, type ChartTone } from './chartTone';

export interface WaterfallStep {
  readonly id: string;
  readonly label: string;
  readonly value: number;
  readonly kind: 'start' | 'increase' | 'decrease' | 'total';
  readonly tone?: ChartTone;
}

export interface WaterfallChartProps {
  steps: readonly WaterfallStep[];
  ariaLabel: string;
  valuePrefix?: string;
  valueSuffix?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyIllustration?: string;
  heightClassName?: string;
  className?: string;
}

interface ComputedStep {
  step: WaterfallStep;
  start: number;
  end: number;
  tone: ChartTone;
}

/** Floating-bar financial waterfall showing how a balance moves step by step. */
export function WaterfallChart({
  steps,
  ariaLabel,
  valuePrefix = '',
  valueSuffix = '',
  emptyTitle = 'No ledger movements in this period',
  emptyDescription = 'Cleared milestones and payouts will chart here.',
  emptyIllustration = STUDIO_ILLUSTRATIONS.emptyLibrary,
  heightClassName = 'h-48',
  className,
}: WaterfallChartProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const format = (value: number) =>
    formatChartValue(value, { prefix: valuePrefix, suffix: valueSuffix });

  if (steps.length === 0) {
    return (
      <ChartEmptyState
        title={emptyTitle}
        description={emptyDescription}
        illustration={emptyIllustration}
        className={className}
      />
    );
  }

  let running = 0;
  const computed: ComputedStep[] = steps.map((step) => {
    let start = 0;
    let end = 0;
    if (step.kind === 'start') {
      start = 0;
      end = step.value;
      running = step.value;
    } else if (step.kind === 'increase') {
      start = running;
      end = running + step.value;
      running = end;
    } else if (step.kind === 'decrease') {
      start = running - step.value;
      end = running;
      running = start;
    } else if (step.kind === 'total') {
      start = 0;
      end = running;
    }
    const defaultTone: ChartTone =
      step.kind === 'increase'
        ? 'success'
        : step.kind === 'decrease'
          ? 'warning'
          : step.kind === 'total'
            ? 'primary'
            : 'accent';
    return { step, start, end, tone: step.tone ?? defaultTone };
  });

  const max = Math.max(
    1,
    ...computed.map((entry) => Math.max(entry.start, entry.end)),
  );
  const heightPct = (value: number) =>
    Math.max(0, Math.min(100, (value / max) * 100));
  const active = computed.find((entry) => entry.step.id === activeId) ?? null;

  const summary = `${ariaLabel}. ${computed
    .map((entry) => {
      const sign =
        entry.step.kind === 'increase'
          ? '+'
          : entry.step.kind === 'decrease'
            ? '−'
            : '';
      const shown = entry.step.kind === 'total' ? entry.end : entry.step.value;
      return `${entry.step.label}: ${sign}${format(shown)} (running total ${format(entry.end)})`;
    })
    .join('. ')}`;

  return (
    <div className={cn('flex min-w-0 flex-col gap-3', className)}>
      <div className={cn('relative', heightClassName)}>
        <div aria-hidden="true" className="absolute inset-0">
          {[0, 25, 50, 75, 100].map((tick) => (
            <span
              key={tick}
              className="absolute inset-x-0 border-t border-border"
              style={{ bottom: `${tick}%` }}
            />
          ))}
        </div>
        <div className="relative flex h-full items-stretch gap-1.5 sm:gap-3">
          {computed.map((entry, index) => {
            const bottom = heightPct(entry.start);
            const height = Math.max(
              entry.step.kind === 'total' || entry.step.kind === 'start'
                ? 1
                : 0.6,
              heightPct(entry.end - entry.start),
            );
            const isActive = activeId === entry.step.id;
            const previous = index > 0 ? computed[index - 1] : null;
            return (
              <button
                key={entry.step.id}
                type="button"
                aria-pressed={isActive}
                aria-label={`${entry.step.label}: ${format(entry.step.value)}`}
                onMouseEnter={() => setActiveId(entry.step.id)}
                onMouseLeave={() => setActiveId(null)}
                onFocus={() => setActiveId(entry.step.id)}
                onBlur={() => setActiveId(null)}
                onClick={() =>
                  setActiveId((current) =>
                    current === entry.step.id ? null : entry.step.id,
                  )
                }
                className="relative h-full min-w-0 flex-1 border-0 bg-transparent p-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-ring"
              >
                {previous ? (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 border-t border-dashed border-muted-foreground/50"
                    style={{ bottom: `${heightPct(previous.end)}%` }}
                  />
                ) : null}
                <span
                  aria-hidden="true"
                  className={cn(
                    'chart-bar-rise absolute inset-x-1 rounded-[4px] transition-opacity sm:inset-x-2',
                    CHART_TONE_BG[entry.tone],
                    isActive ? 'opacity-100' : 'opacity-85',
                  )}
                  style={{ bottom: `${bottom}%`, height: `${height}%` }}
                />
              </button>
            );
          })}
        </div>
      </div>
      <div className="flex gap-1.5 sm:gap-3" aria-hidden="true">
        {computed.map((entry) => (
          <div key={entry.step.id} className="min-w-0 flex-1 text-center">
            <p className="truncate text-[10px] font-medium uppercase tracking-[0.06em] text-muted-foreground">
              {entry.step.label}
            </p>
            <p className="mt-0.5 truncate text-[10px] font-semibold tabular-nums text-foreground">
              {entry.step.kind === 'increase'
                ? '+'
                : entry.step.kind === 'decrease'
                  ? '−'
                  : ''}
              {format(
                entry.step.kind === 'total' ? entry.end : entry.step.value,
              )}
            </p>
          </div>
        ))}
      </div>
      <ChartReadout>
        {active
          ? `${active.step.label}: ${
              active.step.kind === 'increase'
                ? 'added'
                : active.step.kind === 'decrease'
                  ? 'deducted'
                  : 'balance'
            } ${format(
              active.step.kind === 'total' ? active.end : active.step.value,
            )} · running total ${format(active.end)}`
          : 'Hover or focus a bar to see how the balance moves.'}
      </ChartReadout>
      <p className="sr-only">{summary}</p>
    </div>
  );
}
