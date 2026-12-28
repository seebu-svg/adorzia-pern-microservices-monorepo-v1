import type { ReactNode } from 'react';

import { cn } from '../utils/cn.js';
import { EmptyState } from './states.js';
import {
  TONE_SOFT_BG_CLASS,
  TONE_TEXT_CLASS,
} from './tone.js';
import type { DashboardTone } from './types.js';

export interface ActivityFeedItem {
  id: string;
  title: ReactNode;
  description?: ReactNode;
  timestamp?: ReactNode;
  actor?: ReactNode;
  icon?: ReactNode;
  tone?: DashboardTone;
  onSelect?: () => void;
  ariaLabel?: string;
}

export interface ActivityFeedProps {
  items: readonly ActivityFeedItem[];
  emptyState?: ReactNode;
  className?: string;
}

/**
 * Reusable activity timeline with tone-coded markers, compact metadata and
 * optional row selection for contextual drawers.
 */
export function ActivityFeed({
  items,
  emptyState,
  className,
}: ActivityFeedProps) {
  if (items.length === 0) {
    return (
      <div className={className}>
        {emptyState ?? (
          <EmptyState
            compact
            title="No recent activity"
            description="Workspace events will appear here as they happen."
          />
        )}
      </div>
    );
  }

  return (
    <ol className={cn('flex flex-col', className)}>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        const body = (
          <>
            <span
              aria-hidden="true"
              className={cn(
                'relative z-10 inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-border',
                TONE_SOFT_BG_CLASS[item.tone ?? 'accent'],
                TONE_TEXT_CLASS[item.tone ?? 'accent'],
              )}
            >
              {item.icon ?? (
                <span className="size-2 rounded-full bg-current" />
              )}
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <span className="min-w-0 text-sm font-medium text-foreground">
                  {item.title}
                </span>
                {item.timestamp ? (
                  <span className="shrink-0 text-[11px] text-muted-foreground">
                    {item.timestamp}
                  </span>
                ) : null}
              </span>
              {item.description ? (
                <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                  {item.description}
                </span>
              ) : null}
              {item.actor ? (
                <span className="mt-1 block text-[11px] text-muted-foreground">
                  {item.actor}
                </span>
              ) : null}
            </span>
          </>
        );

        return (
          <li key={item.id} className="relative flex gap-3 pb-4 last:pb-0">
            {!isLast ? (
              <span
                aria-hidden="true"
                className="absolute left-4 top-8 bottom-0 w-px -translate-x-1/2 bg-border"
              />
            ) : null}
            {item.onSelect ? (
              <button
                type="button"
                onClick={item.onSelect}
                aria-label={item.ariaLabel}
                className="flex w-full items-start gap-3 rounded-button text-left transition-colors hover:bg-background/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {body}
              </button>
            ) : (
              <div className="flex w-full items-start gap-3">{body}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
