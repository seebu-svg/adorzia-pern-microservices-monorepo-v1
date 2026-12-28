import { Badge, Link, cn } from '@adorzia/ui';

import {
  COMPETITION_STAGE_LABELS,
  COMPETITION_STAGE_LINKS,
  SPOTLIGHT_EVENT,
  SPOTLIGHT_ENTRIES,
  type CompetitionStage,
} from '../../data/mock';

const WINDOW_STATE_LABEL = {
  complete: 'Complete',
  current: 'Current',
  upcoming: 'Upcoming',
} as const;

export interface StageTrackerProps {
  /** Stage highlighted as the current route; defaults to the live event stage. */
  currentStage?: CompetitionStage;
}

/**
 * Horizontal competition stage tracker linking every stage route with its
 * event window and entry count.
 */
export function StageTracker({ currentStage }: StageTrackerProps) {
  return (
    <ol
      aria-label="Competition stage tracker"
      className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5"
    >
      {SPOTLIGHT_EVENT.stages.map((window, index) => {
        const stage = window.id as CompetitionStage;
        const link = COMPETITION_STAGE_LINKS[stage];
        const isActive = currentStage
          ? stage === currentStage
          : window.state === 'current';
        const count = SPOTLIGHT_ENTRIES.filter(
          (entry) => entry.stage === stage,
        ).length;
        return (
          <li key={window.id}>
            <Link
              to={link}
              aria-label={`Open ${COMPETITION_STAGE_LABELS[stage]} stage`}
              className={cn(
                'flex flex-col gap-2 rounded-card border p-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                isActive
                  ? 'border-accent bg-accent/10 shadow-card'
                  : 'border-border bg-card shadow-card hover:border-accent/50',
              )}
            >
              <span className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  Stage {index + 1}
                </span>
                <Badge
                  variant={
                    window.state === 'complete'
                      ? 'success'
                      : window.state === 'current'
                        ? 'gold'
                        : 'muted'
                  }
                >
                  {WINDOW_STATE_LABEL[window.state]}
                </Badge>
              </span>
              <span className="font-sans text-base font-semibold tracking-tight text-foreground">
                {COMPETITION_STAGE_LABELS[stage]}
              </span>
              <span className="text-[11px] text-muted-foreground">
                {window.date} · {count} entries
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
