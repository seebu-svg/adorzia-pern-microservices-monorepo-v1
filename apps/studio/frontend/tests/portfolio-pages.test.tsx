import { renderToStaticMarkup } from 'react-dom/server';
import { beforeEach, describe, expect, it } from 'vitest';

import { App } from '../src/app/App';
import { INITIAL_PORTFOLIO_PROJECTS } from '../src/features/portfolio/data/mockPortfolio';
import { usePortfolioStore } from '../src/features/portfolio/store/usePortfolioStore';

function renderRoute(initialPath: string): string {
  return renderToStaticMarkup(<App initialPath={initialPath} />);
}

describe('Studio portfolio pages', () => {
  beforeEach(() => {
    usePortfolioStore.getState().resetPortfolio();
  });

  it('renders Portfolio Management with stats, featured work, filters and projects', () => {
    const html = renderRoute('/me/portfolio');

    expect(html).toContain('Portfolio');
    expect(html).toContain('aria-label="Me sections"');
    expect(html).toContain('href="#/me/portfolio"');
    expect(html).toContain('aria-current="page"');

    expect(html).toContain('Total projects');
    expect(html).toContain('Featured work');
    expect(html).toContain('All projects');

    expect(html).toContain('id="portfolio-search"');
    expect(html).toContain('Search titles, clients, materials or tags');
    expect(html).toContain('Visibility');
    expect(html).toContain('Sort by');
    expect(html).toContain('Featured only');
    expect(html).toContain('aria-label="Filter projects by category"');

    expect(html).toContain('href="#/me/portfolio/new"');
    expect(html).toContain('New project');

    const firstProject = INITIAL_PORTFOLIO_PROJECTS[0]!;
    expect(html).toContain(firstProject.title);
    expect(html).toContain(`href="#/me/portfolio/${firstProject.id}"`);
    expect(html).toContain(`href="#/me/portfolio/${firstProject.id}/edit"`);
  });

  it('renders the Portfolio Editor for new projects', () => {
    const html = renderRoute('/me/portfolio/new');

    expect(html).toContain('New portfolio project');
    expect(html).toContain('id="portfolio-editor-form"');
    expect(html).toContain('Project basics');
    expect(html).toContain('Media &amp; gallery');
    expect(html).toContain('Creative process');
    expect(html).toContain('Publishing &amp; visibility');

    expect(html).toContain('id="portfolio-title"');
    expect(html).toContain('id="portfolio-tagline"');
    expect(html).toContain('id="portfolio-category"');
    expect(html).toContain('id="portfolio-media-upload"');
    expect(html).toContain('id="portfolio-process-statement"');
    expect(html).toContain('Add process stage');
    expect(html).toContain('Feature on profile');
    expect(html).toContain('name="portfolio-visibility"');

    expect(html).toContain('Live preview');
    expect(html).toContain('Completeness');
    expect(html).toContain('Make the project portfolio-ready');
    expect(html).toContain('Publish project');
    expect(html).toContain('Save draft');
    expect(html).toContain('Back to portfolio');
  });

  it('also opens the editor from the /create alias', () => {
    const html = renderRoute('/me/portfolio/create');
    expect(html).toContain('New portfolio project');
    expect(html).toContain('id="portfolio-editor-form"');
  });

  it('renders the Portfolio Editor prefilled for an existing project', () => {
    const project = INITIAL_PORTFOLIO_PROJECTS[0]!;
    const html = renderRoute(`/me/portfolio/${project.id}/edit`);

    expect(html).toContain('Edit project');
    expect(html).toContain(project.title);
    expect(html).toContain(`value="${project.title}"`);
    expect(html).toContain('Save changes');
    expect(html).toContain('id="portfolio-editor-form"');
    expect(html).toContain('href="#/me/portfolio"');
  });

  it('renders the read-only Portfolio Detail page with process and gallery', () => {
    const project = INITIAL_PORTFOLIO_PROJECTS[0]!;
    const html = renderRoute(`/me/portfolio/${project.id}`);

    expect(html).toContain(project.title);
    expect(html).toContain(project.tagline);
    expect(html).toContain('How the project came together');
    expect(html).toContain('Media &amp; references');
    expect(html).toContain(`href="#/me/portfolio/${project.id}/edit"`);
    expect(html).toContain('Edit project');
    expect(html).toContain('Back to portfolio');

    const firstStage = project.process[0];
    if (firstStage) {
      expect(html).toContain(firstStage.title);
    }
  });

  it('renders not-found states for unknown detail and editor routes', () => {
    const detailHtml = renderRoute('/me/portfolio/does-not-exist');
    expect(detailHtml).toContain('Project not found');
    expect(detailHtml).toContain('does-not-exist');
    expect(detailHtml).toContain('Back to portfolio');

    const editorHtml = renderRoute('/me/portfolio/does-not-exist/edit');
    expect(editorHtml).toContain('Project not found');
    expect(editorHtml).toContain('Back to portfolio');
    expect(editorHtml).not.toContain('id="portfolio-editor-form"');
  });
});
