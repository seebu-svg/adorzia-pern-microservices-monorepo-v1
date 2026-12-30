import { useState } from 'react';
import { cn } from '@adorzia/ui';

import { STUDIO_ILLUSTRATIONS } from '../../data/studioImagery';
import { ChartEmptyState, ChartReadout, DateRangeFilter } from './ChartChrome';
import { clamp } from './chartMath';
import { CHART_TONE_BG, CHART_TONE_SOFT, type ChartTone } from './chartTone';

export interface GanttBar {
  readonly id: string;
  readonly label: string;
  /** Start and end positions in the chart's numeric day unit. */
  readonly start: number;
  readonly end: number;
  readonly progress?: number;
  readonly tone?: ChartTone;
  readonly detail?: string;
}

export interface GanttLane {
  readonly id: string;
  readonly label: string;
  readonly sublabel?: string;
  readonly bars: readonly GanttBar[];
}

export interface GanttWindow {
  readonly id: string;
  readonly label: string;
  readonly start: number;
  readonly end: number;
  readonly ticks: readonly { readonly value: number; readonly label: string }[];
}

export interface GanttChartProps {
  lanes: readonly GanttLane[];
  windows: readonly GanttWindow[];
  ariaLabel: string;
  today?: number;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyIllustration?: string;
  className?: string;
}

/** Schedule Gantt with phase bars, progress fills, zoom windows and readouts. */
export function GanttChart({
  lanes,
  windows,
  ariaLabel,
  today,
  emptyTitle = 'No scheduled work yet',
  emptyDescription = 'Shared project phases appear here once planning starts.',
  emptyIllustration = STUDIO_ILLUSTRATIONS.emptyStylebox,
  className,
}: GanttChartProps) {
  const [windowId, setWindowId] = useState(windows[0]?.id ?? '');
  const [active, setActive] = useState<{
    laneId: string;
    barId: string;
  } | null>(null);

  const activeWindow =
    windows.find((entry) => entry.id === windowId) ?? windows[0];
  const hasBars = lanes.some((lane) => lane.bars.length > 0);

  if (lanes.length === 0 || !hasBars || !activeWindow) {
    return (
      <ChartEmptyState
        title={emptyTitle}
        description={emptyDescription}
        illustration={emptyIllustration}
        className={className}
      />
    );
  }

  const span = Math.max(1, activeWindow.end - activeWindow.start);
  const pctFor = (value: number) =>
    clamp(((value - activeWindow.start) / span) * 100, 0, 100);

  const activeLane = active
    ? lanes.find((lane) => lane.id === active.laneId)
    : undefined;
  const activeBar = activeLane?.bars.find((bar) => bar.id === active?.barId);

  const summary = `${ariaLabel}. ${lanes
    .map(
      (lane) =>
        `${lane.label}: ${lane.bars
          .map((bar) => `${bar.label} ${bar.start}–${bar.end}`)
          .join(', ')}`,
    )
    .join('. ')}`;

  return (
    <div className={cn('flex min-w-0 flex-col gap-2.5', className)}>
      {windows.length > 1 ? (
        <div className="flex justify-end">
          <DateRangeFilter
            options={windows.map((entry) => ({
              id: entry.id,
              label: entry.label,
            }))}
            value={activeWindow.id}
            onChange={setWindowId}
            ariaLabel="Schedule window"
          />
        </div>
      ) : null}

      <div className="overflow-x-auto pb-1">
        <div className="min-w-[560px]">
          <div className="grid grid-cols-[8.5rem_1fr] items-center gap-3">
            <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              Schedule
            </span>
            <div className="relative h-4" aria-hidden="true">
              {activeWindow.ticks.map((tick) => (
                <span
                  key={tick.value}
                  className="absolute -translate-x-1/2 text-[9px] font-medium uppercase tracking-[0.08em] text-muted-foreground"
                  style={{ left: `${pctFor(tick.value)}%` }}
                >
                  {tick.label}
                </span>
              ))}
            </div>
          </div>

          {lanes.map((lane) => (
            <div
              key={lane.id}
              className="grid grid-cols-[8.5rem_1fr] items-center gap-3 border-t border-border/60 py-2"
            >
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-foreground">
                  {lane.label}
                </p>
                {lane.sublabel ? (
                  <p className="truncate text-[10px] text-muted-foreground">
                    {lane.sublabel}
                  </p>
                ) : null}
              </div>
              <div className="relative h-10 rounded-button border border-border bg-background/50">
                {activeWindow.ticks.map((tick) => (
                  <span
                    key={tick.value}
                    aria-hidden="true"
                    className="absolute inset-y-0 border-l border-border/60"
                    style={{ left: `${pctFor(tick.value)}%` }}
                  />
                ))}
                {today !== undefined &&
                today >= activeWindow.start &&
                today <= activeWindow.end ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 z-10 border-l-2 border-dashed border-accent"
                    style={{ left: `${pctFor(today)}%` }}
                  >
                    <span className="absolute -top-2 left-1 translate-y-[-100%] rounded-full bg-accent px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-wide text-accent-foreground">
                      Today
                    </span>
                  </span>
                ) : null}
                {lane.bars.map((bar) => {
                  const clippedStart = Math.max(bar.start, activeWindow.start);
                  const clippedEnd = Math.min(bar.end, activeWindow.end);
                  if (clippedEnd <= clippedStart) return null;
                  const left = pctFor(clippedStart);
                  const width = Math.max(2, pctFor(clippedEnd) - left);
                  const isActive =
                    active?.laneId === lane.id && active.barId === bar.id;
                  const progress = clamp(bar.progress ?? 0, 0, 100);
                  return (
                    <button
                      key={bar.id}
                      type="button"
                      aria-pressed={isActive}
                      aria-label={`${lane.label} · ${bar.label}: ${bar.progress ?? 0}% complete`}
                      onMouseEnter={() =>
                        setActive({ laneId: lane.id, barId: bar.id })
                      }
                      onMouseLeave={() => setActive(null)}
                      onFocus={() =>
                        setActive({ laneId: lane.id, barId: bar.id })
                      }
                      onBlur={() => setActive(null)}
                      onClick={() =>
                        setActive((current) =>
                          current?.barId === bar.id
                            ? null
                            : { laneId: lane.id, barId: bar.id },
                        )
                      }
                      className={cn(
                        'chart-bar-grow absolute top-1/2 z-10 h-5 -translate-y-1/2 overflow-hidden rounded-full border text-left transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                        CHART_TONE_SOFT[bar.tone ?? 'primary'],
                        bar.tone === 'success'
                          ? 'border-success/40'
                          : bar.tone === 'accent'
                            ? 'border-accent/50'
                            : bar.tone === 'info'
                              ? 'border-info/40'
                              : 'border-primary/30',
                        isActive && 'ring-2 ring-ring',
                      )}
                      style={{ left: `${left}%`, width: `${width}%` }}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          'absolute inset-y-0 left-0 opacity-55',
                          CHART_TONE_BG[bar.tone ?? 'primary'],
                        )}
                        style={{ width: `${progress}%` }}
                      />
                      {width >= 13 ? (
                        <span className="relative z-10 block truncate px-2 text-[9px] font-semibold leading-5 text-foreground">
                          {bar.label}
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      <ChartReadout>
        {activeLane && activeBar
          ? `${activeLane.label} · ${activeBar.label}: ${activeBar.progress ?? 0}% complete${activeBar.detail ? ` · ${activeBar.detail}` : ''}`
          : 'Hover or focus a phase bar to inspect progress.'}
      </ChartReadout>
      <p className="sr-only">{summary}</p>
    </div>
  );
}
