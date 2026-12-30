import { describe, expect, it } from 'vitest';

import {
  CURRENT_DESIGNER_LEVEL,
  CURRENT_DESIGNER_RANKING,
  RANKING_LEADERBOARD,
} from '../src/data/rankings';
import {
  STYLEBOX_AVERAGE_SC,
  STYLEBOX_COMPLETED_SUBMISSIONS,
  STYLEBOX_DIFFICULTY_ORDER,
  STYLEBOX_PASSING_SCORES,
  type StyleBoxDifficulty,
  type StyleBoxResult,
} from '../src/data/styleBoxes';
import {
  DESIGNER_RANKS,
  RANK_ACTIVITY_FACTORS,
  RANKING_RULES_NOTICE,
  RANK_PRESTIGE_TAGLINE,
  RANK_RECOGNITION_SYSTEMS,
  buildProgressionComparison,
  evaluateDesignerRanking,
  evaluateStyleBoxResults,
  formatRankRange,
  isStyleBoxResultPassed,
  resolveRanking,
  simulateStyleBoxRanking,
  type StyleBoxRankSummary,
} from '../src/features/rankings/model/ranking';

let resultCounter = 0;

function makeResult(params: {
  styleBoxId?: string;
  difficulty: StyleBoxDifficulty;
  score: number;
  credits?: number;
  placement?: StyleBoxResult['placement'];
  attempt?: number;
}): StyleBoxResult {
  resultCounter += 1;
  return {
    id: `result-${resultCounter}`,
    styleBoxId: params.styleBoxId ?? `box-${resultCounter}`,
    title: `StyleBox ${resultCounter}`,
    category: 'Fashion Design',
    difficulty: params.difficulty,
    placement: params.placement ?? 'Finalist',
    score: params.score,
    creditsAwarded: params.credits ?? 0,
    attempt: params.attempt ?? 1,
    submitted: '01 Jan 2027',
    reviewer: 'Jury',
    reviewerRole: 'Panel',
    feedback: 'Feedback',
    date: '02 Jan 2027',
  };
}

function makeSummary(
  overrides: Partial<StyleBoxRankSummary> = {},
): StyleBoxRankSummary {
  return {
    totalSc: 0,
    approvedStyleBoxes: 0,
    hardOrInsaneCompletions: 0,
    insaneCompletions: 0,
    approvedCounts: { Easy: 0, Medium: 0, Hard: 0, Insane: 0 },
    creditsByDifficulty: { Easy: 0, Medium: 0, Hard: 0, Insane: 0 },
    totalAttempts: 0,
    failedAttempts: 0,
    ...overrides,
  };
}

