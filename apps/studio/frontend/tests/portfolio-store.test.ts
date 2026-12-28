import { beforeEach, describe, expect, it } from 'vitest';

import { INITIAL_PORTFOLIO_PROJECTS } from '../src/features/portfolio/data/mockPortfolio';
import {
  createInitialPortfolioProjects,
  usePortfolioStore,
} from '../src/features/portfolio/store/usePortfolioStore';

const SEEDED_COUNT = INITIAL_PORTFOLIO_PROJECTS.length;

describe('persist portfolio store', () => {
  beforeEach(() => {
    usePortfolioStore.getState().resetPortfolio();
  });

  it('seeds the workspace with the mock portfolio', () => {
    const { projects } = usePortfolioStore.getState();
    expect(projects).toHaveLength(SEEDED_COUNT);
    expect(projects.map((project) => project.id)).toContain(
      'portfolio-velvet-noir',
    );
  });

  it('returns fresh clones for the initial projects', () => {
    const first = createInitialPortfolioProjects();
    const second = createInitialPortfolioProjects();
    const seeded = INITIAL_PORTFOLIO_PROJECTS[0]!;

    expect(first[0]).not.toBe(second[0]);
    expect(first[0]!.media[0]).not.toBe(second[0]!.media[0]);
    expect(first[0]!.featured).toBe(seeded.featured);

    first[0]!.featured = !seeded.featured;
    expect(second[0]!.featured).toBe(seeded.featured);
    expect(INITIAL_PORTFOLIO_PROJECTS[0]!.featured).toBe(seeded.featured);
  });

  it('inserts new projects at the top and replaces existing ones in place', () => {
    const existing = usePortfolioStore.getState().projects[0]!;
    const created = {
      ...existing,
      id: 'portfolio-new-project',
      title: 'New Project',
      featured: false,
      views: 0,
      saves: 0,
    };

    usePortfolioStore.getState().saveProject(created);
    let projects = usePortfolioStore.getState().projects;
    expect(projects).toHaveLength(SEEDED_COUNT + 1);
    expect(projects[0]?.id).toBe('portfolio-new-project');

    usePortfolioStore.getState().saveProject({
      ...created,
      title: 'Updated Project',
    });
    projects = usePortfolioStore.getState().projects;
    expect(projects).toHaveLength(SEEDED_COUNT + 1);
    expect(projects[0]?.title).toBe('Updated Project');
  });

  it('deletes a project by id', () => {
    usePortfolioStore.getState().deleteProject('portfolio-velvet-noir');
    const { projects } = usePortfolioStore.getState();
    expect(projects).toHaveLength(SEEDED_COUNT - 1);
    expect(
      projects.some((project) => project.id === 'portfolio-velvet-noir'),
    ).toBe(false);
  });

  it('toggles featured work', () => {
    const target = usePortfolioStore
      .getState()
      .projects.find((project) => project.id === 'portfolio-velvet-noir')!;
    expect(target.featured).toBe(true);

    usePortfolioStore.getState().toggleFeatured(target.id);
    const toggled = usePortfolioStore
      .getState()
      .projects.find((project) => project.id === target.id)!;
    expect(toggled.featured).toBe(false);

    usePortfolioStore.getState().toggleFeatured(target.id);
    expect(
      usePortfolioStore
        .getState()
        .projects.find((project) => project.id === target.id)!.featured,
    ).toBe(true);
  });

  it('updates project visibility without touching other projects', () => {
    const other = usePortfolioStore.getState().projects[1]!;
    usePortfolioStore
      .getState()
      .setVisibility('portfolio-velvet-noir', 'private');

    const { projects } = usePortfolioStore.getState();
    expect(
      projects.find((project) => project.id === 'portfolio-velvet-noir')
        ?.visibility,
    ).toBe('private');
    expect(
      projects.find((project) => project.id === other.id)?.visibility,
    ).toBe(other.visibility);
  });

  it('restores the seeded portfolio on reset', () => {
    usePortfolioStore.getState().deleteProject('portfolio-velvet-noir');
    usePortfolioStore.getState().resetPortfolio();

    const { projects } = usePortfolioStore.getState();
    expect(projects).toHaveLength(SEEDED_COUNT);
    expect(
      projects.some((project) => project.id === 'portfolio-velvet-noir'),
    ).toBe(true);
  });
});
