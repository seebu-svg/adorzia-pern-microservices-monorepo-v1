/** Deterministic chart math helpers shared by all Studio visualizations. */

export interface ChartPoint {
  x: number;
  y: number;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Round a positive value up to a friendly axis maximum (1, 2, 2.5 or 5 × 10ⁿ). */
export function niceCeil(value: number): number {
  if (!Number.isFinite(value) || value <= 0) return 1;
  const exponent = Math.floor(Math.log10(value));
  const fraction = value / 10 ** exponent;
  const niceFraction =
    fraction <= 1
      ? 1
      : fraction <= 2
        ? 2
        : fraction <= 2.5
          ? 2.5
          : fraction <= 5
            ? 5
            : 10;
  return niceFraction * 10 ** exponent;
}

/** Evenly spaced axis ticks from 0 to a rounded maximum. */
export function axisTicks(max: number, segments = 4): number[] {
  const top = niceCeil(max);
  return Array.from(
    { length: segments + 1 },
    (_, index) => (top / segments) * index,
  );
}

function trimDecimal(value: number): string {
  return value.toFixed(1).replace(/\.0$/, '');
}

/** Compact number formatting for axis labels: 1,200 → 1.2k. */
export function formatCompact(value: number): string {
  const abs = Math.abs(value);
  if (abs >= 1_000_000) return `${trimDecimal(value / 1_000_000)}M`;
  if (abs >= 1_000) return `${trimDecimal(value / 1_000)}k`;
  return Number.isInteger(value)
    ? value.toLocaleString('en-US')
    : trimDecimal(value);
}

export function formatChartValue(
  value: number,
  options: { prefix?: string; suffix?: string; compact?: boolean } = {},
): string {
  const { prefix = '', suffix = '', compact = false } = options;
  const body = compact ? formatCompact(value) : value.toLocaleString('en-US');
  return `${prefix}${body}${suffix}`;
}

export function formatPercent(part: number, total: number): string {
  if (total <= 0) return '0%';
  return `${Math.round((part / total) * 100)}%`;
}

/**
 * Smooth cubic path through chart points using horizontal mid-point control
 * handles. Works in any uniform coordinate system (percent or SVG units).
 */
export function smoothPath(points: readonly ChartPoint[]): string {
  if (points.length === 0) return '';
  const first = points[0]!;
  if (points.length === 1) return `M ${first.x} ${first.y}`;

  let path = `M ${first.x.toFixed(2)} ${first.y.toFixed(2)}`;
  for (let index = 1; index < points.length; index += 1) {
    const previous = points[index - 1]!;
    const current = points[index]!;
    const midX = (previous.x + current.x) / 2;
    path += ` C ${midX.toFixed(2)} ${previous.y.toFixed(2)}, ${midX.toFixed(2)} ${current.y.toFixed(2)}, ${current.x.toFixed(2)} ${current.y.toFixed(2)}`;
  }
  return path;
}

/** Indices of x-axis labels to display, thinning crowded label sets. */
export function visibleLabelIndexes(count: number, maxLabels = 6): number[] {
  if (count <= 0) return [];
  if (count <= maxLabels) return Array.from({ length: count }, (_, i) => i);
  const indexes = new Set<number>();
  for (let step = 0; step < maxLabels; step += 1) {
    indexes.add(Math.round((step / (maxLabels - 1)) * (count - 1)));
  }
  return [...indexes].sort((a, b) => a - b);
}

export interface TreemapInput {
  readonly id: string;
  readonly value: number;
}

export interface TreemapRect {
  readonly id: string;
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
}

function sumValues(items: readonly TreemapInput[]): number {
  return items.reduce((sum, item) => sum + item.value, 0);
}

/**
 * Deterministic binary-split treemap layout. Returns percentage rectangles
 * (0–100) sorted by descending value, so SSR and client always match.
 */
export function layoutTreemap(
  items: readonly TreemapInput[],
  width = 100,
  height = 100,
): TreemapRect[] {
  const sorted = items
    .filter((item) => item.value > 0)
    .slice()
    .sort((a, b) => b.value - a.value || a.id.localeCompare(b.id));
  const total = sumValues(sorted);
  if (sorted.length === 0 || total <= 0) return [];

  const rects: TreemapRect[] = [];

  function place(
    group: readonly TreemapInput[],
    x: number,
    y: number,
    w: number,
    h: number,
  ) {
    const first = group[0];
    if (!first) return;
    if (group.length === 1) {
      rects.push({ id: first.id, x, y, w, h });
      return;
    }
    const groupTotal = sumValues(group);
    let accumulated = 0;
    let split = 1;
    for (let index = 0; index < group.length - 1; index += 1) {
      accumulated += group[index]!.value;
      split = index + 1;
      if (accumulated >= groupTotal / 2) break;
    }
    split = clamp(split, 1, group.length - 1);
    const head = group.slice(0, split);
    const tail = group.slice(split);
    const ratio = sumValues(head) / groupTotal;
    if (w >= h) {
      place(head, x, y, w * ratio, h);
      place(tail, x + w * ratio, y, w * (1 - ratio), h);
    } else {
      place(head, x, y, w, h * ratio);
      place(tail, x, y + h * ratio, w, h * (1 - ratio));
    }
  }

  place(sorted, 0, 0, width, height);
  return rects;
}
