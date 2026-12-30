import { beforeEach, describe, expect, it } from 'vitest';

import { PUBLICATIONS_LIBRARY } from '../src/data/publications';
import {
  STUDIO_OPPORTUNITY_LISTINGS,
  STUDIO_TEAM_MEMBERS,
} from '../src/data/studioModules';
import { INITIAL_LIBRARY_ASSETS } from '../src/features/design-library/data/library';
import { resetDesignLibraryStore } from '../src/features/design-library/store/useDesignLibraryStore';
import { STUDIO_HELP_CONTENT } from '../src/features/help-support/data/help';
import { INITIAL_PORTFOLIO_PROJECTS } from '../src/features/portfolio/data/mockPortfolio';
import { createInitialPortfolioProjects } from '../src/features/portfolio/store/usePortfolioStore';
import { STUDIO_PROJECT_RECORDS } from '../src/features/projects/data/projects';
import { resetProjectsStore } from '../src/features/projects/store/useProjectsStore';
import {
  designLibraryQueryKey,
  fetchLibraryAssets,
} from '../src/services/repositories/designLibraryRepository';
import {
  fetchHelpContent,
  helpQueryKey,
} from '../src/services/repositories/helpRepository';
import {
  fetchOpportunities,
  opportunitiesQueryKey,
} from '../src/services/repositories/opportunitiesRepository';
import {
  fetchPortfolioProjects,
  portfolioQueryKey,
} from '../src/services/repositories/portfolioRepository';
import {
  fetchProjects,
  projectsQueryKey,
} from '../src/services/repositories/projectsRepository';
import {
  fetchPublications,
  publicationsQueryKey,
} from '../src/services/repositories/publicationsRepository';
import {
  fetchTeamMembers,
  teamQueryKey,
} from '../src/services/repositories/teamRepository';
import {
  STUDIO_ENDPOINTS,
  mockStudioRequest,
} from '../src/services/studioEndpoints';

describe('Studio repository layer', () => {
  beforeEach(() => {
    resetProjectsStore();
    resetDesignLibraryStore();
  });

  it('maps each module to a future Studio API endpoint', () => {
    expect(Object.keys(STUDIO_ENDPOINTS)).toEqual(
      expect.arrayContaining([
        'portfolio',
        'projects',
        'libraryAssets',
        'publications',
        'opportunities',
        'jobs',
        'teamMembers',
        'help',
        'notifications',
      ]),
    );
    for (const endpoint of Object.values(STUDIO_ENDPOINTS)) {
      expect(endpoint.startsWith('/studio/')).toBe(true);
    }
  });

  it('resolves module datasets through the mock transport', async () => {
    await expect(
      mockStudioRequest(STUDIO_ENDPOINTS.notifications, () => 'ok'),
    ).resolves.toBe('ok');

    await expect(fetchProjects()).resolves.toHaveLength(
      STUDIO_PROJECT_RECORDS.length,
    );
    await expect(fetchLibraryAssets()).resolves.toHaveLength(
      INITIAL_LIBRARY_ASSETS.length,
    );
    await expect(fetchPortfolioProjects()).resolves.toHaveLength(
      INITIAL_PORTFOLIO_PROJECTS.length,
    );
    await expect(fetchPublications()).resolves.toHaveLength(
      PUBLICATIONS_LIBRARY.length,
    );
    await expect(fetchOpportunities()).resolves.toHaveLength(
      STUDIO_OPPORTUNITY_LISTINGS.length,
    );
    await expect(fetchTeamMembers()).resolves.toHaveLength(
      STUDIO_TEAM_MEMBERS.length,
    );
  });

  it('serves help content from the help repository', async () => {
    const content = await fetchHelpContent();
    expect(content.guides).toHaveLength(STUDIO_HELP_CONTENT.guides.length);
    expect(content.shortcuts).toHaveLength(
      STUDIO_HELP_CONTENT.shortcuts.length,
    );
    expect(content.faq).toHaveLength(STUDIO_HELP_CONTENT.faq.length);
    expect(content.topics).toHaveLength(STUDIO_HELP_CONTENT.topics.length);
  });

  it('returns fresh data snapshots so callers cannot mutate repository output', async () => {
    const first = await fetchPortfolioProjects();
    const second = await fetchPortfolioProjects();
    expect(first).toEqual(createInitialPortfolioProjects());
    expect(first).not.toBe(second);
  });

  it('exposes stable query keys per module', () => {
    expect(projectsQueryKey).toEqual(['studio', 'projects']);
    expect(designLibraryQueryKey).toEqual(['studio', 'design-library']);
    expect(portfolioQueryKey).toEqual(['studio', 'portfolio']);
    expect(publicationsQueryKey).toEqual(['studio', 'publications']);
    expect(opportunitiesQueryKey).toEqual(['studio', 'opportunities']);
    expect(teamQueryKey).toEqual(['studio', 'team-members']);
    expect(helpQueryKey).toEqual(['studio', 'help']);
  });
});
