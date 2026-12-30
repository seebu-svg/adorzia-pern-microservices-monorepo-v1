import { useState } from 'react';
import { cn } from '@adorzia/ui';

import { STUDIO_ILLUSTRATIONS } from '../../data/studioImagery';
import {
  ChartEmptyState,
  ChartLegend,
  ChartTooltip,
  DateRangeFilter,
  type DateRangeOption,
} from './ChartChrome';
import {
  axisTicks,
  clamp,
  formatChartValue,
  smoothPath,
  visibleLabelIndexes,
  type ChartPoint,
} from './chartMath';
import { CHART_TONE_STROKE, type ChartTone } from './chartTone';

export interface AreaSeries {
  readonly id: string;
  readonly name: string;
  readonly values: readonly number[];
  readonly tone?: ChartTone;
}

export interface AreaChartProps {
  labels: readonly string[];
  series: readonly AreaSeries[];
  ariaLabel: string;
  valuePrefix?: string;
  valueSuffix?: string;
  ranges?: readonly DateRangeOption[];
  range?: string;
  onRangeChange?: (id: string) => void;
  rangeAriaLabel?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyIllustration?: string;
  heightClassName?: string;
  className?: string;
}

/**
 * Responsive smooth area chart with grid lines, date-range control, legend
 * toggling and hover/focus tooltips. Uses a normalised 100×100 coordinate
 * system so plot interactions stay aligned at any width.
 */