describe('ranking thresholds and qualification gating', () => {
  it('resolves each rank at exact SC boundaries with qualifications met', () => {
    const cases: readonly {
      totalSc: number;
      counts: StyleBoxRankSummary['approvedCounts'];
      expected: string;
    }[] = [
      {
        totalSc: 0,
        counts: { Easy: 0, Medium: 0, Hard: 0, Insane: 0 },
        expected: 'Novice',
      },
      {
        totalSc: 99,
        counts: { Easy: 3, Medium: 0, Hard: 0, Insane: 0 },
        expected: 'Novice',
      },
      {
        totalSc: 100,
        counts: { Easy: 3, Medium: 0, Hard: 0, Insane: 0 },
        expected: 'Apprentice',
      },
      {
        totalSc: 499,
        counts: { Easy: 3, Medium: 0, Hard: 0, Insane: 0 },
        expected: 'Apprentice',
      },
      {
        totalSc: 500,
        counts: { Easy: 0, Medium: 0, Hard: 3, Insane: 0 },
        expected: 'Designer',
      },
      {
        totalSc: 1499,
        counts: { Easy: 0, Medium: 0, Hard: 3, Insane: 0 },
        expected: 'Designer',
      },
      {
        totalSc: 1500,
        counts: { Easy: 0, Medium: 0, Hard: 0, Insane: 5 },
        expected: 'Senior Designer',
      },
      {
        totalSc: 3499,
        counts: { Easy: 0, Medium: 0, Hard: 0, Insane: 5 },
        expected: 'Senior Designer',
      },
      {
        totalSc: 3500,
        counts: { Easy: 0, Medium: 0, Hard: 0, Insane: 15 },
        expected: 'Lead Designer',
      },
      {
        totalSc: 6999,
        counts: { Easy: 0, Medium: 0, Hard: 0, Insane: 15 },
        expected: 'Lead Designer',
      },
      {
        totalSc: 7000,
        counts: { Easy: 0, Medium: 0, Hard: 0, Insane: 30 },
        expected: 'Elite Designer',
      },
    ];

    for (const entry of cases) {
      const approvedStyleBoxes =
        entry.counts.Easy +
        entry.counts.Medium +
        entry.counts.Hard +
        entry.counts.Insane;
      const ranking = resolveRanking(
        makeSummary({
          totalSc: entry.totalSc,
          approvedStyleBoxes,
          hardOrInsaneCompletions: entry.counts.Hard + entry.counts.Insane,
          insaneCompletions: entry.counts.Insane,
          approvedCounts: entry.counts,
        }),
      );
      expect(ranking.achieved.title).toBe(entry.expected);
    }
  });

  it('gates Designer rank behind Hard or Insane completions even with enough SC', () => {
    const ranking = resolveRanking(
      makeSummary({
        totalSc: 510,
        approvedStyleBoxes: 34,
        approvedCounts: { Easy: 34, Medium: 0, Hard: 0, Insane: 0 },
      }),
    );

    expect(ranking.achieved.title).toBe('Apprentice');
    expect(ranking.next?.title).toBe('Designer');
    expect(ranking.qualificationProgress).toMatchObject({
      current: 0,
      required: 3,
      met: false,
      label: '0 of 3 Hard or Insane completions',
    });
  });

  it('accepts both Hard and Insane completions toward the Designer qualification', () => {
    const fromHard = resolveRanking(
      makeSummary({
        totalSc: 500,
        approvedStyleBoxes: 3,
        hardOrInsaneCompletions: 3,
        approvedCounts: { Easy: 0, Medium: 0, Hard: 3, Insane: 0 },
      }),
    );
    const fromMixed = resolveRanking(
      makeSummary({
        totalSc: 500,
        approvedStyleBoxes: 3,
        hardOrInsaneCompletions: 3,
        insaneCompletions: 1,
        approvedCounts: { Easy: 0, Medium: 0, Hard: 2, Insane: 1 },
      }),
    );
    const fromInsane = resolveRanking(
      makeSummary({
        totalSc: 500,
        approvedStyleBoxes: 3,
        hardOrInsaneCompletions: 3,
        insaneCompletions: 3,
        approvedCounts: { Easy: 0, Medium: 0, Hard: 0, Insane: 3 },
      }),
    );

    expect(fromHard.achieved.title).toBe('Designer');
    expect(fromMixed.achieved.title).toBe('Designer');
    expect(fromInsane.achieved.title).toBe('Designer');
  });

  it('requires increasing Insane completion counts for higher ranks', () => {
    const senior = resolveRanking(
      makeSummary({
        totalSc: 1500,
        approvedStyleBoxes: 5,
        hardOrInsaneCompletions: 5,
        insaneCompletions: 5,
        approvedCounts: { Easy: 0, Medium: 0, Hard: 0, Insane: 5 },
      }),
    );
    expect(senior.achieved.title).toBe('Senior Designer');
    expect(senior.next?.title).toBe('Lead Designer');
    expect(senior.qualificationProgress).toMatchObject({
      current: 5,
      required: 15,
      met: false,
      label: '5 of 15 Insane completions',
    });

    const lead = resolveRanking(
      makeSummary({
        totalSc: 3500,
        approvedStyleBoxes: 15,
        hardOrInsaneCompletions: 15,
        insaneCompletions: 15,
        approvedCounts: { Easy: 0, Medium: 0, Hard: 0, Insane: 15 },
      }),
    );
    expect(lead.achieved.title).toBe('Lead Designer');
    expect(lead.next?.title).toBe('Elite Designer');

    const elite = resolveRanking(
      makeSummary({
        totalSc: 7000,
        approvedStyleBoxes: 30,
        hardOrInsaneCompletions: 30,
        insaneCompletions: 30,
        approvedCounts: { Easy: 0, Medium: 0, Hard: 0, Insane: 30 },
      }),
    );
    expect(elite.achieved.title).toBe('Elite Designer');
    expect(elite.next).toBeNull();
    expect(elite.scToNext).toBe(0);
    expect(elite.progressPercent).toBe(100);
    expect(elite.qualificationProgress).toBeNull();
  });

  it('requires three approved StyleBoxes for Apprentice', () => {
    const ranking = resolveRanking(
      makeSummary({
        totalSc: 150,
        approvedStyleBoxes: 2,
        approvedCounts: { Easy: 2, Medium: 0, Hard: 0, Insane: 0 },
      }),
    );

    expect(ranking.achieved.title).toBe('Novice');
    expect(ranking.next?.title).toBe('Apprentice');
    expect(ranking.qualificationProgress).toMatchObject({
      current: 2,
      required: 3,
      met: false,
      label: '2 of 3 approved StyleBoxes',
    });

    const qualified = resolveRanking(
      makeSummary({
        totalSc: 150,
        approvedStyleBoxes: 3,
        approvedCounts: { Easy: 3, Medium: 0, Hard: 0, Insane: 0 },
      }),
    );
    expect(qualified.achieved.title).toBe('Apprentice');
  });
});

