import { describe, expect, it } from 'vitest';

import {
  PROFILE_SKILL_CATEGORIES,
  PROFILE_SKILLS,
} from '../src/data/designerProfile';
import { ME_GOALS, ME_TASKS } from '../src/data/meWorkspace';
import {
  DDP_PROFESSIONAL_TIMELINE,
  PORTFOLIO_COLLECTIONS,
} from '../src/data/portfolioPassport';
import { PUBLICATIONS_LIBRARY } from '../src/data/publications';
import {
  DASHBOARD_SPARKLINES,
  EARNINGS_MONTHLY_12,
  EARNINGS_RANGES,
  EARNINGS_STATUS_SEGMENTS,
  EARNINGS_WATERFALL,
  ME_ACTIVITY_RANGES,
  ME_GOAL_COMPLETION,
  ME_PRODUCTIVITY_SPARK,
  ME_TASK_SEGMENTS,
  PORTFOLIO_RANGES,
  PROFILE_CONTRIBUTION_TREEMAP,
  PROFILE_SKILL_RADAR,
  PROFILE_TIMELINE_DEFAULT_YEAR,
  PROFILE_TIMELINE_YEARS,
  PUBLICATION_TREND_RANGES,
  RANKINGS_MONTH_LABELS,
  RANKINGS_STACKED_SERIES,
  RANKING_MILESTONES,
  STYLEBOX_AVERAGE_SCORE,
  STYLEBOX_PERFORMANCE_FILTERS,
  TEAM_GANTT_LANES,
  TEAM_GANTT_TODAY,
  TEAM_GANTT_WINDOWS,
  TEAM_WORKLOAD_ROWS,
  TEAM_WORKLOAD_STATUSES,
  ANALYTICS_ILLUSTRATIONS,
  buildJobApplicationFunnel,
  buildJobStatusSegments,
  buildOpportunityFunnel,
  buildOpportunityStatusSegments,
  buildPublicationFunnel,
  getEarningsSeries,
  getMeActivityColumns,
  getPortfolioSeries,
  getProfileTimelineSeries,
  getPublicationTrend,
  getStyleBoxEvaluation,
  getStyleBoxPerformance,
  getStyleBoxWeightBreakdown,
} from '../src/data/studioAnalytics';
import {
  STUDIO_EARNINGS_MONTHLY,
  STUDIO_JOB_APPLICATIONS,
  STUDIO_OPPORTUNITY_LISTINGS,
  STUDIO_PAYOUT_HISTORY,
} from '../src/data/studioModules';
import {
  STUDIO_CREATIVE_PERFORMANCE,
  STUDIO_DASHBOARD_METRICS,
  STUDIO_DESIGNER_RANK,
  STUDIO_PORTFOLIO_INSIGHTS,
  STUDIO_RECOMMENDED_STYLEBOXES,
  STUDIO_STYLE_CREDIT_GROWTH,
} from '../src/data/dashboard';
import { CURRENT_DESIGNER_RANKING } from '../src/data/rankings';
import {
  STYLEBOX_COMPLETED_SUBMISSIONS,
  STYLEBOX_DIFFICULTY_ORDER,
  STYLEBOX_PASSING_SCORES,
  STUDIO_STYLEBOXES_LIBRARY,
} from '../src/data/styleBoxes';
import { DESIGNER_RANKS } from '../src/features/rankings/model/ranking';
import {
  TEAM_SHARED_PROJECTS,
  TEAM_TASK_ASSIGNMENTS,
} from '../src/data/teamWorkspace';

const parseEuro = (amount: string) =>
  Number(amount.replace(/[^0-9.]/g, '')) || 0;

