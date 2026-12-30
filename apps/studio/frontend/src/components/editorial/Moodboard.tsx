import { cn } from '@adorzia/ui';

export interface MoodboardTile {
  readonly image: string;
  readonly alt: string;
  readonly label?: string;
}

export interface MoodboardProps {
  tiles: readonly MoodboardTile[];
  variant?: 'collage' | 'strip';
  className?: string;
}

/**
 * Editorial moodboard: a 1-large + grid collage or a compact horizontal strip
 * of square tiles with optional captions.
 */
export function Moodboard({
  tiles,
  variant = 'collage',
  className,
}: MoodboardProps) {
  const visible = tiles.slice(0, 6);
  if (visible.length === 0) return null;

  if (variant === 'strip') {
    return (
      <div className={cn('grid grid-cols-3 gap-2 sm:grid-cols-6', className)}>
        {visible.map((tile) => (
          <MoodboardFigure key={tile.image} tile={tile} />
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(
        'grid grid-cols-2 gap-2 sm:grid-cols-4 sm:grid-rows-2',
        className,
      )}
    >
      {visible.map((tile, index) => (
        <MoodboardFigure
          key={tile.image}
          tile={tile}
          featured={index === 0 && visible.length > 2}
        />
      ))}
    </div>
  );
}

function MoodboardFigure({
  tile,
  featured = false,
}: {
  tile: MoodboardTile;
  featured?: boolean;
}) {
  return (
    <figure
      className={cn(
        'group relative isolate overflow-hidden rounded-button border border-border bg-muted',
        featured
          ? 'col-span-2 row-span-2 min-h-44 aspect-[16/10] sm:aspect-auto'
          : 'aspect-square',
      )}
    >
      <img
        src={tile.image}
        alt={tile.alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 size-full object-cover img-zoom"
      />
      {tile.label ? (
        <>
          <div
            aria-hidden="true"
            className="scrim-bottom pointer-events-none absolute inset-0"
          />
          <figcaption className="absolute inset-x-0 bottom-0 z-10 p-2 text-[10px] font-medium uppercase tracking-[0.14em] text-white">
            {tile.label}
          </figcaption>
        </>
      ) : null}
    </figure>
  );
}
