import type { ReactNode } from 'react';

import { cn } from '../utils/cn.js';
import {
  TONE_BG_CLASS,
  TONE_STRONG_TEXT_CLASS,
  TONE_TEXT_CLASS,
} from './tone.js';
import type { DashboardTone } from './types.js';

export interface BarChartDatum {
  label: string;
  value: number;
  tone?: DashboardTone;
  hint?: string;
}

export interface BarChartProps {
  data: readonly BarChartDatum[];
  ariaLabel: string;
  valueSuffix?: string;
  className?: string;
}

/** Lightweight CSS bar chart for categorical distributions. */
export function BarChart({
  data,
  ariaLabel,
  valueSuffix = '',
  className,
}: BarChartProps) {
  const max = Math.max(1, ...data.map((datum) => datum.value));

  return (
    <figure
      role="img"
      aria-label={ariaLabel}
      className={cn('flex min-w-0 flex-col gap-3', className)}
    >
      <div className="flex h-40 items-end gap-2 sm:gap-3" aria-hidden="true">
        {data.map((datum) => {
          const height =
            datum.value > 0
              ? Math.max(6, Math.round((datum.value / max) * 100))
              : 0;
          return (
            <div
              key={datum.label}
              className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1.5"
              title={
                datum.hint ??
                `${datum.label}: ${datum.value}${valueSuffix}`
              }
            >
              <span className="text-[11px] font-semibold text-foreground">
                {datum.value}
                {valueSuffix}
              </span>
              <div className="flex w-full flex-1 items-end justify-center">
                <div
                  className={cn(
                    'w-full max-w-10 rounded-t-[6px] transition-[height]',
                    TONE_BG_CLASS[datum.tone ?? 'accent'],
                  )}
                  style={{ height: `${height}%` }}
                />
              </div>
              <span className="w-full truncate text-center text-[10px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
                {datum.label}
              </span>
            </div>
          );
        })}
      </div>
    </figure>
  );
}

export interface LineChartSeries {
  id: string;
  name: string;
  values: readonly number[];
  tone?: DashboardTone;
}

export interface LineChartProps {
  labels: readonly string[];
  series: readonly LineChartSeries[];
  ariaLabel: string;
  valueSuffix?: string;
  className?: string;
}

/** Responsive inline SVG line chart with legend and grid lines. */
export function LineChart({
  labels,
  series,
  ariaLabel,
  valueSuffix = '',
  className,
}: LineChartProps) {
  const allValues = series.flatMap((entry) => entry.values);
  const max = Math.max(1, ...allValues);
  const min = Math.min(...allValues, 0);
  const range = Math.max(1, max - min);

  const width = 320;
  const height = 120;
  const top = 12;
  const bottom = 100;
  const left = 6;
  const right = 314;
  const plotWidth = right - left;
  const plotHeight = bottom - top;

  const xFor = (index: number, count: number) =>
    count <= 1 ? left + plotWidth / 2 : left + (index / (count - 1)) * plotWidth;
  const yFor = (value: number) =>
    bottom - ((value - min) / range) * plotHeight;

  return (
    <figure
      role="img"
      aria-label={ariaLabel}
      className={cn('flex min-w-0 flex-col gap-3', className)}
    >
      {series.length > 0 ? (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
          {series.map((entry) => (
            <span
              key={entry.id}
              className="inline-flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground"
            >
              <span
                aria-hidden="true"
                className={cn(
                  'size-2 rounded-full',
                  TONE_BG_CLASS[entry.tone ?? 'accent'],
                )}
              />
              {entry.name}
            </span>
          ))}
        </div>
      ) : null}

      <div className="min-w-0" aria-hidden="true">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          preserveAspectRatio="none"
          className="h-36 w-full overflow-visible"
        >
          {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
            const y = top + ratio * plotHeight;
            return (
              <line
                key={ratio}
                x1={left}
                x2={right}
                y1={y}
                y2={y}
                stroke="currentColor"
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
                className="text-border"
              />
            );
          })}
          {series.map((entry) => {
            const count = Math.min(entry.values.length, labels.length || entry.values.length);
            if (count === 0) {
              return null;
            }
            const points = entry.values
              .slice(0, count)
              .map(
                (value, index) =>
                  `${xFor(index, count).toFixed(1)},${yFor(value).toFixed(1)}`,
              )
              .join(' ');
            return (
              <polyline
                key={entry.id}
                points={points}
                fill="none"
                stroke="currentColor"
                strokeWidth={2.25}
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
                className={TONE_STRONG_TEXT_CLASS[entry.tone ?? 'accent']}
              />
            );
          })}
        </svg>
        {labels.length > 0 ? (
          <div className="mt-1.5 flex items-center justify-between gap-2 text-[10px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
            {labels.map((label) => (
              <span key={label} className="min-w-0 truncate">
                {label}
              </span>
            ))}
          </div>
        ) : null}
      </div>

      <figcaption className="sr-only">
        {series
          .map(
            (entry) =>
              `${entry.name}: ${entry.values.map((value) => `${value}${valueSuffix}`).join(', ')}`,
          )
          .join('. ')}
      </figcaption>
    </figure>
  );
}

