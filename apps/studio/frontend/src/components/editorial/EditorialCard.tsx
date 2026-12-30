import type { CSSProperties, ReactNode } from 'react';
import { Link, cn } from '@adorzia/ui';

export interface EditorialCardProps {
  image: string;
  imageAlt: string;
  title: ReactNode;
  eyebrow?: ReactNode;
  description?: ReactNode;
  badge?: ReactNode;
  footer?: ReactNode;
  overlayCaption?: ReactNode;
  /** Route target rendered as the card title link. */
  to?: string;
  aspectClassName?: string;
  /** Load the image eagerly for above-the-fold cards. */
  priority?: boolean;
  /** Staggered reveal delay in milliseconds (capped by callers). */
  revealDelay?: number;
  className?: string;
  bodyClassName?: string;
  children?: ReactNode;
}

/**
 * Image-led editorial card: photography with hover zoom, a contrast scrim, badges
 * and a structured body. Non-interactive by default so action buttons can sit
 * safely in the body or footer.
 */
export function EditorialCard({
  image,
  imageAlt,
  title,
  eyebrow,
  description,
  badge,
  footer,
  overlayCaption,
  to,
  aspectClassName = 'aspect-[4/3]',
  priority = false,
  revealDelay,
  className,
  bodyClassName,
  children,
}: EditorialCardProps) {
  const style =
    revealDelay && revealDelay > 0
      ? ({ '--reveal-delay': `${revealDelay}ms` } as CSSProperties)
      : undefined;

  return (
    <article
      className={cn(
        'group hover-lift reveal-fade flex min-w-0 flex-col overflow-hidden rounded-card border border-border bg-card shadow-card hover:border-accent/50',
        className,
      )}
      style={style}
    >
      <div
        className={cn(
          'relative isolate overflow-hidden bg-muted',
          aspectClassName,
        )}
      >
        <img
          src={image}
          alt={imageAlt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : undefined}
          className="absolute inset-0 size-full object-cover img-zoom"
        />
        <div
          aria-hidden="true"
          className="scrim-bottom pointer-events-none absolute inset-0"
        />
        {badge ? (
          <div className="absolute left-3 top-3 z-10 flex flex-wrap gap-1.5">
            {badge}
          </div>
        ) : null}
        {overlayCaption ? (
          <div className="absolute inset-x-0 bottom-0 z-10 p-4">
            {overlayCaption}
          </div>
        ) : null}
      </div>

      <div className={cn('flex flex-1 flex-col gap-2 p-4', bodyClassName)}>
        {eyebrow ? (
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-text">
            {eyebrow}
          </p>
        ) : null}
        <h3 className="font-display text-lg font-semibold leading-snug tracking-tight text-foreground">
          {to ? (
            <Link
              to={to}
              className="transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {title}
            </Link>
          ) : (
            title
          )}
        </h3>
        {description ? (
          <p className="text-xs leading-relaxed text-muted-foreground">
            {description}
          </p>
        ) : null}
        {children}
        {footer ? <div className="mt-auto pt-2">{footer}</div> : null}
      </div>
    </article>
  );
}
