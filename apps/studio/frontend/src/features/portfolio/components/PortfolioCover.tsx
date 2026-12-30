import {
  Crown,
  Gem,
  Layers,
  Scissors,
  Waves,
  Ruler,
  type LucideIcon,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@adorzia/ui';

import {
  DEFAULT_PORTFOLIO_PALETTE,
  getProjectMonogram,
  type PortfolioCategoryId,
  type PortfolioMediaItem,
} from '../model/portfolio';
import {
  getPortfolioImagery,
  getSketchImagery,
} from '../../../data/studioImagery';

export const PORTFOLIO_CATEGORY_ICONS: Record<PortfolioCategoryId, LucideIcon> =
  {
    eveningwear: Crown,
    bridal: Gem,
    tailoring: Scissors,
    resort: Waves,
    couture: Ruler,
    accessories: Layers,
  };

export interface PortfolioCoverProps {
  title: string;
  categoryId: PortfolioCategoryId;
  media?: PortfolioMediaItem;
  /** Tailwind aspect utility; defaults to a 4:3 editorial crop. */
  aspectClassName?: string;
  className?: string;
  showMonogram?: boolean;
  /** Overlay content such as badges rendered above the artwork. */
  children?: ReactNode;
}

/**
 * Portfolio artwork slot. Uploaded images render directly, seeded media maps
 * deterministically to editorial cover photography, and remaining media falls
 * back to a palette-driven monogram composition.
 */
export function PortfolioCover({
  title,
  categoryId,
  media,
  aspectClassName = 'aspect-[4/3]',
  className,
  showMonogram = true,
  children,
}: PortfolioCoverProps) {
  const CategoryIcon = PORTFOLIO_CATEGORY_ICONS[categoryId];
  const palette = media?.palette ?? DEFAULT_PORTFOLIO_PALETTE;
  const [base, mid, accent] = palette;
  const hasImagePreview =
    Boolean(media?.previewUrl) &&
    (media?.kind === 'image' || media?.kind === 'sketch');
  const monogram = getProjectMonogram(title);
  const manifestImage = media?.previewUrl
    ? null
    : media?.kind === 'sketch'
      ? getSketchImagery(media.id)
      : media && media.kind !== 'image'
        ? null
        : getPortfolioImagery(categoryId, media?.id ?? title);
  const imageSrc = hasImagePreview ? media?.previewUrl : manifestImage?.src;
  const imageAlt = hasImagePreview
    ? media?.caption || media?.name || title
    : (manifestImage?.alt ?? `${title} cover artwork`);

  return (
    <div
      className={cn(
        'group relative isolate overflow-hidden bg-muted',
        aspectClassName,
        className,
      )}
      {...(imageSrc
        ? {}
        : {
            role: 'img',
            'aria-label': `${title} cover artwork`,
          })}
    >
      {imageSrc ? (
        <img
          src={imageSrc}
          alt={imageAlt}
          loading="lazy"
          decoding="async"
          className="size-full object-cover img-zoom"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(145deg, ${base} 0%, ${mid} 58%, ${base} 100%)`,
          }}
        >
          <span
            className="absolute -right-12 -top-14 size-48 rounded-full border"
            style={{ borderColor: `${accent}59` }}
          />
          <span
            className="absolute -bottom-20 -left-14 size-56 rounded-full border"
            style={{ borderColor: `${accent}40` }}
          />
          <span
            className="absolute right-8 top-1/2 h-28 w-px -translate-y-1/2"
            style={{ backgroundColor: `${accent}66` }}
          />
          <span
            className="absolute left-1/2 top-8 h-px w-24 -translate-x-1/2"
            style={{ backgroundColor: `${accent}66` }}
          />
          {showMonogram ? (
            <span
              className="absolute bottom-4 left-4 font-display text-5xl font-semibold leading-none tracking-tight sm:text-6xl"
              style={{ color: accent }}
            >
              {monogram}
            </span>
          ) : null}
        </div>
      )}

      <span
        aria-hidden="true"
        className="absolute right-3 top-3 inline-flex size-8 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm"
      >
        <CategoryIcon className="size-4" />
      </span>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/40 via-black/10 to-transparent"
      />

      {children}
    </div>
  );
}