describe('dashboard analytics', () => {
  it('provides sparkline series for every metric card', () => {
    for (const key of ['stylecredits', 'styleboxes', 'portfolio', 'earnings']) {
      const series = DASHBOARD_SPARKLINES[key];
      expect(series).toBeDefined();
      expect(series!.length).toBeGreaterThanOrEqual(4);
    }
  });

  it('derives Style Credits, growth and performance only from evaluated StyleBoxes', () => {
    const ranking = CURRENT_DESIGNER_RANKING;
    const approvedCredits = ranking.approvedResults.reduce(
      (sum, result) => sum + result.creditsAwarded,
      0,
    );
    expect(ranking.summary.totalSc).toBe(approvedCredits);
    expect(ranking.summary.totalSc).toBe(117);
    expect(
      ranking.failedResults.every((result) => result.creditsAwarded === 0),
    ).toBe(true);
    expect(
      ranking.approvedResults.every(
        (result) => result.score >= STYLEBOX_PASSING_SCORES[result.difficulty],
      ),
    ).toBe(true);

    const growth = STUDIO_STYLE_CREDIT_GROWTH;
    expect(growth.values).toEqual([0, 0, 0, 15, 89, 117]);
    expect(growth.weeklyEarned.reduce((sum, value) => sum + value, 0)).toBe(
      117,
    );
    expect(growth.total).toBe(ranking.summary.totalSc);

    const performance = STUDIO_CREATIVE_PERFORMANCE;
    expect(performance.entries).toHaveLength(ranking.approvedResults.length);
    expect(performance.scores).toHaveLength(ranking.approvedResults.length);
    expect(performance.averageScore).toBe(84);
    expect(performance.passingRate).toBe(80);
    expect(performance.approvedCount).toBe(ranking.summary.approvedStyleBoxes);
    expect(performance.totalAttempts).toBe(ranking.summary.totalAttempts);
    expect(performance.failedAttempts).toBe(ranking.summary.failedAttempts);
    for (const entry of performance.entries) {
      expect(entry.passingScore).toBe(
        STYLEBOX_PASSING_SCORES[entry.difficulty],
      );
      expect(entry.score).toBeGreaterThanOrEqual(entry.passingScore);
    }

    const styleCreditsMetric = STUDIO_DASHBOARD_METRICS.find(
      (metric) => metric.id === 'stylecredits',
    );
    expect(styleCreditsMetric?.value).toBe('117 SC');
    expect(STUDIO_DESIGNER_RANK.styleCredits).toBe(ranking.summary.totalSc);
    expect(STUDIO_DESIGNER_RANK.rankTitle).toBe(ranking.achieved.title);
  });

  it('maps recommended StyleBoxes with difficulty passing scores', () => {
    const recommended = STUDIO_RECOMMENDED_STYLEBOXES;
    expect(recommended.length).toBeGreaterThan(0);
    expect(recommended.length).toBeLessThanOrEqual(4);
    const expectedIds = STUDIO_STYLEBOXES_LIBRARY.filter(
      (box) => box.isRecommended && !box.isMine,
    )
      .slice(0, 4)
      .map((box) => box.id);
    expect(recommended.map((box) => box.id)).toEqual(expectedIds);
    for (const box of recommended) {
      expect(box.passingScore).toBe(STYLEBOX_PASSING_SCORES[box.difficulty]);
    }
  });

  it('slices portfolio engagement deterministically by range', () => {
    expect(PORTFOLIO_RANGES.map((range) => range.days)).toEqual([7, 30, 90]);
    expect(getPortfolioSeries('7d').labels).toHaveLength(7);
    expect(getPortfolioSeries('30d').labels).toHaveLength(30);
    expect(getPortfolioSeries('90d').labels).toHaveLength(90);

    const fallback = getPortfolioSeries('unknown');
    expect(fallback).toEqual(getPortfolioSeries('30d'));
    expect(getPortfolioSeries('30d')).toEqual(getPortfolioSeries('30d'));

    const series = getPortfolioSeries('90d');
    expect(series.views.every((value) => value > 0)).toBe(true);
    expect(series.saves.every((value) => value > 0)).toBe(true);
  });

  it('keeps portfolio insight totals consistent with categories and top design', () => {
    const insights = STUDIO_PORTFOLIO_INSIGHTS;
    expect(insights.disciplines.map((discipline) => discipline.label)).toEqual([
      'Fashion',
      'Textile',
      'Jewelry',
    ]);
    expect(
      insights.disciplines.reduce(
        (sum, discipline) => sum + discipline.count,
        0,
      ),
    ).toBe(insights.totalDesigns);
    expect(
      insights.categories.reduce((sum, category) => sum + category.count, 0),
    ).toBe(insights.totalDesigns);
    expect(insights.publishedDesigns).toBeLessThanOrEqual(
      insights.totalDesigns,
    );
    expect(insights.publishedDesigns).toBeGreaterThan(0);
    expect(insights.views).toBeGreaterThan(0);
    expect(insights.loves).toBeGreaterThan(0);
    expect(insights.engagementRate).toBeGreaterThan(0);
    expect(insights.topDesign).not.toBeNull();
    if (!insights.topDesign) throw new Error('expected a top design');
    expect(insights.topDesign.views).toBeLessThanOrEqual(insights.views);
    expect(insights.topDesign.loves).toBeGreaterThan(0);
    expect(insights.topDesign.saves).toBeGreaterThan(0);
    expect(insights.mockEngagement).toBe(true);
  });
});

