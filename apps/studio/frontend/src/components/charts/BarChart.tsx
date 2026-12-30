import { useState } from 'react';
import { cn } from '@adorzia/ui';

import { STUDIO_ILLUSTRATIONS } from '../../data/studioImagery';
import { ChartEmptyState, ChartLegend, ChartTooltip } from './ChartChrome';
import { axisTicks, formatChartValue } from './chartMath';
import { CHART_TONE_BG, type ChartTone } from './chartTone';

export interface BarSeries {
  readonly id: string;
  readonly name: string;
  readonly values: readonly number[];
  readonly tone?: ChartTone;
}

export interface BarChartProps {
  labels: readonly string[];
  series: readonly BarSeries[];
  ariaLabel: string;
  /** Stack series vertically within each column; otherwise grouped. */
  stacked?: boolean;
  /** Fixed upper bound, e.g. 100 for scores. */
  maxValue?: number;
  valuePrefix?: string;
  valueSuffix?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyIllustration?: string;
  heightClassName?: string;
  className?: string;
}

/** Labelled column chart supporting single, grouped and stacked series. */
export function BarChart({
  labels,
  series,
  ariaLabel,
  stacked = false,
  maxValue,
  valuePrefix = '',
  valueSuffix = '',
  emptyTitle = 'No values to compare yet',
  emptyDescription = 'Values appear here once records are available.',
  emptyIllustration = STUDIO_ILLUSTRATIONS.emptyStylebox,
  heightClassName = 'h-44',
  className,
}: BarChartProps) {
  const [hidden, setHidden] = useState<readonly string[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const usable = series.filter((entry) => entry.values.length > 0);
  const visible = usable.filter((entry) => !hidden.includes(entry.id));
  const count = Math.max(
    labels.length,
    ...usable.map((e) => e.values.length),
    0,
  );
  const empty = count === 0 || usable.length === 0 || visible.length === 0;
  const format = (value: number) =>
    formatChartValue(value, { prefix: valuePrefix, suffix: valueSuffix });

  const columnTotals = Array.from({ length: count }, (_, index) =>
    stacked
      ? visible.reduce((sum, entry) => sum + (entry.values[index] ?? 0), 0)
      : 0,
  );
  const rawMax = empty
    ? 1
    : stacked
      ? Math.max(1, ...columnTotals)
      : Math.max(
          1,
          ...visible.flatMap((entry) => entry.values.slice(0, count)),
        );
  const ticks = maxValue ? axisTicks(maxValue, 4) : axisTicks(rawMax, 4);
  const top = maxValue ?? ticks[ticks.length - 1] ?? 1;
  const heightPct = (value: number) =>
    Math.max(0, Math.min(100, (value / top) * 100));

  const toggleSeries = (id: string) => {
    setHidden((current) =>
      current.includes(id)
        ? current.filter((entry) => entry !== id)
        : [...current, id],
    );
  };

  const activeRows = visible.map((entry) => ({
    label: entry.name,
    tone: entry.tone ?? 'accent',
    value: format(entry.values[activeIndex ?? 0] ?? 0),
  }));
  if (stacked) {
    activeRows.push({
      label: 'Total',
      tone: 'muted',
      value: format(columnTotals[activeIndex ?? 0] ?? 0),
    });
  }

  const summary = `${ariaLabel}. ${visible
    .map(
      (entry) =>
        `${entry.name}: ${entry.values
          .slice(0, count)
          .map((value) => format(value))
          .join(', ')}`,
    )
    .join('. ')}`;

  return (
    <div className={cn('flex min-w-0 flex-col gap-3', className)}>
      {series.length > 1 ? (
        <ChartLegend
          items={series.map((entry) => ({
            id: entry.id,
            label: entry.name,
            tone: entry.tone ?? 'accent',
          }))}
          activeIds={visible.map((entry) => entry.id)}
          onToggle={toggleSeries}
        />
      ) : null}

      {empty ? (
        <ChartEmptyState
          title={emptyTitle}
          description={emptyDescription}
          illustration={emptyIllustration}
        />
      ) : (
        <>
          <div className="flex gap-2">
            <div
              className={cn(
                'flex w-9 shrink-0 flex-col justify-between text-right text-[10px] tabular-nums text-muted-foreground',
                heightClassName,
              )}
              aria-hidden="true"
            >
              {[...ticks].reverse().map((tick) => (
                <span key={tick}>
                  {valuePrefix}
                  {tick >= 1000
                    ? `${(tick / 1000).toFixed(1).replace(/\.0$/, '')}k`
                    : tick}
                </span>
              ))}
            </div>
            <div className="min-w-0 flex-1">
              <div className={cn('relative', heightClassName)}>
                <div aria-hidden="true" className="absolute inset-0">
                  {ticks.map((tick) => (
                    <span
                      key={tick}
                      className="absolute inset-x-0 border-t border-border"
                      style={{ bottom: `${heightPct(tick)}%` }}
                    />
                  ))}
                </div>
                <div className="relative flex h-full items-stretch gap-1.5 sm:gap-2">
                  {Array.from({ length: count }, (_, index) => {
                    const label = labels[index] ?? `${index + 1}`;
                    const valueText = visible
                      .map(
                        (entry) =>
                          `${entry.name} ${format(entry.values[index] ?? 0)}`,
                      )
                      .join(', ');
                    return (
                      <button
                        key={`${label}-${index}`}
                        type="button"
                        aria-label={`${label}: ${valueText}`}
                        onMouseEnter={() => setActiveIndex(index)}
                        onMouseLeave={() => setActiveIndex(null)}
                        onFocus={() => setActiveIndex(index)}
                        onBlur={() => setActiveIndex(null)}
                        onTouchStart={() => setActiveIndex(index)}
                        className="group relative flex h-full min-w-0 flex-1 cursor-default items-end justify-center border-0 bg-transparent p-0 focus-visible:bg-accent/10 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-ring"
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            'flex h-full w-full max-w-10 items-end justify-center',
                            stacked ? 'flex-col-reverse' : 'gap-0.5',
                          )}
                        >
                          {visible.map((entry, entryIndex) => {
                            const value = Math.max(0, entry.values[index] ?? 0);
                            const pct = heightPct(value);
                            const isTopStack =
                              stacked && entryIndex === visible.length - 1;
                            return (
                              <span
                                key={entry.id}
                                className={cn(
                                  'chart-bar-grow block transition-opacity',
                                  CHART_TONE_BG[entry.tone ?? 'accent'],
                                  stacked ? 'w-full' : 'h-full min-w-0 flex-1',
                                  stacked && isTopStack && 'rounded-t-[4px]',
                                  !stacked && 'rounded-t-[4px]',
                                  activeIndex !== null &&
                                    activeIndex !== index &&
                                    'opacity-55',
                                )}
                                style={
                                  stacked
                                    ? { height: `${pct}%` }
                                    : { height: `${pct}%` }
                                }
                              />
                            );
                          })}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {activeIndex !== null ? (
                  <ChartTooltip
                    label={labels[activeIndex] ?? `Column ${activeIndex + 1}`}
                    leftPercent={
                      count <= 1 ? 50 : ((activeIndex + 0.5) / count) * 100
                    }
                    rows={activeRows}
                  />
                ) : null}
              </div>
              <div
                className="mt-1.5 flex gap-1.5 text-[10px] font-medium uppercase tracking-[0.08em] text-muted-foreground sm:gap-2"
                aria-hidden="true"
              >
                {Array.from({ length: count }, (_, index) => (
                  <span
                    key={index}
                    className="min-w-0 flex-1 truncate text-center"
                  >
                    {labels[index] ?? index + 1}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <p className="sr-only">{summary}</p>
        </>
      )}
    </div>
  );
}