export function AreaChart({
  labels,
  series,
  ariaLabel,
  valuePrefix = '',
  valueSuffix = '',
  ranges,
  range,
  onRangeChange,
  rangeAriaLabel = 'Date range',
  emptyTitle = 'No activity in this range',
  emptyDescription = 'Try another date range or check back once new data lands.',
  emptyIllustration = STUDIO_ILLUSTRATIONS.emptyStylebox,
  heightClassName = 'h-44',
  className,
}: AreaChartProps) {
  const [hidden, setHidden] = useState<readonly string[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const usable = series.filter((entry) => entry.values.length > 0);
  const visible = usable.filter((entry) => !hidden.includes(entry.id));
  const count = Math.max(
    labels.length,
    ...usable.map((entry) => entry.values.length),
    0,
  );
  const format = (value: number) =>
    formatChartValue(value, { prefix: valuePrefix, suffix: valueSuffix });

  const empty = count === 0 || usable.length === 0 || visible.length === 0;
  const maxValue = empty
    ? 1
    : Math.max(1, ...visible.flatMap((entry) => entry.values));
  const ticks = axisTicks(maxValue, 4);
  const top = ticks[ticks.length - 1] ?? 1;

  const xFor = (index: number) =>
    count <= 1 ? 50 : (index / (count - 1)) * 100;
  const yFor = (value: number) => clamp(100 - (value / top) * 100, 0, 100);

  const toggleSeries = (id: string) => {
    setHidden((current) =>
      current.includes(id)
        ? current.filter((entry) => entry !== id)
        : [...current, id],
    );
  };

  const visibleTicks = [...ticks].reverse();
  const labelIndexes = visibleLabelIndexes(count, 6);
  const activeRows = visible.map((entry) => ({
    id: entry.id,
    label: entry.name,
    tone: entry.tone ?? 'accent',
    value:
      entry.values[Math.min(activeIndex ?? 0, entry.values.length - 1)] ?? 0,
  }));
  const summary = `${ariaLabel}. ${visible
    .map(
      (entry) =>
        `${entry.name}: ${entry.values.map((value) => format(value)).join(', ')}`,
    )
    .join('. ')}`;

  return (
    <div className={cn('flex min-w-0 flex-col gap-3', className)}>
      {series.length > 1 || (ranges && range && onRangeChange) ? (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <ChartLegend
            items={series.map((entry) => ({
              id: entry.id,
              label: entry.name,
              tone: entry.tone ?? 'accent',
            }))}
            activeIds={visible.map((entry) => entry.id)}
            onToggle={toggleSeries}
          />
          {ranges && range && onRangeChange ? (
            <DateRangeFilter
              options={ranges}
              value={range}
              onChange={onRangeChange}
              ariaLabel={rangeAriaLabel}
            />
          ) : null}
        </div>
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
              {visibleTicks.map((tick) => (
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
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="absolute inset-0 size-full overflow-visible"
                >
                  {ticks.map((tick) => (
                    <line
                      key={tick}
                      x1={0}
                      x2={100}
                      y1={yFor(tick)}
                      y2={yFor(tick)}
                      stroke="currentColor"
                      strokeWidth={1}
                      vectorEffect="non-scaling-stroke"
                      className="text-border"
                    />
                  ))}
                  {visible.map((entry) => {
                    const points: ChartPoint[] = entry.values
                      .slice(0, count)
                      .map((value, index) => ({
                        x: xFor(index),
                        y: yFor(value),
                      }));
                    if (points.length === 0) return null;
                    const linePath = smoothPath(points);
                    const first = points[0]!;
                    const last = points[points.length - 1]!;
                    const areaPath = `${linePath} L ${last.x} 100 L ${first.x} 100 Z`;
                    return (
                      <g
                        key={entry.id}
                        className={CHART_TONE_STROKE[entry.tone ?? 'accent']}
                      >
                        <path
                          d={areaPath}
                          fill="currentColor"
                          fillOpacity={0.12}
                          stroke="none"
                          className="chart-area-in"
                        />
                        <path
                          d={linePath}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2.25}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          vectorEffect="non-scaling-stroke"
                          className="chart-line-in"
                        />
                      </g>
                    );
                  })}
                  {activeIndex !== null ? (
                    <line
                      x1={xFor(activeIndex)}
                      x2={xFor(activeIndex)}
                      y1={0}
                      y2={100}
                      stroke="currentColor"
                      strokeWidth={1}
                      strokeDasharray="3 3"
                      vectorEffect="non-scaling-stroke"
                      className="text-muted-foreground"
                    />
                  ) : null}
                </svg>

                {activeIndex !== null
                  ? visible.map((entry) => {
                      const value =
                        entry.values[
                          Math.min(activeIndex, entry.values.length - 1)
                        ];
                      if (value === undefined) return null;
                      return (
                        <span
                          key={entry.id}
                          aria-hidden="true"
                          className={cn(
                            'pointer-events-none absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-current ring-2 ring-card',
                            CHART_TONE_STROKE[entry.tone ?? 'accent'],
                          )}
                          style={{
                            left: `${xFor(activeIndex)}%`,
                            top: `${yFor(value)}%`,
                          }}
                        />
                      );
                    })
                  : null}

                <div className="absolute inset-0 flex">
                  {Array.from({ length: count }, (_, index) => {
                    const label = labels[index] ?? `${index + 1}`;
                    const valueText = visible
                      .map((entry) => {
                        const value =
                          entry.values[
                            Math.min(index, entry.values.length - 1)
                          ] ?? 0;
                        return `${entry.name} ${format(value)}`;
                      })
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
                        className="h-full flex-1 cursor-default border-0 bg-transparent p-0 transition-colors hover:bg-accent/5 focus-visible:bg-accent/10 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-ring"
                      />
                    );
                  })}
                </div>

                {activeIndex !== null ? (
                  <ChartTooltip
                    label={labels[activeIndex] ?? `Point ${activeIndex + 1}`}
                    leftPercent={xFor(activeIndex)}
                    rows={activeRows.map((row) => ({
                      label: row.label,
                      value: format(row.value),
                      tone: row.tone,
                    }))}
                  />
                ) : null}
              </div>

              <div
                className="relative mt-1.5 h-3 text-[10px] font-medium uppercase tracking-[0.08em] text-muted-foreground"
                aria-hidden="true"
              >
                {labelIndexes.map((index) => (
                  <span
                    key={index}
                    className="absolute -translate-x-1/2 truncate whitespace-nowrap"
                    style={{ left: `${clamp(xFor(index), 5, 95)}%` }}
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
