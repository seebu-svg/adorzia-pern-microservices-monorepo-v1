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

  it('renders All Designs with stats, featured work, filters and projects', () => {
    const html = renderRoute('/portfolio/designs');

    expect(html).toContain('Portfolio');
    expect(html).toContain('All Designs');
    expect(html).toContain('aria-label="Portfolio sections"');
    expect(html).toContain('aria-current="page"');
    expect(html).toContain('href="/portfolio/designs"');
    expect(html).toContain('href="/portfolio/collections"');
    expect(html).toContain('href="/portfolio/insights"');

    expect(html).toContain('Total projects');
    expect(html).toContain('Featured work');
    expect(html).toContain('All projects');

    expect(html).toContain('id="portfolio-search"');
    expect(html).toContain('Search titles, clients, materials or tags');
    expect(html).toContain('Visibility');
    expect(html).toContain('Sort by');
    expect(html).toContain('Featured only');
    expect(html).toContain('aria-label="Filter projects by category"');
    expect(html).toContain('aria-label="Filter projects by discipline"');
    expect(html).toContain('Fashion');
    expect(html).toContain('Textile');
    expect(html).toContain('Jewelry');
    expect(html).toContain('Visibility controls');

    expect(html).toContain('href="/portfolio/designs/new"');
    expect(html).toContain('New project');
    expect(html).toContain('Portfolio insights');

    const firstProject = INITIAL_PORTFOLIO_PROJECTS[0]!;
    expect(html).toContain(firstProject.title);
    expect(html).toContain(`href="/portfolio/designs/${firstProject.id}"`);
    expect(html).toContain(`href="/portfolio/designs/${firstProject.id}/edit"`);
  });

  it('renders the Collections page with collections, moodboard and published collections', () => {
    const html = renderRoute('/portfolio/collections');

    expect(html).toContain('Collections');
    expect(html).toContain('aria-label="Portfolio sections"');
    expect(html).toContain('href="/portfolio/collections"');
    expect(html).toContain('Portfolio collections');
    expect(html).toContain('Collection visibility');
    expect(html).toContain('Moodboards &amp; concepts');
    expect(html).toContain('Published collections');
    expect(html).toContain('Grow your collections');
  });

  it('renders the Portfolio Editor for new projects', () => {
    const html = renderRoute('/portfolio/designs/new');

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
    const html = renderRoute('/portfolio/designs/create');
    expect(html).toContain('New portfolio project');
    expect(html).toContain('id="portfolio-editor-form"');
  });

  it('renders the Portfolio Editor prefilled for an existing project', () => {
    const project = INITIAL_PORTFOLIO_PROJECTS[0]!;
    const html = renderRoute(`/portfolio/designs/${project.id}/edit`);

    expect(html).toContain('Edit project');
    expect(html).toContain(project.title);
    expect(html).toContain(`value="${project.title}"`);
    expect(html).toContain('Save changes');
    expect(html).toContain('id="portfolio-editor-form"');
    expect(html).toContain('href="/portfolio/designs"');
    expect(html).toContain('aria-label="Portfolio sections"');
  });

  it('renders the read-only Portfolio Detail page with process and gallery', () => {
    const project = INITIAL_PORTFOLIO_PROJECTS[0]!;
    const html = renderRoute(`/portfolio/designs/${project.id}`);

    expect(html).toContain(project.title);
    expect(html).toContain(project.tagline);
    expect(html).toContain('How the project came together');
    expect(html).toContain('Media &amp; references');
    expect(html).toContain(`href="/portfolio/designs/${project.id}/edit"`);
    expect(html).toContain('Edit project');
    expect(html).toContain('Back to portfolio');
    expect(html).toContain('aria-label="Portfolio sections"');

    const firstStage = project.process[0];
    if (firstStage) {
      expect(html).toContain(firstStage.title);
    }
  });

  it('renders not-found states for unknown detail and editor routes', () => {
    const detailHtml = renderRoute('/portfolio/designs/does-not-exist');
    expect(detailHtml).toContain('Project not found');
    expect(detailHtml).toContain('does-not-exist');
    expect(detailHtml).toContain('Back to portfolio');

    const editorHtml = renderRoute('/portfolio/designs/does-not-exist/edit');
    expect(editorHtml).toContain('Project not found');
    expect(editorHtml).toContain('Back to portfolio');
    expect(editorHtml).not.toContain('id="portfolio-editor-form"');
  });

  it('redirects legacy Me portfolio routes to canonical Portfolio paths', () => {
    const project = INITIAL_PORTFOLIO_PROJECTS[0]!;
    expect(renderRoute('/me/portfolio')).toContain('All Designs');
    expect(renderRoute('/me/portfolio/new')).toContain('New portfolio project');
    expect(renderRoute('/me/portfolio/create')).toContain(
      'New portfolio project',
    );
    expect(renderRoute(`/me/portfolio/${project.id}`)).toContain(project.title);
    expect(renderRoute(`/me/portfolio/${project.id}/edit`)).toContain(
      'Edit project',
    );
  });
});
