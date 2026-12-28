import { Gavel } from 'lucide-react';
import {
  Badge,
  PageShell,
  buttonVariants,
} from '@adorzia/ui';

import { StageBoard } from '../components/stages/StageBoard';
import { StageTracker } from '../components/stages/StageTracker';
import {
  COMPETITION_STAGE_DESCRIPTIONS,
  COMPETITION_STAGE_LABELS,
  JUDGE_STATUS_LABELS,
  SPOTLIGHT_ENTRIES,
  SPOTLIGHT_EVENT,
  SPOTLIGHT_JUDGES,
  eventDrawerRecord,
  judgeDrawerRecord,
  type CompetitionStage,
} from '../data/mock';
import { useSpotlightDetailDrawer } from '../hooks/useSpotlightDetailDrawer';

export interface SpotlightStagePageProps {
  stage: CompetitionStage;
}

/**
 * Spotlight competition stage workspace: full-width stage board with the
 * current stage highlighted, plus stage-specific judging panel support.
 */
export function SpotlightStagePage({ stage }: SpotlightStagePageProps) {
  const openDetail = useSpotlightDetailDrawer();
  const stageEntries = SPOTLIGHT_ENTRIES.filter(
    (entry) => entry.stage === stage,
  );

  return (
    <PageShell
      title={COMPETITION_STAGE_LABELS[stage]}
      description={COMPETITION_STAGE_DESCRIPTIONS[stage]}
      layout="full"
      meta={<Badge variant="muted">{stageEntries.length} entries</Badge>}
      actions={
        <button
          type="button"
          onClick={() => openDetail(eventDrawerRecord(SPOTLIGHT_EVENT))}
          className={buttonVariants({ variant: 'secondary', size: 'sm' })}
        >
          Open event details
        </button>
      }
    >
      <div className="flex flex-col gap-5">
        <StageTracker currentStage={stage} />

        <div className="flex flex-col gap-3">
          <header className="flex items-center justify-between gap-3">
            <h2 className="font-sans text-base font-semibold tracking-tight text-foreground">
              Stage board
            </h2>
            <span className="text-xs text-muted-foreground">
              Entries move from applications through to results
            </span>
          </header>
          <StageBoard activeStage={stage} />
        </div>

        {stage === 'judging' ? (
          <section className="flex flex-col gap-3">
            <header className="flex items-center justify-between gap-3">
              <h2 className="flex items-center gap-2 font-sans text-base font-semibold tracking-tight text-foreground">
                <Gavel aria-hidden="true" className="size-4 text-accent" />
                Judging panel
              </h2>
              <Badge variant="muted">{SPOTLIGHT_JUDGES.length} judges</Badge>
            </header>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {SPOTLIGHT_JUDGES.map((judge) => {
                const progress = Math.round(
                  (judge.entriesScored / judge.entriesAssigned) * 100,
                );
                return (
                  <button
                    key={judge.id}
                    type="button"
                    onClick={() => openDetail(judgeDrawerRecord(judge))}
                    aria-label={`Open judge ${judge.name}`}
                    className="flex flex-col gap-3 rounded-card border border-border bg-card p-5 text-left shadow-card transition-colors hover:border-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span
                        aria-hidden="true"
                        className="inline-flex size-10 items-center justify-center rounded-button bg-primary text-xs font-semibold text-primary-foreground"
                      >
                        {judge.initials}
                      </span>
                      <Badge
                        variant={
                          judge.status === 'completed'
                            ? 'success'
                            : judge.status === 'active'
                              ? 'gold'
                              : 'muted'
                        }
                      >
                        {JUDGE_STATUS_LABELS[judge.status]}
                      </Badge>
                    </span>
                    <span>
                      <span className="block font-sans text-base font-semibold tracking-tight text-foreground">
                        {judge.name}
                      </span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">
                        {judge.role}
                      </span>
                    </span>
                    <span className="block">
                      <span
                        className="block h-1.5 overflow-hidden rounded-full bg-border"
                        aria-hidden="true"
                      >
                        <span
                          className="block h-full rounded-full bg-accent"
                          style={{ width: `${progress}%` }}
                        />
                      </span>
                      <span className="mt-1.5 block text-[11px] text-muted-foreground">
                        {judge.entriesScored} / {judge.entriesAssigned} entries
                        scored
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        ) : null}
      </div>
    </PageShell>
  );
}