describe('StyleBox passing scores and evaluation', () => {
  it('enforces the exact passing score boundary for every difficulty', () => {
    const expected: Record<StyleBoxDifficulty, number> = {
      Easy: 60,
      Medium: 65,
      Hard: 75,
      Insane: 85,
    };

    expect(STYLEBOX_PASSING_SCORES).toEqual(expected);

    for (const difficulty of STYLEBOX_DIFFICULTY_ORDER) {
      const passingScore = expected[difficulty];
      const failed = makeResult({
        difficulty,
        score: passingScore - 1,
        credits: STYLEBOX_AVERAGE_SC[difficulty],
      });
      const passed = makeResult({
        difficulty,
        score: passingScore,
        credits: STYLEBOX_AVERAGE_SC[difficulty],
      });

      expect(isStyleBoxResultPassed(failed)).toBe(false);
      expect(isStyleBoxResultPassed(passed)).toBe(true);

      const failedResult = evaluateStyleBoxResults([failed]);
      expect(failedResult.approvedResults).toHaveLength(0);
      expect(failedResult.failedResults).toHaveLength(1);
      expect(failedResult.summary.totalSc).toBe(0);
      expect(failedResult.summary.approvedStyleBoxes).toBe(0);
      expect(failedResult.summary.failedAttempts).toBe(1);
      expect(failedResult.summary.approvedCounts[difficulty]).toBe(0);

      const passedResult = evaluateStyleBoxResults([passed]);
      expect(passedResult.approvedResults).toHaveLength(1);
      expect(passedResult.failedResults).toHaveLength(0);
      expect(passedResult.summary.totalSc).toBe(
        STYLEBOX_AVERAGE_SC[difficulty],
      );
      expect(passedResult.summary.approvedStyleBoxes).toBe(1);
      expect(passedResult.summary.approvedCounts[difficulty]).toBe(1);
    }
  });

  it('awards zero SC and no qualification credit for failed attempts', () => {
    const evaluation = evaluateStyleBoxResults([
      makeResult({
        difficulty: 'Hard',
        score: 74,
        credits: 40,
        placement: 'Not placed',
      }),
      makeResult({
        difficulty: 'Insane',
        score: 84,
        credits: 85,
        placement: 'Not placed',
      }),
    ]);

    expect(evaluation.summary.totalSc).toBe(0);
    expect(evaluation.summary.approvedStyleBoxes).toBe(0);
    expect(evaluation.summary.hardOrInsaneCompletions).toBe(0);
    expect(evaluation.summary.insaneCompletions).toBe(0);
    expect(evaluation.summary.failedAttempts).toBe(2);
    expect(evaluation.summary.totalAttempts).toBe(2);
    expect(evaluation.summary.creditsByDifficulty).toEqual({
      Easy: 0,
      Medium: 0,
      Hard: 0,
      Insane: 0,
    });
  });

  it('awards credits once per StyleBox across a failed attempt and resubmission', () => {
    const evaluation = evaluateStyleBoxResults([
      makeResult({
        styleBoxId: 'stylebox-opera-coat',
        difficulty: 'Hard',
        score: 68,
        credits: 0,
        placement: 'Not placed',
        attempt: 1,
      }),
      makeResult({
        styleBoxId: 'stylebox-opera-coat',
        difficulty: 'Hard',
        score: 79,
        credits: 38,
        placement: 'Finalist',
        attempt: 2,
      }),
    ]);

    expect(evaluation.approvedResults).toHaveLength(1);
    expect(evaluation.failedResults).toHaveLength(1);
    expect(evaluation.summary.totalSc).toBe(38);
    expect(evaluation.summary.approvedStyleBoxes).toBe(1);
    expect(evaluation.summary.hardOrInsaneCompletions).toBe(1);
    expect(evaluation.summary.failedAttempts).toBe(1);
    expect(evaluation.summary.totalAttempts).toBe(2);
  });

  it('keeps only the highest-scoring passing attempt for duplicate StyleBoxes', () => {
    const lowerFirst = evaluateStyleBoxResults([
      makeResult({
        styleBoxId: 'stylebox-atelier-noir',
        difficulty: 'Hard',
        score: 76,
        credits: 32,
        attempt: 1,
      }),
      makeResult({
        styleBoxId: 'stylebox-atelier-noir',
        difficulty: 'Hard',
        score: 88,
        credits: 40,
        attempt: 2,
      }),
    ]);
    const higherFirst = evaluateStyleBoxResults([
      makeResult({
        styleBoxId: 'stylebox-atelier-noir',
        difficulty: 'Hard',
        score: 88,
        credits: 40,
        attempt: 2,
      }),
      makeResult({
        styleBoxId: 'stylebox-atelier-noir',
        difficulty: 'Hard',
        score: 76,
        credits: 32,
        attempt: 1,
      }),
    ]);

    for (const evaluation of [lowerFirst, higherFirst]) {
      expect(evaluation.approvedResults).toHaveLength(1);
      expect(evaluation.approvedResults[0]!.score).toBe(88);
      expect(evaluation.summary.totalSc).toBe(40);
      expect(evaluation.summary.approvedStyleBoxes).toBe(1);
      expect(evaluation.summary.hardOrInsaneCompletions).toBe(1);
    }
  });
});