describe('earnings analytics', () => {
  it('builds 6m and 12m monthly series from the studio data', () => {
    expect(EARNINGS_RANGES.map((range) => range.months)).toEqual([6, 12]);
    expect(EARNINGS_MONTHLY_12).toHaveLength(12);
    const twelve = getEarningsSeries('12m');
    expect(twelve.labels).toHaveLength(12);
    expect(twelve.values).toHaveLength(12);

    const six = getEarningsSeries('6m');
    expect(six.labels).toEqual(
      STUDIO_EARNINGS_MONTHLY.map((entry) => entry.label),
    );
    expect(six.values).toEqual(
      STUDIO_EARNINGS_MONTHLY.map((entry) => entry.value),
    );
    expect(twelve.values.slice(-6)).toEqual(six.values);
    expect(getEarningsSeries('unknown')).toEqual(six);
  });

  it('balances the waterfall and payout status totals', () => {
    expect(EARNINGS_WATERFALL[0]!.kind).toBe('start');
    expect(EARNINGS_WATERFALL.at(-1)!.kind).toBe('total');

    let running = 0;
    for (const step of EARNINGS_WATERFALL) {
      if (step.kind === 'start') running = step.value;
      if (step.kind === 'increase') running += step.value;
      if (step.kind === 'decrease') running -= step.value;
    }
    expect(running).toBe(EARNINGS_WATERFALL.at(-1)!.value);
    expect(running).toBe(4250);

    const payoutTotal = STUDIO_PAYOUT_HISTORY.reduce(
      (sum, record) => sum + parseEuro(record.amount),
      0,
    );
    const statusTotal = EARNINGS_STATUS_SEGMENTS.reduce(
      (sum, segment) => sum + segment.value,
      0,
    );
    expect(statusTotal).toBe(payoutTotal);
    expect(EARNINGS_STATUS_SEGMENTS.every((segment) => segment.value > 0)).toBe(
      true,
    );
  });
});

describe('Me workspace analytics', () => {
  it('builds deterministic daily heatmap columns for each range', () => {
    expect(ME_ACTIVITY_RANGES.map((range) => range.weeks)).toEqual([12, 26]);
    const twelve = getMeActivityColumns('12w');
    const twentySix = getMeActivityColumns('26w');
    expect(twelve).toHaveLength(12);
    expect(twentySix).toHaveLength(26);
    expect(twentySix.slice(-12)).toEqual(twelve);
    expect(getMeActivityColumns('unknown')).toEqual(twelve);

    for (const column of twentySix) {
      expect(column.cells).toHaveLength(7);
      for (const cell of column.cells) {
        expect(cell.value).toBeGreaterThanOrEqual(0);
        expect(cell.value).toBeLessThanOrEqual(12);
        expect(cell.label.length).toBeGreaterThan(0);
        expect(cell.detail).toBeTruthy();
      }
    }
  });

  it('summarises tasks, goals and productivity', () => {
    const totalSegments = ME_TASK_SEGMENTS.reduce(
      (sum, segment) => sum + segment.value,
      0,
    );
    expect(totalSegments).toBe(ME_TASKS.length);

    expect(ME_GOAL_COMPLETION).toBeGreaterThan(0);
    expect(ME_GOAL_COMPLETION).toBeLessThanOrEqual(100);
    const expectedCompletion = Math.round(
      (ME_GOALS.reduce(
        (sum, goal) =>
          sum +
          Math.min(1, Math.max(0, goal.current / Math.max(1, goal.target))),
        0,
      ) /
        ME_GOALS.length) *
        100,
    );
    expect(ME_GOAL_COMPLETION).toBe(expectedCompletion);
    expect(ME_PRODUCTIVITY_SPARK.length).toBeGreaterThanOrEqual(6);
  });
});

