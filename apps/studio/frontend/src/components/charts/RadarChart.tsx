import { useState } from 'react';
import { cn } from '@adorzia/ui';

import { STUDIO_ILLUSTRATIONS } from '../../data/studioImagery';
import { ChartEmptyState, ChartLegend, ChartReadout } from './ChartChrome';
import { clamp, formatChartValue, formatPercent } from './chartMath';
import { CHART_TONE_STROKE, type ChartTone } from './chartTone';

export interface RadarAxis {
  readonly label: string;
  readonly max?: number;
}

export interface RadarSeries {
  readonly id: string;
  readonly name: string;
  readonly values: readonly number[];
  readonly tone?: ChartTone;
}

export interface RadarChartProps {
  axes: readonly RadarAxis[];
  series: readonly RadarSeries[];
  ariaLabel: string;
  valueSuffix?: string;
  levels?: number;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyIllustration?: string;
  className?: string;
}

const RADIUS = 74;
const LABEL_RADIUS = 88;

function truncateLabel(label: string, max = 15): string {
  return label.length > max ? `${label.slice(0, max - 1)}…` : label;
}

/** Multi-axis radar chart for skill and evaluation comparisons. */
export function RadarChart({
  axes,
  series,
  ariaLabel,
  valueSuffix = '',
  levels = 4,
  emptyTitle = 'Not enough criteria to chart',
  emptyDescription = 'Radar comparisons need at least three scored dimensions.',
  emptyIllustration = STUDIO_ILLUSTRATIONS.emptyStylebox,
  className,
}: RadarChartProps) {
  const [hidden, setHidden] = useState<readonly string[]>([]);
  const [activePoint, setActivePoint] = useState<{
    seriesId: string;
    axisIndex: number;
  } | null>(null);

  const usable = series.filter(
    (entry) => entry.values.length >= axes.length && axes.length >= 3,
  );
  const visible = usable.filter((entry) => !hidden.includes(entry.id));
  const empty = axes.length < 3 || usable.length === 0 || visible.length === 0;

  if (empty) {
    return (
      <ChartEmptyState
        title={emptyTitle}
        description={emptyDescription}
        illustration={emptyIllustration}
        className={className}
      />
    );
  }

  const axisMax = (index: number) => Math.max(1, axes[index]?.max ?? 100);
  const angleFor = (index: number) =>
    -Math.PI / 2 + (index * 2 * Math.PI) / axes.length;
  const point = (index: number, value: number) => {
    const ratio = clamp(value / axisMax(index), 0, 1);
    const angle = angleFor(index);
    return {
      x: Math.cos(angle) * ratio * RADIUS,
      y: Math.sin(angle) * ratio * RADIUS,
    };
  };

  const format = (value: number) =>
    formatChartValue(value, { suffix: valueSuffix });

  const toggleSeries = (id: string) => {
    setHidden((current) =>
      current.includes(id)
        ? current.filter((entry) => entry !== id)
        : [...current, id],
    );
  };

  const activeSeries = activePoint
    ? visible.find((entry) => entry.id === activePoint.seriesId)
    : null;
  const activeAxis = activePoint ? axes[activePoint.axisIndex] : null;
  const activeValue =
    activePoint && activeSeries
      ? activeSeries.values[activePoint.axisIndex]
      : undefined;

  const summary = `${ariaLabel}. ${visible
    .map(
      (entry) =>
        `${entry.name}: ${axes
          .map(
            (axis, index) =>
              `${axis.label} ${format(entry.values[index] ?? 0)}`,
          )
          .join(', ')}`,
    )
    .join('. ')}`;

  return (
    <div className={cn('flex min-w-0 flex-col gap-2.5', className)}>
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

      <svg
        viewBox="-135 -122 270 244"
        role="img"
        aria-label={ariaLabel}
        className="mx-auto h-auto w-full max-w-[19rem] overflow-visible"
      >
        {Array.from({ length: levels }, (_, levelIndex) => {
          const fraction = (levelIndex + 1) / levels;
          const points = axes
            .map((_, axisIndex) => {
              const angle = angleFor(axisIndex);
              return `${(Math.cos(angle) * RADIUS * fraction).toFixed(1)},${(Math.sin(angle) * RADIUS * fraction).toFixed(1)}`;
            })
            .join(' ');
          return (
            <polygon
              key={levelIndex}
              points={points}
              fill="none"
              stroke="currentColor"
              strokeWidth={1}
              className="text-border"
            />
          );
        })}

        {axes.map((axis, index) => {
          const angle = angleFor(index);
          const endX = Math.cos(angle) * RADIUS;
          const endY = Math.sin(angle) * RADIUS;
          const labelX = Math.cos(angle) * LABEL_RADIUS;
          const labelY = Math.sin(angle) * LABEL_RADIUS;
          const anchor =
            Math.abs(labelX) < 6 ? 'middle' : labelX > 0 ? 'start' : 'end';
          return (
            <g key={axis.label}>
              <line
                x1={0}
                y1={0}
                x2={endX}
                y2={endY}
                stroke="currentColor"
                strokeWidth={1}
                className="text-border"
              />
              <text
                x={labelX}
                y={labelY}
                textAnchor={anchor}
                dominantBaseline="middle"
                className="fill-muted-foreground text-[9px] font-medium"
                style={{ fontSize: '9px' }}
              >
                {truncateLabel(axis.label)}
              </text>
            </g>
          );
        })}

        {visible.map((entry) => {
          const polygon = axes
            .map((_, index) => {
              const p = point(index, entry.values[index] ?? 0);
              return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
            })
            .join(' ');
          return (
            <g
              key={entry.id}
              className={CHART_TONE_STROKE[entry.tone ?? 'accent']}
            >
              <polygon
                points={polygon}
                fill="currentColor"
                fillOpacity={0.14}
                stroke="currentColor"
                strokeWidth={2}
                strokeLinejoin="round"
                className="chart-area-in"
              />
              {axes.map((axis, index) => {
                const value = entry.values[index] ?? 0;
                const p = point(index, value);
                const focused =
                  activePoint?.seriesId === entry.id &&
                  activePoint.axisIndex === index;
                return (
                  <circle
                    key={`${entry.id}-${axis.label}`}
                    cx={p.x}
                    cy={p.y}
                    r={focused ? 4.5 : 3}
                    tabIndex={0}
                    role="button"
                    aria-label={`${entry.name}, ${axis.label}: ${format(value)}`}
                    fill="currentColor"
                    stroke="var(--card)"
                    strokeWidth={1.5}
                    onMouseEnter={() =>
                      setActivePoint({ seriesId: entry.id, axisIndex: index })
                    }
                    onMouseLeave={() => setActivePoint(null)}
                    onFocus={() =>
                      setActivePoint({ seriesId: entry.id, axisIndex: index })
                    }
                    onBlur={() => setActivePoint(null)}
                    className="cursor-default outline-none transition-[r] focus-visible:stroke-[var(--ring)]"
                  >
                    <title>{`${entry.name} · ${axis.label}: ${format(value)}`}</title>
                  </circle>
                );
              })}
            </g>
          );
        })}
      </svg>

      <ChartReadout className="text-center">
        {activeSeries && activeAxis && activeValue !== undefined
          ? `${activeSeries.name} · ${activeAxis.label}: ${format(activeValue)} (${formatPercent(activeValue, axisMax(activePoint!.axisIndex))} of scale)`
          : 'Hover or focus a point to inspect scores.'}
      </ChartReadout>
      <p className="sr-only">{summary}</p>
    </div>
  );
}
