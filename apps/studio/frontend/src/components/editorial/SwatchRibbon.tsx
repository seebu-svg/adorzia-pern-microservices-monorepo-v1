import { cn } from '@adorzia/ui';

export interface SwatchRibbonProps {
  colors: readonly string[];
  size?: 'xs' | 'sm';
  className?: string;
}

/** Thin decorative palette strip rendered from an asset or media palette. */
export function SwatchRibbon({
  colors,
  size = 'sm',
  className,
}: SwatchRibbonProps) {
  if (colors.length === 0) return null;

  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex shrink-0 overflow-hidden rounded-full border border-border',
        size === 'xs' ? 'h-1.5' : 'h-2',
        className,
      )}
    >
      {colors.slice(0, 5).map((color, index) => (
        <span
          key={`${color}-${index}`}
          className={size === 'xs' ? 'w-4' : 'w-5'}
          style={{ backgroundColor: color }}
        />
      ))}
    </span>
  );
}
