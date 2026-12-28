import { Inbox, RefreshCw, TriangleAlert } from 'lucide-react';
import type { HTMLAttributes, ReactNode } from 'react';

import { Button } from '../components/button.js';
import { cn } from '../utils/cn.js';
import { DashboardCard, DashboardGrid } from './grid.js';
import type { DashboardDataState, DashboardSpan } from './types.js';

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  className?: string;
}

/** Pulse placeholder used for loading skeletons. */
export function Skeleton({ className, ...rest }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn('animate-pulse rounded-button bg-border/70', className)}
      {...rest}
    />
  );
}

export interface DashboardSkeletonProps {
  rows?: number;
  label?: string;
  className?: string;
}

/** Skeleton block used inside dashboard panel loading states. */
export function DashboardSkeleton({
  rows = 3,
  label = 'Loading dashboard content',
  className,
}: DashboardSkeletonProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn('flex flex-col gap-3', className)}
    >
      <span className="sr-only">{label}</span>
      <Skeleton className="h-3 w-1/3" />
      <div className="flex flex-col gap-2">
        {Array.from({ length: rows }, (_, index) => (
          <div
            key={index}
            className="flex items-center gap-3 rounded-button border border-border bg-background/50 px-3 py-2.5"
          >
            <Skeleton className="size-8 shrink-0 rounded-full" />
            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
              <Skeleton className="h-2.5 w-2/3" />
              <Skeleton className="h-2 w-1/2" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export interface EmptyStateProps {
  title: string;
  description?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
  compact?: boolean;
  className?: string;
}

/** Reusable empty state for dashboard panels and filtered collections. */
export function EmptyState({
  title,
  description,
  icon,
  action,
  compact = false,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-2 rounded-button border border-dashed border-border bg-background/50 px-4 text-center',
        compact ? 'py-5' : 'py-10',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="inline-flex size-9 items-center justify-center rounded-full bg-accent/15 text-gold-text"
      >
        {icon ?? <Inbox className="size-4" />}
      </span>
      <p className="text-sm font-medium text-foreground">{title}</p>
      {description ? (
        <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
      {action ? <div className="mt-1">{action}</div> : null}
    </div>
  );
}

export interface ErrorStateProps {
  title?: string;
  description?: ReactNode;
  onRetry?: () => void;
  retryLabel?: string;
  compact?: boolean;
  className?: string;
}

/** Reusable error state with an optional retry action. */
export function ErrorState({
  title = 'Something went wrong',
  description = 'This section could not be loaded. Try again or check back shortly.',
  onRetry,
  retryLabel = 'Try again',
  compact = false,
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        'flex flex-col items-center justify-center gap-2 rounded-button border border-error/30 bg-error/5 px-4 text-center',
        compact ? 'py-5' : 'py-10',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="inline-flex size-9 items-center justify-center rounded-full bg-error/10 text-error-text"
      >
        <TriangleAlert className="size-4" />
      </span>
      <p className="text-sm font-medium text-foreground">{title}</p>
      {description ? (
        <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
      {onRetry ? (
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={onRetry}
          className="mt-1"
        >
          <RefreshCw aria-hidden="true" className="size-3.5" />
          {retryLabel}
        </Button>
      ) : null}
    </div>
  );
}

export interface DataStateBoundaryProps {
  state: DashboardDataState;
  loading?: ReactNode;
  empty?: ReactNode;
  error?: ReactNode;
  children: ReactNode;
}

/**
 * Applies loading, empty and error treatments around panel content while
 * leaving ready-state children untouched.
 */
export function DataStateBoundary({
  state,
  loading,
  empty,
  error,
  children,
}: DataStateBoundaryProps) {
  if (state === 'loading') {
    return <>{loading ?? <DashboardSkeleton />}</>;
  }
  if (state === 'empty') {
    return (
      <>
        {empty ?? (
          <EmptyState
            title="Nothing here yet"
            description="New activity will appear here once the workspace receives data."
          />
        )}
      </>
    );
  }
  if (state === 'error') {
    return (
      <>
        {error ?? (
          <ErrorState description="We could not load this section. Try again in a moment." />
        )}
      </>
    );
  }
  return <>{children}</>;
}

export interface DashboardLoadingLayoutProps {
  spans: readonly DashboardSpan[];
  label?: string;
}

/**
 * Responsive loading skeleton mirrored against a dashboard's row spans so the
 * layout does not jump while data loads.
 */
export function DashboardLoadingLayout({
  spans,
  label = 'Loading dashboard',
}: DashboardLoadingLayoutProps) {
  return (
    <DashboardGrid aria-busy="true" aria-label={label}>
      {spans.map((span, index) => (
        <DashboardCard
          key={`${span}-${index}`}
          span={span}
          eyebrow={<Skeleton className="h-2.5 w-24" />}
          title={<Skeleton className="h-4 w-40" />}
        >
          <DashboardSkeleton
            rows={span <= 3 ? 2 : span >= 8 ? 4 : 3}
            label={label}
          />
        </DashboardCard>
      ))}
    </DashboardGrid>
  );
}