describe('profile analytics', () => {
  it('derives skill radar axes and values from profile skills', () => {
    const categoryCount = PROFILE_SKILL_CATEGORIES.filter(
      (category) => category.id !== 'all',
    ).length;
    expect(PROFILE_SKILL_RADAR.axes).toHaveLength(categoryCount);
    expect(PROFILE_SKILL_RADAR.series).toHaveLength(2);
    for (const series of PROFILE_SKILL_RADAR.series) {
      expect(series.values).toHaveLength(categoryCount);
      expect(series.values.every((value) => value >= 0 && value <= 100)).toBe(
        true,
      );
    }
    expect(PROFILE_SKILLS.length).toBeGreaterThan(0);
  });

  it('maps portfolio collections into treemap items', () => {
    expect(PROFILE_CONTRIBUTION_TREEMAP).toHaveLength(
      PORTFOLIO_COLLECTIONS.length,
    );
    PROFILE_CONTRIBUTION_TREEMAP.forEach((item, index) => {
      expect(item.value).toBe(PORTFOLIO_COLLECTIONS[index]!.projectIds.length);
      expect(item.value).toBeGreaterThan(0);
      expect(item.label).toBe(PORTFOLIO_COLLECTIONS[index]!.name);
    });
  });

  it('builds cumulative yearly timelines', () => {
    expect(PROFILE_TIMELINE_YEARS.length).toBeGreaterThan(0);
    expect(PROFILE_TIMELINE_YEARS.map((year) => year.id)).toEqual(
      [...PROFILE_TIMELINE_YEARS.map((year) => year.id)].sort((a, b) =>
        b.localeCompare(a),
      ),
    );
    expect(PROFILE_TIMELINE_DEFAULT_YEAR).toBe(PROFILE_TIMELINE_YEARS[0]!.id);

    const timeline = getProfileTimelineSeries(PROFILE_TIMELINE_DEFAULT_YEAR);
    expect(timeline.labels).toHaveLength(12);
    expect(timeline.values).toHaveLength(12);
    for (let index = 1; index < timeline.values.length; index += 1) {
      expect(timeline.values[index]!).toBeGreaterThanOrEqual(
        timeline.values[index - 1]!,
      );
    }
    expect(timeline.values.at(-1)).toBe(timeline.total);
    expect(timeline.total).toBe(
      DDP_PROFESSIONAL_TIMELINE.filter(
        (entry) => entry.year === PROFILE_TIMELINE_DEFAULT_YEAR,
      ).length,
    );

    const empty = getProfileTimelineSeries('1900');
    expect(empty.total).toBe(0);
    expect(empty.values.every((value) => value === 0)).toBe(true);
  });
});

describe('team analytics', () => {
  it('builds gantt lanes with valid phase bars and windows', () => {
    expect(TEAM_GANTT_LANES).toHaveLength(TEAM_SHARED_PROJECTS.length);
    for (const lane of TEAM_GANTT_LANES) {
      expect(lane.bars).toHaveLength(5);
      for (const bar of lane.bars) {
        expect(bar.start).toBeLessThan(bar.end);
        expect(bar.progress).toBeGreaterThanOrEqual(0);
        expect(bar.progress).toBeLessThanOrEqual(100);
      }
    }
    expect(TEAM_GANTT_TODAY).toBeGreaterThanOrEqual(0);
    expect(TEAM_GANTT_WINDOWS).toHaveLength(3);
    for (const window of TEAM_GANTT_WINDOWS) {
      expect(window.ticks.length).toBeGreaterThan(0);
      for (const tick of window.ticks) {
        expect(tick.value).toBeGreaterThanOrEqual(window.start);
        expect(tick.value).toBeLessThanOrEqual(window.end);
      }
    }
  });

  it('aggregates workload per assignee across task statuses', () => {
    expect(TEAM_WORKLOAD_STATUSES).toHaveLength(4);
    expect(TEAM_WORKLOAD_ROWS.length).toBeGreaterThan(0);
    const total = TEAM_WORKLOAD_ROWS.reduce(
      (sum, row) =>
        sum + row.values.reduce((rowSum, value) => rowSum + value, 0),
      0,
    );
    expect(total).toBe(TEAM_TASK_ASSIGNMENTS.length);
    for (const row of TEAM_WORKLOAD_ROWS) {
      expect(row.values).toHaveLength(TEAM_WORKLOAD_STATUSES.length);
      expect(row.values.every((value) => value >= 0)).toBe(true);
    }
  });
});

