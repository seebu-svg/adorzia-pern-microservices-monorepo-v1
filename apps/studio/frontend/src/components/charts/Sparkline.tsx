import { cn } from '@adorzia/ui';

import { smoothPath, type ChartPoint } from './chartMath';
import { CHART_TONE_STROKE, type ChartTone } from './chartTone';

export interface SparklineProps {
  values: readonly number[];
  ariaLabel: string;
  tone?: ChartTone;
  valueSuffix?: string;
  className?: string;
}

/** Compact area sparkline for KPI cards; no axes, screen-reader summary. */
export function Sparkline({
  values,
  ariaLabel,
  tone = 'accent',
  valueSuffix = '',
  className,
}: SparklineProps) {
  if (values.length < 2) {
    return (
      <span className={cn('sr-only', className)}>
        {ariaLabel}: not enough data points
      </span>
    );
  }

  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = Math.max(1, max - min);
  const points: ChartPoint[] = values.map((value, index) => ({
    x: (index / (values.length - 1)) * 100,
    y: 26 - ((value - min) / range) * 22,
  }));
  const line = smoothPath(points);
  const area = `${line} L 100 28 L 0 28 Z`;
  const last = points[points.length - 1]!;
  const first = values[0]!;
  const lastValue = values[values.length - 1]!;

  return (
    <span
      role="img"
      aria-label={`${ariaLabel}: ${first}${valueSuffix} to ${lastValue}${valueSuffix}`}
      className={cn('relative block h-7 w-full min-w-16', className)}
    >
      <svg
        viewBox="0 0 100 28"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={cn(
          'chart-spark absolute inset-0 size-full overflow-visible',
          CHART_TONE_STROKE[tone],
        )}
      >
        <path d={area} fill="currentColor" fillOpacity={0.12} stroke="none" />
        <path
          d={line}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          className="chart-line-in"
        />
      </svg>
      <span
        aria-hidden="true"
        className={cn(
          'absolute size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-current ring-2 ring-card',
          CHART_TONE_STROKE[tone],
        )}
        style={{
          left: `${last.x}%`,
          top: `${(last.y / 28) * 100}%`,
        }}
      />
    </span>
  );
}
