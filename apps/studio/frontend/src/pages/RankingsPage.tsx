import { Award, Boxes, Calculator, Medal, Sparkles, Trophy } from 'lucide-react';
import {
  Badge,
  DashboardGrid,
  Link,
  MetricCard,
  PageShell,
  buttonVariants,
} from '@adorzia/ui';

import { StudioPageBanner } from '../components/editorial';
import { CURRENT_DESIGNER_RANKING } from '../data/rankings';
import { STUDIO_HEROES } from '../data/studioImagery';
import {
  ProgressionComparisonPanel,
  RankAchievementsPanel,
  RankActivityFactorsPanel,
  RankPrestigePanel,
  RankProgressionPanel,
  RankRecognitionSystemsPanel,
  RankRequirementsPanel,
  RankingCalculatorPanel,
  RankingLeaderboardPanel,
  RankingRulesNotice,
  StyleBoxCreditsChartPanel,
  StyleBoxPassingScoresPanel,
} from '../features/rankings/components/RankingPanels';
import { DESIGNER_RANKS } from '../features/rankings/model/ranking';

/**
 * Rankings: the Designer Rank ladder earned exclusively through evaluated
 * StyleBoxes, with mandatory qualifications, passing scores, a ranking
 * calculator and the recognition systems that sit alongside rank.
 */
export function RankingsPage() {
  const ranking = CURRENT_DESIGNER_RANKING;
  const { achieved, next, scToNext, summary } = ranking;
  const rankIndex = DESIGNER_RANKS.findIndex(
    (rank) => rank.id === achieved.id,
  );

  return (
    <PageShell title="Rankings" layout="wide" hideHeader>
      <div className="flex flex-col gap-5">
        <StudioPageBanner
          image={STUDIO_HEROES.rankings.src}
          imageAlt={STUDIO_HEROES.rankings.alt}
          eyebrow="Recognition"
          title="Rankings"
          description="Designer rank is earned exclusively through evaluated StyleBoxes."
          breadcrumbs={[{ label: 'Career' }, { label: 'Rankings' }]}
          meta={
            <Badge variant="gold">
              {`${achieved.title} · ${summary.totalSc} SC`}
            </Badge>
          }
          actions={
            <>
              <Link
                to="/creative/styleboxes"
                className={buttonVariants({ variant: 'primary', size: 'sm' })}
              >
                <Boxes aria-hidden="true" className="size-3.5" />
                Explore StyleBoxes
              </Link>
              <a
                href="#ranking-calculator"
                className={buttonVariants({ variant: 'secondary', size: 'sm' })}
              >
                <Calculator aria-hidden="true" className="size-3.5" />
                Ranking calculator
              </a>
            </>
          }
        />

        <DashboardGrid>
          <MetricCard
            className="sm:col-span-1 lg:col-span-3"
            label="Current rank"
            value={achieved.title}
            icon={<Trophy aria-hidden="true" className="size-4" />}
            tone="primary"
            context={`Level ${rankIndex + 1} of ${DESIGNER_RANKS.length} · ${summary.approvedStyleBoxes} approved StyleBoxes`}
          />
          <MetricCard
            className="sm:col-span-1 lg:col-span-3"
            label="Style Credits"
            value={`${summary.totalSc} SC`}
            icon={<Sparkles aria-hidden="true" className="size-4" />}
            tone="accent"
            context="Earned from approved StyleBox evaluations"
          />
          <MetricCard
            className="sm:col-span-1 lg:col-span-3"
            label="To next rank"
            value={next ? `${scToNext.toLocaleString('en-US')} SC` : 'Top rank'}
            icon={<Medal aria-hidden="true" className="size-4" />}
            tone="info"
            context={
              next
                ? `${next.title} unlocks at ${next.minSc.toLocaleString('en-US')} SC`
                : 'Highest rank reached'
            }
          />
          <MetricCard
            className="sm:col-span-1 lg:col-span-3"
            label="Approved StyleBoxes"
            value={summary.approvedStyleBoxes}
            icon={<Award aria-hidden="true" className="size-4" />}
            tone="success"
            context={`${summary.hardOrInsaneCompletions} Hard or Insane · ${summary.insaneCompletions} Insane`}
          />

          <RankProgressionPanel ranking={ranking} />
          <RankRequirementsPanel ranking={ranking} />
          <StyleBoxPassingScoresPanel />
          <ProgressionComparisonPanel />
          <RankingCalculatorPanel />
          <StyleBoxCreditsChartPanel />
          <RankingLeaderboardPanel />
          <RankAchievementsPanel />
          <RankPrestigePanel />
          <RankActivityFactorsPanel />
          <RankRecognitionSystemsPanel />
          <RankingRulesNotice />
        </DashboardGrid>
      </div>
    </PageShell>
  );
}
