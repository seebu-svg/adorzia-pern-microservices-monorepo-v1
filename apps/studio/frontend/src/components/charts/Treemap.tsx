import { useState } from 'react';
import { cn } from '@adorzia/ui';

import { STUDIO_ILLUSTRATIONS } from '../../data/studioImagery';
import { ChartEmptyState, ChartReadout } from './ChartChrome';
import { formatChartValue, layoutTreemap } from './chartMath';
import { CHART_TONE_SOFT, type ChartTone } from './chartTone';

export interface TreemapItem {
  readonly id: string;
  readonly label: string;
  readonly value: number;
  readonly tone?: ChartTone;
  readonly meta?: string;
}

export interface TreemapProps {
  items: readonly TreemapItem[];
  ariaLabel: string;
  valuePrefix?: string;
  valueSuffix?: string;
  valueLabel?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyIllustration?: string;
  heightClassName?: string;
  className?: string;
}

/** Deterministic squarified treemap for contribution and category mixes. */
export function Treemap({
  items,
  ariaLabel,
  valuePrefix = '',
  valueSuffix = '',
  valueLabel = 'projects',
  emptyTitle = 'No contribution data yet',
  emptyDescription = 'Add portfolio work to see how your practice breaks down.',
  emptyIllustration = STUDIO_ILLUSTRATIONS.emptyPortfolio,
  heightClassName = 'h-60',
  className,
}: TreemapProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const rects = layoutTreemap(items);
  const total = items.reduce((sum, item) => sum + Math.max(0, item.value), 0);

  if (rects.length === 0 || total <= 0) {
    return (
      <ChartEmptyState
        title={emptyTitle}
        description={emptyDescription}
        illustration={emptyIllustration}
        className={className}
      />
    );
  }

  const byId = new Map(items.map((item) => [item.id, item]));
  const active = activeId ? byId.get(activeId) : undefined;
  const format = (value: number) =>
    formatChartValue(value, { prefix: valuePrefix, suffix: valueSuffix });

  return (
    <div className={cn('flex min-w-0 flex-col gap-2.5', className)}>
      <div
        role="group"
        aria-label={ariaLabel}
        className={cn(
          'relative w-full overflow-hidden rounded-button border border-border bg-background/60',
          heightClassName,
        )}
      >
        {rects.map((rect) => {
          const item = byId.get(rect.id);
          if (!item) return null;
          const isActive = activeId === item.id;
          const showLabel = rect.w >= 18 && rect.h >= 16;
          const showValue = rect.w >= 24 && rect.h >= 26;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={isActive}
              aria-label={`${item.label}: ${format(item.value)} ${valueLabel}${item.meta ? `, ${item.meta}` : ''}`}
              title={`${item.label} · ${format(item.value)} ${valueLabel}${item.meta ? ` · ${item.meta}` : ''}`}
              onMouseEnter={() => setActiveId(item.id)}
              onMouseLeave={() => setActiveId(null)}
              onFocus={() => setActiveId(item.id)}
              onBlur={() => setActiveId(null)}
              onClick={() =>
                setActiveId((current) => (current === item.id ? null : item.id))
              }
              className="absolute p-0.5 focus-visible:outline-none"
              style={{
                left: `${rect.x}%`,
                top: `${rect.y}%`,
                width: `${rect.w}%`,
                height: `${rect.h}%`,
              }}
            >
              <span
                className={cn(
                  'chart-cell relative flex size-full flex-col justify-end overflow-hidden rounded-[6px] border p-2 text-left transition-colors',
                  CHART_TONE_SOFT[item.tone ?? 'primary'],
                  isActive
                    ? 'border-accent ring-2 ring-ring'
                    : 'border-border hover:border-accent/60',
                )}
              >
                {showLabel ? (
                  <span className="line-clamp-2 text-[10px] font-semibold leading-tight text-foreground">
                    {item.label}
                  </span>
                ) : null}
                {showValue ? (
                  <span className="mt-0.5 truncate text-[10px] font-medium text-muted-foreground">
                    {format(item.value)} {valueLabel}
                  </span>
                ) : null}
              </span>
            </button>
          );
        })}
      </div>
      <ChartReadout>
        {active
          ? `${active.label}: ${format(active.value)} ${valueLabel} · ${Math.round((active.value / total) * 100)}% of total${active.meta ? ` · ${active.meta}` : ''}`
          : 'Hover or focus a tile to inspect its contribution.'}
      </ChartReadout>
      <p className="sr-only">
        {ariaLabel}.{' '}
        {items
          .map((item) => `${item.label}: ${format(item.value)} ${valueLabel}`)
          .join('. ')}
      </p>
    </div>
  );
}