export interface DonutChartSegment {
  id: string;
  label: string;
  value: number;
  tone?: DashboardTone;
}

export interface DonutChartProps {
  segments: readonly DonutChartSegment[];
  centerLabel?: ReactNode;
  centerValue?: ReactNode;
  ariaLabel: string;
  className?: string;
}

/** Inline SVG donut chart with a legend and optional center label. */
export function DonutChart({
  segments,
  centerLabel,
  centerValue,
  ariaLabel,
  className,
}: DonutChartProps) {
  const total = segments.reduce((sum, segment) => sum + segment.value, 0);
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  let accumulated = 0;

  return (
    <figure
      role="img"
      aria-label={ariaLabel}
      className={cn(
        'flex min-w-0 flex-col items-center gap-4 sm:flex-row sm:items-center',
        className,
      )}
    >
      <div className="relative inline-flex shrink-0 items-center justify-center">
        <svg viewBox="0 0 120 120" className="size-32" aria-hidden="true">
          <circle
            cx={60}
            cy={60}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={14}
            className="text-border"
          />
          {total > 0
            ? segments.map((segment) => {
                const fraction = segment.value / total;
                const dash = fraction * circumference;
                const offset = -accumulated;
                accumulated += dash;
                if (segment.value <= 0) {
                  return null;
                }
                return (
                  <circle
                    key={segment.id}
                    cx={60}
                    cy={60}
                    r={radius}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={14}
                    strokeDasharray={`${dash} ${circumference - dash}`}
                    strokeDashoffset={offset}
                    transform="rotate(-90 60 60)"
                    className={TONE_STRONG_TEXT_CLASS[segment.tone ?? 'accent']}
                  />
                );
              })
            : null}
        </svg>
        {centerValue || centerLabel ? (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            {centerValue ? (
              <span className="font-sans text-lg font-semibold tracking-tight text-foreground">
                {centerValue}
              </span>
            ) : null}
            {centerLabel ? (
              <span className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                {centerLabel}
              </span>
            ) : null}
          </div>
        ) : null}
      </div>

      <figcaption className="flex min-w-0 flex-1 flex-col gap-2">
        <span className="sr-only">{ariaLabel}</span>
        {segments.map((segment) => {
          const percent = total > 0 ? Math.round((segment.value / total) * 100) : 0;
          return (
            <span
              key={segment.id}
              className="flex items-center justify-between gap-3 text-xs"
            >
              <span className="inline-flex min-w-0 items-center gap-2 text-foreground">
                <span
                  aria-hidden="true"
                  className={cn(
                    'size-2.5 shrink-0 rounded-full',
                    TONE_BG_CLASS[segment.tone ?? 'accent'],
                  )}
                />
                <span className="truncate">{segment.label}</span>
              </span>
              <span className="shrink-0 text-[11px] font-medium text-muted-foreground">
                <span className={cn('font-semibold', TONE_TEXT_CLASS[segment.tone ?? 'accent'])}>
                  {segment.value}
                </span>{' '}
                · {percent}%
              </span>
            </span>
          );
        })}
      </figcaption>
    </figure>
  );
}
