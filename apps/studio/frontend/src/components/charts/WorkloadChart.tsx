import { useState } from 'react';
import { cn } from '@adorzia/ui';

import { STUDIO_ILLUSTRATIONS } from '../../data/studioImagery';
import { ChartEmptyState, ChartLegend, ChartReadout } from './ChartChrome';
import { formatChartValue } from './chartMath';
import { CHART_TONE_BG, type ChartTone } from './chartTone';

export interface WorkloadStatus {
  readonly id: string;
  readonly label: string;
  readonly tone: ChartTone;
}

export interface WorkloadRow {
  readonly id: string;
  readonly label: string;
  readonly sublabel?: string;
  /** Values aligned to the status list order. */
  readonly values: readonly number[];
}

export interface WorkloadChartProps {
  statuses: readonly WorkloadStatus[];
  rows: readonly WorkloadRow[];
  ariaLabel: string;
  valueSuffix?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyIllustration?: string;
  className?: string;
}

/** Stacked horizontal distribution of workload per member. */
export function WorkloadChart({
  statuses,
  rows,
  ariaLabel,
  valueSuffix = ' tasks',
  emptyTitle = 'No workload assigned yet',
  emptyDescription = 'Task assignments will be distributed here once planned.',
  emptyIllustration = STUDIO_ILLUSTRATIONS.teamEmblem,
  className,
}: WorkloadChartProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const totals = rows.map((row) =>
    row.values.reduce((sum, value) => sum + Math.max(0, value), 0),
  );
  const max = Math.max(1, ...totals);
  const hasData = rows.length > 0 && totals.some((total) => total > 0);
  const activeIndex = rows.findIndex((row) => row.id === activeId);
  const activeRow = activeIndex >= 0 ? rows[activeIndex] : undefined;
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
    <div className={cn('flex min-w-0 flex-col gap-3', className)}>
      <ChartLegend
        items={statuses.map((status) => ({
          id: status.id,
          label: status.label,
          tone: status.tone,
        }))}
      />
      <ul className="flex flex-col gap-2.5">
        {rows.map((row, rowIndex) => {
          const total = totals[rowIndex] ?? 0;
          const isActive = activeId === row.id;
          return (
            <li key={row.id}>
              <button
                type="button"
                aria-pressed={isActive}
                aria-label={`${row.label}: ${format(total)}`}
                onMouseEnter={() => setActiveId(row.id)}
                onMouseLeave={() => setActiveId(null)}
                onFocus={() => setActiveId(row.id)}
                onBlur={() => setActiveId(null)}
                onClick={() =>
                  setActiveId((current) => (current === row.id ? null : row.id))
                }
                className={cn(
                  'grid w-full grid-cols-[7.5rem_1fr] items-center gap-3 rounded-button px-1 py-0.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:grid-cols-[9rem_1fr_auto]',
                  isActive ? 'bg-accent/10' : 'hover:bg-background/70',
                )}
              >
                <span className="min-w-0">
                  <span className="block truncate text-xs font-semibold text-foreground">
                    {row.label}
                  </span>
                  {row.sublabel ? (
                    <span className="block truncate text-[10px] text-muted-foreground">
                      {row.sublabel}
                    </span>
                  ) : null}
                </span>
                <span className="flex h-3.5 w-full overflow-hidden rounded-full bg-border/70">
                  {statuses.map((status, statusIndex) => {
                    const value = Math.max(0, row.values[statusIndex] ?? 0);
                    if (value <= 0) return null;
                    return (
                      <span
                        key={status.id}
                        aria-hidden="true"
                        className={cn(
                          'chart-bar-grow block h-full',
                          CHART_TONE_BG[status.tone],
                        )}
                        style={{ width: `${(value / max) * 100}%` }}
                      />
                    );
                  })}
                </span>
                <span className="hidden shrink-0 text-[11px] font-semibold tabular-nums text-foreground sm:block">
                  {format(total)}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <ChartReadout>
        {activeRow
          ? `${activeRow.label}: ${statuses
              .map(
                (status, statusIndex) =>
                  `${status.label} ${activeRow.values[statusIndex] ?? 0}`,
              )
              .join(' · ')} · ${format(totals[activeIndex] ?? 0)} total`
          : 'Hover or focus a member to inspect their workload split.'}
      </ChartReadout>
      <p className="sr-only">
        {ariaLabel}.{' '}
        {rows
          .map(
            (row, index) =>
              `${row.label}: ${statuses
                .map(
                  (status, statusIndex) =>
                    `${status.label} ${row.values[statusIndex] ?? 0}`,
                )
                .join(', ')} (total ${format(totals[index] ?? 0)})`,
          )
          .join('. ')}
      </p>
    </div>
  );
}
