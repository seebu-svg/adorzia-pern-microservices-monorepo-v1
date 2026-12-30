import type { ReactNode } from 'react';
import { Breadcrumbs, cn, type BreadcrumbItem } from '@adorzia/ui';

export type BannerScrim = 'editorial' | 'bottom' | 'full';
export type BannerHeight = 'compact' | 'standard' | 'tall';

const SCRIM_CLASS: Record<BannerScrim, string> = {
  editorial: 'scrim-editorial',
  bottom: 'scrim-bottom',
  full: 'scrim-full',
};

const HEIGHT_CLASS: Record<BannerHeight, string> = {
  compact: 'min-h-[168px] sm:min-h-[196px]',
  standard: 'min-h-[220px] sm:min-h-[268px]',
  tall: 'min-h-[280px] sm:min-h-[340px]',
};

export interface StudioPageBannerProps {
  image: string;
  imageAlt: string;
  title: ReactNode;
  description?: ReactNode;
  eyebrow?: ReactNode;
  meta?: ReactNode;
  actions?: ReactNode;
  breadcrumbs?: readonly BreadcrumbItem[];
  scrim?: BannerScrim;
  height?: BannerHeight;
  texture?: boolean;
  className?: string;
  /** Optional content rendered at the bottom of the banner, e.g. controls. */
  children?: ReactNode;
}

/**
 * Image-led page header band. Uses brand-photography with a contrast-safe
 * scrim, display-serif title and optional actions/meta slots.
 */
export function StudioPageBanner({
  image,
  imageAlt,
  title,
  description,
  eyebrow,
  meta,
  actions,
  breadcrumbs,
  scrim = 'editorial',
  height = 'standard',
  texture = false,
  className,
  children,
}: StudioPageBannerProps) {
  return (
    <section
      className={cn(
        'reveal-fade group relative isolate overflow-hidden rounded-card border border-border bg-charcoal shadow-card',
        HEIGHT_CLASS[height],
        className,
      )}
    >
      <img
        src={image}
        alt={imageAlt}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 size-full object-cover"
      />
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0',
          SCRIM_CLASS[scrim],
        )}
      />
      {texture ? (
        <div
          aria-hidden="true"
          className="texture-silk pointer-events-none absolute inset-0 opacity-70"
        />
      ) : null}
      <div className="relative z-10 flex min-h-full flex-col justify-end gap-2.5 p-5 sm:p-7">
        {breadcrumbs && breadcrumbs.length > 0 ? (
          <Breadcrumbs
            items={breadcrumbs}
            className="text-white/75 [&_a:hover]:text-white [&_span]:text-white/80 [&_[aria-current=page]]:text-white"
          />
        ) : null}
        {eyebrow ? (
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#c6a76d]">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="max-w-3xl font-display text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl">
          {title}
        </h2>
        {description ? (
          <p className="max-w-2xl text-xs leading-relaxed text-white/80 sm:text-sm">
            {description}
          </p>
        ) : null}
        {meta || actions ? (
          <div className="mt-1 flex flex-wrap items-end justify-between gap-3">
            {meta ? (
              <div className="flex flex-wrap items-center gap-2">{meta}</div>
            ) : (
              <span />
            )}
            {actions ? (
              <div className="flex flex-wrap items-center gap-2">{actions}</div>
            ) : null}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}
