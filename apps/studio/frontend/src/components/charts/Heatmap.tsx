import { useState } from 'react';
import { cn } from '@adorzia/ui';

import { STUDIO_ILLUSTRATIONS } from '../../data/studioImagery';
import { ChartEmptyState } from './ChartChrome';
import { clamp } from './chartMath';

export interface HeatmapCell {
  readonly id: string;
  readonly label: string;
  readonly value: number;
  readonly detail?: string;
}

export interface HeatmapColumn {
  readonly id: string;
  readonly label: string;
  readonly cells: readonly HeatmapCell[];
}

export interface HeatmapProps {
  columns: readonly HeatmapColumn[];
  weekdayLabels?: readonly string[];
  ariaLabel: string;
  unitLabel?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyIllustration?: string;
  className?: string;
}

/** Calendar-style activity heatmap with intensity scale and cell details. */
export function Heatmap({
  columns,
  weekdayLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  ariaLabel,
  unitLabel = 'sessions',
  emptyTitle = 'No creative activity recorded yet',
  emptyDescription = 'Studio sessions, submissions and reviews build your heatmap.',
  emptyIllustration = STUDIO_ILLUSTRATIONS.emptyPortfolio,
  className,
}: HeatmapProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const cells = columns.flatMap((column) => column.cells);
  const max = Math.max(1, ...cells.map((cell) => cell.value));
  const hasData = cells.some((cell) => cell.value > 0);
  const activeCell = cells.find((cell) => cell.id === activeId) ?? null;

  if (columns.length === 0 || !hasData) {
    return (
      <ChartEmptyState
        title={emptyTitle}
        description={emptyDescription}
        illustration={emptyIllustration}
        className={className}
      />
    );
  }

  const levelFor = (value: number) => {
    if (value <= 0) return 0;
    return clamp(Math.ceil((value / max) * 4), 1, 4);
  };

  return (
    <div className={cn('flex min-w-0 flex-col gap-2.5', className)}>
      <div className="overflow-x-auto pb-1">
        <div className="min-w-max">
          <div className="flex gap-1.5">
            <div className="flex w-8 shrink-0 flex-col justify-between py-0.5 text-[9px] font-medium uppercase tracking-wide text-muted-foreground">
              {weekdayLabels.map((day, index) =>
                index % 2 === 0 ? (
                  <span key={day}>{day}</span>
                ) : (
                  <span key={day} />
                ),
              )}
            </div>
            {columns.map((column) => (
              <div
                key={column.id}
                className="flex flex-col gap-1"
                role="group"
                aria-label={column.label}
              >
                {column.cells.map((cell, cellIndex) => {
                  const level = levelFor(cell.value);
                  const isActive = activeId === cell.id;
                  return (
                    <button
                      key={cell.id}
                      type="button"
                      aria-label={`${cell.label}: ${cell.value} ${unitLabel}`}
                      aria-pressed={isActive}
                      title={`${cell.label} · ${cell.value} ${unitLabel}`}
                      onMouseEnter={() => setActiveId(cell.id)}
                      onMouseLeave={() => setActiveId(null)}
                      onFocus={() => setActiveId(cell.id)}
                      onBlur={() => setActiveId(null)}
                      onClick={() =>
                        setActiveId((current) =>
                          current === cell.id ? null : cell.id,
                        )
                      }
                      className={cn(
                        'chart-cell size-3.5 rounded-[3px] border transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:size-4',
                        level === 0
                          ? 'border-border bg-background/70'
                          : 'border-transparent',
                        isActive && 'scale-110 ring-2 ring-ring',
                      )}
                      style={
                        level === 0
                          ? undefined
                          : {
                              backgroundColor: `color-mix(in srgb, var(--primary) ${level * 20}%, transparent)`,
                            }
                      }
                    >
                      <span className="sr-only">
                        {cell.label}, {cell.value} {unitLabel}
                        {cellIndex >= 0 && cell.detail
                          ? `, ${cell.detail}`
                          : ''}
                      </span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
          <div className="mt-1.5 flex justify-between pl-9 text-[9px] font-medium uppercase tracking-wide text-muted-foreground">
            <span>{columns[0]?.label}</span>
            <span>{columns[Math.floor(columns.length / 2)]?.label}</span>
            <span>{columns[columns.length - 1]?.label}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="min-w-0 flex-1 truncate text-[11px] text-muted-foreground">
          {activeCell
            ? `${activeCell.label} · ${activeCell.value} ${unitLabel}${activeCell.detail ? ` · ${activeCell.detail}` : ''}`
            : 'Hover or focus a day to inspect activity.'}
        </p>
        <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
          <span>Less</span>
          {[0, 1, 2, 3, 4].map((level) => (
            <span
              key={level}
              aria-hidden="true"
              className={cn(
                'size-3 rounded-[3px] border',
                level === 0
                  ? 'border-border bg-background/70'
                  : 'border-transparent',
              )}
              style={
                level === 0
                  ? undefined
                  : {
                      backgroundColor: `color-mix(in srgb, var(--primary) ${level * 20}%, transparent)`,
                    }
              }
            />
          ))}
          <span>More</span>
        </div>
      </div>
      <p className="sr-only">
        {ariaLabel}. Peak {max} {unitLabel} per day across {columns.length}{' '}
        weeks.
      </p>
    </div>
  );
}
