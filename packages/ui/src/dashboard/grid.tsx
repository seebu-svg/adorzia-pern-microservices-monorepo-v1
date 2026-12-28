import type { HTMLAttributes, ReactNode } from 'react';

import { cn } from '../utils/cn.js';
import type { DashboardSpan, DashboardTabletSpan } from './types.js';

const SPAN_CLASS: Record<DashboardSpan, string> = {
  1: 'lg:col-span-1',
  2: 'lg:col-span-2',
  3: 'lg:col-span-3',
  4: 'lg:col-span-4',
  5: 'lg:col-span-5',
  6: 'lg:col-span-6',
  7: 'lg:col-span-7',
  8: 'lg:col-span-8',
  9: 'lg:col-span-9',
  10: 'lg:col-span-10',
  11: 'lg:col-span-11',
  12: 'lg:col-span-12',
};

const TABLET_SPAN_CLASS: Record<DashboardTabletSpan, string> = {
  half: 'sm:col-span-1',
  full: 'sm:col-span-2',
};

export interface DashboardGridProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

/**
 * Shared responsive dashboard grid: single column on mobile, two columns on
 * tablet and a 12-column editorial grid on desktop.
 */
export function DashboardGrid({
  className,
  children,
  ...rest
}: DashboardGridProps) {
  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

export interface SectionHeaderProps {
  eyebrow?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  className?: string;
}

/** Reusable section header with eyebrow, title, description and actions. */
export function SectionHeader({
  eyebrow,
  title,
  description,
  actions,
  className,
}: SectionHeaderProps) {
  return (
    <header
      className={cn(
        'flex flex-wrap items-start justify-between gap-3',
        className,
      )}
    >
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
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      {actions ? (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      ) : null}
    </header>
  );
}

export interface DashboardCardProps
  extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Desktop span within the 12-column grid. */
  span?: DashboardSpan;
  /** Tablet span override; defaults to full for spans of 4+, half otherwise. */
  tabletSpan?: DashboardTabletSpan;
  eyebrow?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  footer?: ReactNode;
  bodyClassName?: string;
  children?: ReactNode;
}

/** Shared dashboard panel with responsive spans and a reusable section header. */
export function DashboardCard({
  span = 12,
  tabletSpan,
  eyebrow,
  title,
  description,
  actions,
  footer,
  bodyClassName,
  className,
  children,
  ...rest
}: DashboardCardProps) {
  const resolvedTabletSpan = tabletSpan ?? (span >= 4 ? 'full' : 'half');
  const hasHeader = Boolean(eyebrow || title || description || actions);

  return (
    <section
      className={cn(
        'flex min-w-0 flex-col gap-4 rounded-card border border-border bg-card p-5 shadow-card',
        TABLET_SPAN_CLASS[resolvedTabletSpan],
        SPAN_CLASS[span],
        className,
      )}
      {...rest}
    >
      {hasHeader ? (
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          description={description}
          actions={actions}
        />
      ) : null}
      <div className={cn('min-w-0 flex-1', bodyClassName)}>{children}</div>
      {footer ? (
        <footer className="border-t border-border pt-3">{footer}</footer>
      ) : null}
    </section>
  );
}
