import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@adorzia/ui';

/** Column span within the 6-column Studio bento grid. */
export type BentoCardSpan = 'sm' | 'md' | 'lg' | 'full';

const SPAN_CLASS: Record<BentoCardSpan, string> = {
  sm: 'xl:col-span-2',
  md: 'sm:col-span-2 xl:col-span-3',
  lg: 'sm:col-span-2 xl:col-span-4',
  full: 'sm:col-span-2 xl:col-span-6',
};

export interface BentoGridProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

/** Modular bento grid used by Studio workspace pages. */
export function BentoGrid({ className, children, ...rest }: BentoGridProps) {
  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-6',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

export interface BentoCardProps
  extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  span?: BentoCardSpan;
  eyebrow?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  children?: ReactNode;
}

/** Single bento tile with an optional header row and contextual action. */
export function BentoCard({
  span = 'sm',
  eyebrow,
  title,
  description,
  action,
  className,
  children,
  ...rest
}: BentoCardProps) {
  return (
    <section
      className={cn(
        'flex flex-col gap-3 rounded-card border border-border bg-card p-5 shadow-card transition-shadow hover:shadow-card-hover',
        SPAN_CLASS[span],
        className,
      )}
      {...rest}
    >
      {eyebrow || title || action ? (
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            {eyebrow ? (
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {eyebrow}
              </p>
            ) : null}
            {title ? (
              <h2 className="mt-1 font-sans text-base font-semibold tracking-tight text-foreground">
                {title}
              </h2>
            ) : null}
            {description ? (
              <p className="mt-1 text-sm text-muted-foreground">
                {description}
              </p>
            ) : null}
          </div>
          {action ? <div className="shrink-0">{action}</div> : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}
