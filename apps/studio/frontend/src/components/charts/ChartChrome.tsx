import type { ReactNode } from 'react';
import { cn } from '@adorzia/ui';

import { EditorialEmpty } from '../editorial';
import { STUDIO_ILLUSTRATIONS } from '../../data/studioImagery';
import { CHART_TONE_BG, type ChartTone } from './chartTone';
import { clamp } from './chartMath';

export interface DateRangeOption {
  readonly id: string;
  readonly label: string;
}

export interface DateRangeFilterProps {
  options: readonly DateRangeOption[];
  value: string;
  onChange: (id: string) => void;
  ariaLabel: string;
  className?: string;
}

/** Segmented date-range control with pressed-state buttons. */
export function DateRangeFilter({
  options,
  value,
  onChange,
  ariaLabel,
  className,
}: DateRangeFilterProps) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cn(
        'inline-flex shrink-0 items-center gap-0.5 rounded-full border border-border bg-background/70 p-0.5',
        className,
      )}
    >
      {options.map((option) => {
        const active = option.id === value;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.id)}
            className={cn(
              'rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              active
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-background hover:text-foreground',
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export interface LegendItem {
  readonly id: string;
  readonly label: string;
  readonly tone?: ChartTone;
  readonly value?: string;
}

export interface ChartLegendProps {
  items: readonly LegendItem[];
  activeIds?: readonly string[];
  onToggle?: (id: string) => void;
  className?: string;
}

/** Chart legend; renders toggle buttons when `onToggle` is supplied. */
export function ChartLegend({
  items,
  activeIds,
  onToggle,
  className,
}: ChartLegendProps) {
  if (items.length === 0) return null;
  return (
    <ul
      className={cn(
        'flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] font-medium',
        className,
      )}
    >
      {items.map((item) => {
        const active = activeIds ? activeIds.includes(item.id) : true;
        const swatch = (
          <span
            aria-hidden="true"
            className={cn(
              'size-2.5 shrink-0 rounded-full',
              CHART_TONE_BG[item.tone ?? 'accent'],
              !active && 'opacity-30',
            )}
          />
        );
        const label = (
          <span
            className={cn(
              'inline-flex min-w-0 items-center gap-1.5',
              active ? 'text-foreground' : 'text-muted-foreground',
            )}
          >
            {swatch}
            <span className="truncate">{item.label}</span>
            {item.value ? (
              <span className="text-[10px] font-semibold text-muted-foreground">
                {item.value}
              </span>
            ) : null}
          </span>
        );
        return (
          <li key={item.id} className="min-w-0">
            {onToggle ? (
              <button
                type="button"
                aria-pressed={active}
                onClick={() => onToggle(item.id)}
                className="rounded-button transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {label}
              </button>
            ) : (
              label
            )}
          </li>
        );
      })}
    </ul>
  );
}

export interface TooltipRow {
  readonly label?: string;
  readonly value: string;
  readonly tone?: ChartTone;
}

export interface ChartTooltipProps {
  label: string;
  rows: readonly TooltipRow[];
  /** Horizontal position as a percentage of the plot width. */
  leftPercent: number;
  className?: string;
}

/** Floating tooltip clamped inside the plot bounds. */
export function ChartTooltip({
  label,
  rows,
  leftPercent,
  className,
}: ChartTooltipProps) {
  const left = clamp(leftPercent, 16, 84);
  return (
    <div
      role="tooltip"
      className={cn(
        'pointer-events-none absolute top-1 z-20 min-w-28 max-w-52 -translate-x-1/2 -translate-y-[calc(100%+0.25rem)] rounded-button border border-border bg-card px-2.5 py-2 text-[11px] leading-snug shadow-card',
        className,
      )}
      style={{ left: `${left}%` }}
    >
      <p className="font-semibold text-foreground">{label}</p>
      {rows.length > 0 ? (
        <ul className="mt-1 flex flex-col gap-0.5">
          {rows.map((row, index) => (
            <li
              key={`${row.label ?? 'value'}-${index}`}
              className="flex items-center justify-between gap-3 whitespace-nowrap text-muted-foreground"
            >
              <span className="inline-flex items-center gap-1.5">
                {row.tone ? (
                  <span
                    aria-hidden="true"
                    className={cn(
                      'size-1.5 rounded-full',
                      CHART_TONE_BG[row.tone],
                    )}
                  />
                ) : null}
                {row.label}
              </span>
              <span className="font-semibold text-foreground">{row.value}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export interface ChartEmptyStateProps {
  title?: string;
  description?: string;
  illustration?: string;
  className?: string;
}

/** Compact illustration-backed empty state for charts with no data. */
export function ChartEmptyState({
  title = 'No chart data yet',
  description = 'Data will appear here once there is activity to visualise.',
  illustration = STUDIO_ILLUSTRATIONS.emptyStylebox,
  className,
}: ChartEmptyStateProps) {
  return (
    <EditorialEmpty
      compact
      illustration={illustration}
      title={title}
      description={description}
      className={className}
    />
  );
}

export interface ChartReadoutProps {
  children: ReactNode;
  className?: string;
}

/** Inline readout used to expose hovered/focused values accessibly. */
export function ChartReadout({ children, className }: ChartReadoutProps) {
  return (
    <p
      aria-live="off"
      className={cn('min-h-4 text-[11px] text-muted-foreground', className)}
    >
      {children}
    </p>
  );
}