describe('progression comparison, simulation and formatting', () => {
  it('builds illustrative progression comparison counts', () => {
    const rows = buildProgressionComparison();

    expect(rows.map((row) => row.title)).toEqual([
      'Apprentice',
      'Designer',
      'Senior Designer',
      'Lead Designer',
      'Elite Designer',
    ]);
    expect(rows.map((row) => row.minSc)).toEqual([
      100, 500, 1500, 3500, 7000,
    ]);
    expect(rows.map((row) => row.easyCount)).toEqual([7, 34, 100, 234, 467]);
    expect(rows.map((row) => row.insaneCount)).toEqual([2, 6, 18, 42, 83]);
  });

  it('simulates the documented default example and reset state', () => {
    const simulation = simulateStyleBoxRanking({
      easy: 3,
      medium: 2,
      hard: 4,
      insane: 0,
    });

    expect(simulation.summary.totalSc).toBe(255);
    expect(simulation.achieved.title).toBe('Apprentice');
    expect(simulation.next?.title).toBe('Designer');
    expect(simulation.scToNext).toBe(245);
    expect(simulation.qualificationProgress).toMatchObject({
      required: 3,
      met: true,
    });
    expect(simulation.progressPercent).toBe(51);

    const reset = simulateStyleBoxRanking({
      easy: 0,
      medium: 0,
      hard: 0,
      insane: 0,
    });
    expect(reset.summary.totalSc).toBe(0);
    expect(reset.achieved.title).toBe('Novice');
    expect(reset.next?.title).toBe('Apprentice');
    expect(reset.scToNext).toBe(100);
    expect(reset.qualificationProgress).toMatchObject({
      current: 0,
      required: 3,
      met: false,
      label: '0 of 3 approved StyleBoxes',
    });

    const top = simulateStyleBoxRanking({
      easy: 0,
      medium: 0,
      hard: 0,
      insane: 100,
    });
    expect(top.achieved.title).toBe('Elite Designer');
    expect(top.next).toBeNull();
    expect(top.progressPercent).toBe(100);
  });

  it('formats rank ranges and publishes static recognition copy', () => {
    expect(DESIGNER_RANKS.map((rank) => formatRankRange(rank))).toEqual([
      '0–99 SC',
      '100–499 SC',
      '500–1,499 SC',
      '1,500–3,499 SC',
      '3,500–6,999 SC',
      '7,000+ SC',
    ]);

    expect(RANK_PRESTIGE_TAGLINE).toBe(
      'Easy to enter. Difficult to master. Exceptional to reach the top.',
    );
    expect(RANKING_RULES_NOTICE).toContain('proposed rules');
    expect(RANKING_RULES_NOTICE).toContain('StyleBox completion times');

    const affecting = RANK_ACTIVITY_FACTORS.filter(
      (factor) => factor.affectsRank,
    );
    const notAffecting = RANK_ACTIVITY_FACTORS.filter(
      (factor) => !factor.affectsRank,
    );
    expect(affecting.map((factor) => factor.label)).toEqual([
      'StyleBox completion',
      'StyleBox evaluation score',
      'StyleBox difficulty',
    ]);
    expect(notAffecting.map((factor) => factor.label)).toEqual([
      'Professional experience',
      'Educational qualifications',
      'Portfolio uploads',
      'Portfolio views and loves',
      'Collection sales',
      'Brand collaborations',
      'Platform activity',
    ]);

    expect(RANK_RECOGNITION_SYSTEMS.map((system) => system.title)).toEqual([
      'Designer Rank',
      'Digital Design Passport',
      'Portfolio Insights',
      'Achievements',
      'Earnings',
    ]);
    expect(
      RANK_RECOGNITION_SYSTEMS.find((system) => system.id === 'earnings')
        ?.href,
    ).toBe('/earnings');
  });
});

