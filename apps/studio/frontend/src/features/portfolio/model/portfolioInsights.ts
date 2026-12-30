import type { DashboardTone } from '@adorzia/ui';

import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_DISCIPLINES,
  PORTFOLIO_VISIBILITY_OPTIONS,
  getPortfolioCategory,
  getPortfolioDiscipline,
  getPortfolioStats,
  type PortfolioCategoryId,
  type PortfolioDiscipline,
  type PortfolioProject,
  type PortfolioVisibility,
} from './portfolio';

/** Discipline distribution slice derived from the portfolio catalogue. */
export interface PortfolioDisciplineSlice {
  id: PortfolioDiscipline;
  label: string;
  count: number;
  percent: number;
  tone: DashboardTone;
}

/** Style category distribution slice derived from the portfolio catalogue. */
export interface PortfolioCategorySlice {
  id: PortfolioCategoryId;
  label: string;
  count: number;
  percent: number;
  tone: DashboardTone;
}

/** Visibility split slice derived from the portfolio catalogue. */
export interface PortfolioVisibilitySlice {
  id: PortfolioVisibility;
  label: string;
  count: number;
  percent: number;
  tone: DashboardTone;
}

export interface PortfolioTopDesign {
  id: string;
  title: string;
  category: string;
  discipline: PortfolioDiscipline;
  disciplineLabel: string;
  views: number;
  loves: number;
  saves: number;
  engagement: number;
}

export interface PortfolioInsights {
  totalDesigns: number;
  publishedDesigns: number;
  draftDesigns: number;
  privateDesigns: number;
  featuredDesigns: number;
  views: number;
  viewsDelta: string;
  saves: number;
  loves: number;
  engagementRate: number;
  topDesign: PortfolioTopDesign | null;
  topDesigns: readonly PortfolioTopDesign[];
  disciplines: readonly PortfolioDisciplineSlice[];
  categories: readonly PortfolioCategorySlice[];
  visibility: readonly PortfolioVisibilitySlice[];
  /** Public engagement metrics are simulated until tracking is wired up. */
  mockEngagement: true;
}

function hashString(value: string): number {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0;
  }
  return hash;
}

/**
 * Deterministic mock "loves" per project so the dashboard, portfolio manager
 * and insights page agree until engagement tracking is supported.
 */
export function getProjectLoves(project: {
  id: string;
  views: number;
  saves: number;
}): number {
  if (project.views <= 0) return 0;
  const ratio = 0.24 + (hashString(project.id) % 14) / 100;
  return Math.max(1, Math.round(project.views * ratio));
}

function toTopDesign(project: PortfolioProject): PortfolioTopDesign {
  const discipline = getPortfolioDiscipline(project.discipline);
  const category = getPortfolioCategory(project.categoryId);
  const loves = getProjectLoves(project);
  return {
    id: project.id,
    title: project.title,
    category: `${discipline.label} · ${category.label}`,
    discipline: project.discipline,
    disciplineLabel: discipline.label,
    views: project.views,
    loves,
    saves: project.saves,
    engagement:
      project.views > 0
        ? Math.round((loves / project.views) * 1000) / 10
        : 0,
  };
}

function percentOf(count: number, total: number): number {
  return total > 0 ? Math.round((count / total) * 100) : 0;
}

/**
 * Single deterministic snapshot shared by the dashboard insight card,
 * dashboard metrics and the Portfolio Insights page.
 */
export function buildPortfolioInsights(
  projects: readonly PortfolioProject[],
): PortfolioInsights {
  const stats = getPortfolioStats(projects);
  const topDesigns = projects
    .map(toTopDesign)
    .sort(
      (a, b) =>
        b.views - a.views ||
        b.saves - a.saves ||
        b.loves - a.loves ||
        a.title.localeCompare(b.title),
    );
  const loves = topDesigns.reduce((sum, design) => sum + design.loves, 0);
  const engagementRate =
    stats.views > 0 ? Math.round((loves / stats.views) * 1000) / 10 : 0;

  const disciplineCounts = new Map<PortfolioDiscipline, number>(
    PORTFOLIO_DISCIPLINES.map((discipline) => [discipline.id, 0]),
  );
  const categoryCounts = new Map<PortfolioCategoryId, number>(
    PORTFOLIO_CATEGORIES.map((category) => [category.id, 0]),
  );
  const visibilityCounts = new Map<PortfolioVisibility, number>(
    PORTFOLIO_VISIBILITY_OPTIONS.map((option) => [option.id, 0]),
  );
  for (const project of projects) {
    disciplineCounts.set(
      project.discipline,
      (disciplineCounts.get(project.discipline) ?? 0) + 1,
    );
    categoryCounts.set(
      project.categoryId,
      (categoryCounts.get(project.categoryId) ?? 0) + 1,
    );
    visibilityCounts.set(
      project.visibility,
      (visibilityCounts.get(project.visibility) ?? 0) + 1,
    );
  }

  const disciplines: PortfolioDisciplineSlice[] = PORTFOLIO_DISCIPLINES.map(
    (discipline) => {
      const count = disciplineCounts.get(discipline.id) ?? 0;
      return {
        id: discipline.id,
        label: discipline.label,
        count,
        percent: percentOf(count, stats.total),
        tone: discipline.tone,
      };
    },
  );

  const categories: PortfolioCategorySlice[] = PORTFOLIO_CATEGORIES.map(
    (category) => {
      const count = categoryCounts.get(category.id) ?? 0;
      return {
        id: category.id,
        label: category.label,
        count,
        percent: percentOf(count, stats.total),
        tone: category.tone,
      };
    },
  );

  const visibility: PortfolioVisibilitySlice[] = PORTFOLIO_VISIBILITY_OPTIONS.map(
    (option) => {
      const count = visibilityCounts.get(option.id) ?? 0;
      return {
        id: option.id,
        label: option.label,
        count,
        percent: percentOf(count, stats.total),
        tone: option.tone,
      };
    },
  );

  const viewsDelta =
    stats.total > 0
      ? `+${Math.max(4, Math.round((stats.published / stats.total) * 24))}%`
      : '0%';

  return {
    totalDesigns: stats.total,
    publishedDesigns: stats.published,
    draftDesigns: stats.drafts,
    privateDesigns: stats.privateCount,
    featuredDesigns: stats.featured,
    views: stats.views,
    viewsDelta,
    saves: stats.saves,
    loves,
    engagementRate,
    topDesign: topDesigns[0] ?? null,
    topDesigns,
    disciplines,
    categories,
    visibility,
    mockEngagement: true,
  };
}
