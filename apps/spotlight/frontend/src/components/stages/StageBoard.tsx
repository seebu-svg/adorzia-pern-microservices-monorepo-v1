import { Badge, cn } from '@adorzia/ui';

import {
  COMPETITION_STAGES,
  COMPETITION_STAGE_LABELS,
  SPOTLIGHT_ENTRIES,
  entryDrawerRecord,
  type CompetitionStage,
} from '../../data/mock';
import { useSpotlightDetailDrawer } from '../../hooks/useSpotlightDetailDrawer';

export interface StageBoardProps {
  activeStage: CompetitionStage;
}

/**
 * Competition stage board: every Spotlight entry grouped into its stage
 * column, with the current stage highlighted. Selecting a card opens the
 * contextual entry drawer.
 */
export function StageBoard({ activeStage }: StageBoardProps) {
  const openDetail = useSpotlightDetailDrawer();

  return (
    <div
      className="flex gap-4 overflow-x-auto pb-2"
      aria-label="Competition stage board"
    >
      {COMPETITION_STAGES.map((stage) => {
        const entries = SPOTLIGHT_ENTRIES.filter(
          (entry) => entry.stage === stage,
        );
        const isActive = stage === activeStage;
        return (
          <section
            key={stage}
            aria-label={`${COMPETITION_STAGE_LABELS[stage]} column`}
            className={cn(
              'flex w-72 shrink-0 flex-col gap-3 rounded-card border p-3 transition-colors',
              isActive
                ? 'border-accent bg-accent/5 ring-1 ring-accent/40'
                : 'border-border bg-background/60',
            )}
          >
            <header className="flex items-center justify-between gap-2 px-1">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                {COMPETITION_STAGE_LABELS[stage]}
              </h2>
              <Badge variant={isActive ? 'gold' : 'muted'}>
                {entries.length}
              </Badge>
            </header>
            <div className="flex flex-col gap-2">
              {entries.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => openDetail(entryDrawerRecord(entry))}
                  aria-label={`Open entry ${entry.title}`}
                  className="flex flex-col gap-2 rounded-card border border-border bg-card p-3 text-left shadow-card transition-colors hover:border-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="text-sm font-medium text-foreground">
                    {entry.title}
                  </span>
                  <span className="text-[11px] text-muted-foreground">
                    {entry.designer} · {entry.studio}
                  </span>
                  <span className="flex items-center justify-between gap-2">
                    <Badge variant="muted">{entry.category}</Badge>
                    <span className="text-[11px] text-muted-foreground">
                      {entry.score !== undefined
                        ? `Score ${entry.score}`
                        : entry.submittedAt}
                    </span>
                  </span>
                </button>
              ))}
              {entries.length === 0 ? (
                <p className="px-1 py-4 text-center text-xs text-muted-foreground">
                  No entries in this stage.
                </p>
              ) : null}
            </div>
          </section>
        );
      })}
    </div>
  );
}