describe('stylebox analytics', () => {
  const firstBox = STUDIO_STYLEBOXES_LIBRARY[0]!;

  it('maps stylebox evaluation criteria to radar and weight charts', () => {
    const evaluation = getStyleBoxEvaluation(firstBox.id);
    expect(evaluation.title).toBe(firstBox.title);
    expect(evaluation.axes).toHaveLength(firstBox.evaluationCriteria.length);
    expect(evaluation.axes.map((axis) => axis.label)).toEqual(
      firstBox.evaluationCriteria.map((criterion) => criterion.label),
    );
    for (const series of evaluation.series) {
      expect(series.values).toHaveLength(evaluation.axes.length);
      expect(series.values.every((value) => value >= 0 && value <= 100)).toBe(
        true,
      );
    }
    const fallback = getStyleBoxEvaluation('missing-box');
    expect(fallback.title).toBe(firstBox.title);

    const weights = getStyleBoxWeightBreakdown(firstBox.id);
    expect(weights).toHaveLength(firstBox.evaluationCriteria.length);
    expect(weights.reduce((sum, item) => sum + item.value, 0)).toBe(100);
    expect(weights.every((item) => item.value > 0)).toBe(true);
  });

  it('filters comparative performance by category', () => {
    expect(STYLEBOX_PERFORMANCE_FILTERS[0]!.id).toBe('all');
    expect(STYLEBOX_PERFORMANCE_FILTERS.length).toBeGreaterThan(1);

    const all = getStyleBoxPerformance('all');
    expect(all.labels).toHaveLength(STYLEBOX_COMPLETED_SUBMISSIONS.length);
    expect(all.values).toEqual(
      STYLEBOX_COMPLETED_SUBMISSIONS.map((result) => result.score),
    );
    expect(all.placements).toEqual(
      STYLEBOX_COMPLETED_SUBMISSIONS.map((result) => result.placement),
    );

    const category = STYLEBOX_PERFORMANCE_FILTERS[1]!.id;
    const filtered = getStyleBoxPerformance(category);
    expect(filtered.labels.length).toBeGreaterThan(0);
    expect(filtered.labels.length).toBeLessThanOrEqual(all.labels.length);
    expect(filtered.labels.every((label) => all.labels.includes(label))).toBe(
      true,
    );

    const scores = STYLEBOX_COMPLETED_SUBMISSIONS.map((result) => result.score);
    const average =
      scores.reduce((sum, score) => sum + score, 0) / scores.length;
    expect(STYLEBOX_AVERAGE_SCORE).toBe(Math.round(average));
    expect(STYLEBOX_AVERAGE_SCORE).toBeGreaterThanOrEqual(Math.min(...scores));
    expect(STYLEBOX_AVERAGE_SCORE).toBeLessThanOrEqual(Math.max(...scores));
  });
});

describe('publication analytics', () => {
  it('returns deterministic 6W and 6M submission trends', () => {
    expect(PUBLICATION_TREND_RANGES.map((range) => range.id)).toEqual([
      '6w',
      '6m',
    ]);
    for (const range of PUBLICATION_TREND_RANGES) {
      const trend = getPublicationTrend(range.id);
      expect(trend.labels).toHaveLength(6);
      expect(trend.submitted).toHaveLength(6);
      expect(trend.approved).toHaveLength(6);
      trend.submitted.forEach((submitted, index) => {
        expect(trend.approved[index]!).toBeLessThanOrEqual(submitted);
        expect(trend.approved[index]!).toBeGreaterThanOrEqual(0);
      });
      expect(getPublicationTrend(range.id)).toEqual(trend);
    }
    expect(getPublicationTrend('anything')).toEqual(getPublicationTrend('6m'));
  });

  it('builds a monotonic approval funnel from publication records', () => {
    const funnel = buildPublicationFunnel(PUBLICATIONS_LIBRARY);
    expect(funnel).toHaveLength(5);
    expect(funnel[0]!.value).toBe(PUBLICATIONS_LIBRARY.length);
    for (let index = 1; index < funnel.length; index += 1) {
      expect(funnel[index]!.value).toBeLessThanOrEqual(
        funnel[index - 1]!.value,
      );
    }
    for (const stage of funnel) {
      expect(stage.label.length).toBeGreaterThan(0);
    }

    const empty = buildPublicationFunnel([]);
    expect(empty.every((stage) => stage.value === 0)).toBe(true);
  });
});

