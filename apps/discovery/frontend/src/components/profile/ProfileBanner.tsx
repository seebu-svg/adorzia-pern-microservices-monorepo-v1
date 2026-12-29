import type { ReactNode } from 'react';
import { cn } from '@adorzia/ui';

export type ProfileBannerMark = {
  character: string;
  className: string;
};

type ProfileBannerProps = {
  /** Decorative cover height classes. */
  coverClassName?: string;
  /** Tailwind gradient tone classes for the cover and identity tiles. */
  tone: string;
  /** Decorative monogram marks positioned inside the cover. */
  marks: ProfileBannerMark[];
  backHref: string;
  backLabel: string;
  meta?: ReactNode;
  identity: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
};

/**
 * Shared profile cover banner.
 *
 * The cover is isolated and clipped inside the card, while the identity row
 * and body content sit on their own stacking layer below the cover with
 * positive top spacing so titles and thumbnails are never covered at any
 * breakpoint.
 */
export function ProfileBanner({
  coverClassName = 'hero-secondary',
  tone,
  marks,
  backHref,
  backLabel,
  meta,
  identity,
  actions,
  children,
}: ProfileBannerProps) {
  return (
    <div className="relative isolate overflow-hidden rounded-[2rem] border border-stone-200 bg-white shadow-sm">
      <div
        className={cn(
          'relative z-0 overflow-hidden bg-gradient-to-br',
          tone,
          'hero-panel',
          coverClassName,
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-t from-[#1c1c1c]/75 via-[#1c1c1c]/25 to-transparent"
        />
        {marks.map((mark, index) => (
          <span
            key={index}
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute z-0 font-logo leading-none text-white/10',
              mark.className,
            )}
          >
            {mark.character}
          </span>
        ))}

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-px bg-gradient-to-r from-transparent via-[#e2c992]/40 to-transparent"
        />

        <a
          href={backHref}
          className="absolute left-5 top-5 z-10 inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition hover:bg-black/50"
        >
          {backLabel}
        </a>

        {meta ? (
          <span className="absolute bottom-5 right-5 z-10 hidden rounded-full bg-black/30 px-3 py-1 text-[.62rem] uppercase tracking-[.16em] text-white backdrop-blur-sm sm:inline-flex">
            {meta}
          </span>
        ) : null}
      </div>

      <div className="relative z-10 bg-white px-6 pb-8 sm:px-10">
        <div className="flex flex-col gap-6 pt-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end">
            {identity}
          </div>
          {actions ? (
            <div className="flex flex-wrap gap-3 pb-1">{actions}</div>
          ) : null}
        </div>
        {children}
      </div>
    </div>
  );
}
