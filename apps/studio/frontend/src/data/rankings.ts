import {
  DESIGNER_RANKS,
  evaluateDesignerRanking,
  resolveRanking,
  type DesignerRankId,
  type StyleBoxRankSummary,
} from '../features/rankings/model/ranking';
import { STYLEBOX_COMPLETED_SUBMISSIONS } from './styleBoxes';

/** Current designer ranking derived from evaluated StyleBox results only. */
export const CURRENT_DESIGNER_RANKING = evaluateDesignerRanking(
  STYLEBOX_COMPLETED_SUBMISSIONS,
);

export interface DesignerLevelSummary {
  title: string;
  tier: string;
  points: number;
  nextLevel: string;
  nextLevelPoints: number;
  progress: number;
}

const currentRankIndex = DESIGNER_RANKS.findIndex(
  (rank) => rank.id === CURRENT_DESIGNER_RANKING.achieved.id,
);

/** Compatibility shape consumed by navigation, profile and dashboard surfaces. */
export const CURRENT_DESIGNER_LEVEL: DesignerLevelSummary = {
  title: CURRENT_DESIGNER_RANKING.achieved.title,
  tier: `Level ${currentRankIndex + 1}`,
  points: CURRENT_DESIGNER_RANKING.summary.totalSc,
  nextLevel: CURRENT_DESIGNER_RANKING.next?.title ?? 'Top rank',
  nextLevelPoints:
    CURRENT_DESIGNER_RANKING.next?.minSc ??
    CURRENT_DESIGNER_RANKING.summary.totalSc,
  progress: CURRENT_DESIGNER_RANKING.progressPercent,
};

export type RankingMovement = 'up' | 'down' | 'flat';

export interface RankingLeaderboardEntry {
  rank: number;
  name: string;
  studio: string;
  styleCredits: number;
  approvedStyleBoxes: number;
  hardOrInsaneCompletions: number;
  insaneCompletions: number;
  rankId: DesignerRankId;
  rankTitle: string;
  movement: RankingMovement;
  isCurrentDesigner?: boolean;
}

interface LeaderboardSeed {
  name: string;
  studio: string;
  styleCredits: number;
  approvedStyleBoxes: number;
  hardOrInsaneCompletions: number;
  insaneCompletions: number;
  movement: RankingMovement;
}

function summaryForSeed(seed: LeaderboardSeed): StyleBoxRankSummary {
  const hardCompletions = Math.max(
    0,
    seed.hardOrInsaneCompletions - seed.insaneCompletions,
  );
  const easyCompletions = Math.max(
    0,
    seed.approvedStyleBoxes - seed.hardOrInsaneCompletions,
  );
  return {
    totalSc: seed.styleCredits,
    approvedStyleBoxes: seed.approvedStyleBoxes,
    hardOrInsaneCompletions: seed.hardOrInsaneCompletions,
    insaneCompletions: seed.insaneCompletions,
    approvedCounts: {
      Easy: easyCompletions,
      Medium: 0,
      Hard: hardCompletions,
      Insane: seed.insaneCompletions,
    },
    creditsByDifficulty: { Easy: 0, Medium: 0, Hard: 0, Insane: 0 },
    totalAttempts: seed.approvedStyleBoxes,
    failedAttempts: 0,
  };
}

const PEER_LEADERBOARD_SEEDS: readonly LeaderboardSeed[] = [
  {
    name: 'Yuki Tanaka',
    studio: 'Atelier Tanaka',
    styleCredits: 7480,
    approvedStyleBoxes: 46,
    hardOrInsaneCompletions: 42,
    insaneCompletions: 34,
    movement: 'flat',
  },
  {
    name: 'Thabo Mokoena',
    studio: 'Mokoena Atelier',
    styleCredits: 4260,
    approvedStyleBoxes: 24,
    hardOrInsaneCompletions: 22,
    insaneCompletions: 18,
    movement: 'flat',
  },
  {
    name: 'Noor Haddad',
    studio: 'Dar Noor',
    styleCredits: 2140,
    approvedStyleBoxes: 12,
    hardOrInsaneCompletions: 10,
    insaneCompletions: 7,
    movement: 'down',
  },
  {
    name: 'Elena Costa',
    studio: 'Costa Studio',
    styleCredits: 880,
    approvedStyleBoxes: 8,
    hardOrInsaneCompletions: 5,
    insaneCompletions: 0,
    movement: 'up',
  },
];

const currentSummary = CURRENT_DESIGNER_RANKING.summary;

const ALL_LEADERBOARD_SEEDS: readonly (LeaderboardSeed & {
  isCurrentDesigner?: boolean;
})[] = [
  ...PEER_LEADERBOARD_SEEDS,
  {
    name: 'Amara Okafor',
    studio: 'Maison Okafor',
    styleCredits: currentSummary.totalSc,
    approvedStyleBoxes: currentSummary.approvedStyleBoxes,
    hardOrInsaneCompletions: currentSummary.hardOrInsaneCompletions,
    insaneCompletions: currentSummary.insaneCompletions,
    movement: 'up',
    isCurrentDesigner: true,
  },
];

/** Designers ordered by Style Credits, with rank titles derived from the ladder. */
export const RANKING_LEADERBOARD: readonly RankingLeaderboardEntry[] =
  ALL_LEADERBOARD_SEEDS.slice()
    .sort((a, b) => b.styleCredits - a.styleCredits)
    .map((seed, index) => {
      const resolved = resolveRanking(summaryForSeed(seed));
      return {
        rank: index + 1,
        name: seed.name,
        studio: seed.studio,
        styleCredits: seed.styleCredits,
        approvedStyleBoxes: seed.approvedStyleBoxes,
        hardOrInsaneCompletions: seed.hardOrInsaneCompletions,
        insaneCompletions: seed.insaneCompletions,
        rankId: resolved.achieved.id,
        rankTitle: resolved.achieved.title,
        movement: seed.movement,
        isCurrentDesigner: seed.isCurrentDesigner,
      };
    });