describe('seed ranking snapshot', () => {
  it('derives the current designer ranking from evaluated StyleBoxes', () => {
    const ranking = evaluateDesignerRanking(STYLEBOX_COMPLETED_SUBMISSIONS);

    expect(ranking.summary.totalSc).toBe(117);
    expect(ranking.summary.approvedStyleBoxes).toBe(4);
    expect(ranking.summary.hardOrInsaneCompletions).toBe(2);
    expect(ranking.summary.insaneCompletions).toBe(0);
    expect(ranking.summary.failedAttempts).toBe(1);
    expect(ranking.summary.totalAttempts).toBe(5);

    expect(ranking.achieved.title).toBe('Apprentice');
    expect(ranking.next?.title).toBe('Designer');
    expect(ranking.scToNext).toBe(383);
    expect(ranking.qualificationProgress).toMatchObject({
      current: 2,
      required: 3,
      met: false,
      label: '2 of 3 Hard or Insane completions',
    });
    expect(ranking.progressPercent).toBe(23);
  });

  it('exposes the current ranking and compatibility level summary', () => {
    expect(CURRENT_DESIGNER_RANKING.summary.totalSc).toBe(117);
    expect(CURRENT_DESIGNER_LEVEL).toEqual({
      title: 'Apprentice',
      tier: 'Level 2',
      points: 117,
      nextLevel: 'Designer',
      nextLevelPoints: 500,
      progress: 23,
    });
  });

  it('orders the leaderboard by Style Credits with derived rank titles', () => {
    expect(
      RANKING_LEADERBOARD.map((entry) => entry.rank),
    ).toEqual([1, 2, 3, 4, 5]);
    for (let index = 1; index < RANKING_LEADERBOARD.length; index += 1) {
      expect(RANKING_LEADERBOARD[index]!.styleCredits).toBeLessThanOrEqual(
        RANKING_LEADERBOARD[index - 1]!.styleCredits,
      );
    }
    expect(
      RANKING_LEADERBOARD.map((entry) => entry.rankTitle),
    ).toEqual([
      'Elite Designer',
      'Lead Designer',
      'Senior Designer',
      'Designer',
      'Apprentice',
    ]);
    const current = RANKING_LEADERBOARD.find(
      (entry) => entry.isCurrentDesigner,
    );
    expect(current).toMatchObject({
      name: 'Amara Okafor',
      styleCredits: 117,
      rankTitle: 'Apprentice',
    });
  });
});