describe('opportunity and job analytics', () => {
  it('builds monotonic opportunity funnels and status distributions', () => {
    const funnel = buildOpportunityFunnel(STUDIO_OPPORTUNITY_LISTINGS);
    expect(funnel).toHaveLength(4);
    expect(funnel[0]!.value).toBe(STUDIO_OPPORTUNITY_LISTINGS.length);
    for (let index = 1; index < funnel.length; index += 1) {
      expect(funnel[index]!.value).toBeLessThanOrEqual(
        funnel[index - 1]!.value,
      );
    }

    const segments = buildOpportunityStatusSegments(
      STUDIO_OPPORTUNITY_LISTINGS,
    );
    expect(segments.reduce((sum, segment) => sum + segment.value, 0)).toBe(
      STUDIO_OPPORTUNITY_LISTINGS.length,
    );
    expect(segments.every((segment) => segment.value > 0)).toBe(true);

    expect(buildOpportunityStatusSegments([])).toEqual([]);
    expect(buildOpportunityFunnel([]).every((stage) => stage.value === 0)).toBe(
      true,
    );
  });

  it('builds monotonic job application funnels and status distributions', () => {
    const funnel = buildJobApplicationFunnel(STUDIO_JOB_APPLICATIONS);
    expect(funnel).toHaveLength(4);
    expect(funnel[0]!.value).toBe(STUDIO_JOB_APPLICATIONS.length);
    for (let index = 1; index < funnel.length; index += 1) {
      expect(funnel[index]!.value).toBeLessThanOrEqual(
        funnel[index - 1]!.value,
      );
    }

    const segments = buildJobStatusSegments(STUDIO_JOB_APPLICATIONS);
    expect(segments.reduce((sum, segment) => sum + segment.value, 0)).toBe(
      STUDIO_JOB_APPLICATIONS.length,
    );
    expect(segments.every((segment) => segment.value > 0)).toBe(true);
    expect(buildJobStatusSegments([])).toEqual([]);
    expect(
      buildJobApplicationFunnel([]).every((stage) => stage.value === 0),
    ).toBe(true);
  });
});

describe('rankings analytics', () => {
  it('stacks Style Credits per difficulty across the six-month window', () => {
    expect(RANKINGS_MONTH_LABELS).toHaveLength(6);
    expect(RANKINGS_STACKED_SERIES).toHaveLength(
      STYLEBOX_DIFFICULTY_ORDER.length,
    );
    RANKINGS_STACKED_SERIES.forEach((series, index) => {
      const difficulty = STYLEBOX_DIFFICULTY_ORDER[index]!;
      expect(series.id).toBe(difficulty.toLowerCase());
      expect(series.name).toBe(difficulty);
      expect(series.values).toHaveLength(RANKINGS_MONTH_LABELS.length);
      expect(series.values.every((value) => value >= 0)).toBe(true);
    });
  });

  it('maps the six designer ranks to milestone timelines and shares illustrations', () => {
    expect(DESIGNER_RANKS).toHaveLength(6);
    expect(RANKING_MILESTONES).toHaveLength(DESIGNER_RANKS.length);
    RANKING_MILESTONES.forEach((milestone, index) => {
      expect(milestone.label).toBe(DESIGNER_RANKS[index]!.title);
      expect(milestone.value).toBe(DESIGNER_RANKS[index]!.minSc);
      expect(milestone.description.length).toBeGreaterThan(0);
    });
    for (const illustration of Object.values(ANALYTICS_ILLUSTRATIONS)) {
      expect(illustration.length).toBeGreaterThan(0);
    }
  });
});
