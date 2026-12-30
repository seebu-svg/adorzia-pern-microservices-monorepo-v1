import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { App } from '../src/app/App';

const renderPath = (path: string) =>
  renderToStaticMarkup(<App initialPath={path} />);

describe('Chart integrations across Studio pages', () => {
  it('renders dashboard sparklines, Style Credit growth area, score bars and activity heatmap', () => {
    const html = renderPath('/dashboard');

    expect(html).toContain(
      'Cumulative Style Credits from evaluated StyleBoxes over the last six weeks',
    );
    expect(html).toContain('Evaluated StyleBox scores against a 100% scale');
    expect(html).toContain(
      'Creative sessions per day over the selected period',
    );
    expect(html).toContain('Dashboard activity heatmap date range');
    expect(html).toContain('12W');
    expect(html).toContain('26W');
    expect(html).toContain('Style credit growth');
    expect(html).toContain('StyleBox evaluation scores');
    expect(html).toMatch(/aria-label="[^"]+ trend:/);
    expect(html).toContain('role="img"');
  });

  it('renders Me workspace activity heatmap with summary stats', () => {
    const html = renderPath('/me');

    expect(html).toContain(
      'Creative sessions per day over the selected period',
    );
    expect(html).toContain('Activity heatmap date range');
    expect(html).toContain('12W');
    expect(html).toContain('26W');
    expect(html).toContain('Creative sessions');
    expect(html).toContain('Active days');
    expect(html).toContain('Peak day');
    expect(html).not.toContain('Weekly creative sessions trend');
    expect(html).not.toMatch(/aria-label="[^"]+ trend:/);
  });

  it('renders profile radar and cumulative timeline', () => {
    const html = renderPath('/profile');

    expect(html).toContain('Skill proficiency radar by category');
    expect(html).toContain('Timeline year');
    expect(html).toContain('Cumulative professional milestones in');
  });

  it('renders Portfolio Insights KPIs, trend chart and distribution breakdowns', () => {
    const html = renderPath('/portfolio/insights');

    expect(html).toContain('Total Designs');
    expect(html).toContain('Published Designs');
    expect(html).toContain('Portfolio Views');
    expect(html).toContain('Design Appreciation');
    expect(html).toContain('Portfolio views trend over the selected period');
    expect(html).toContain('Portfolio insights date range');
    expect(html).toContain('Performance Trend');
    expect(html).toContain('Visibility split');
    expect(html).toContain('Top Performing Designs');
    expect(html).toContain('Discipline distribution');
    expect(html).toContain('Style category breakdown');
    expect(html).toContain('Fashion');
    expect(html).toContain('Textile');
    expect(html).toContain('Jewelry');
    expect(html).toContain('role="note"');
    expect(html).toContain('simulated');
  });

  it('renders team gantt schedule and workload distribution', () => {
    const html = renderPath('/team');

    expect(html).toContain('Shared project phase schedule');
    expect(html).toContain('Task workload distribution per team member');
    expect(html).toContain('Today');
    expect(html).toContain('4W');
  });

  it('renders StyleBox evaluation radar, weights and comparative performance', () => {
    const html = renderPath('/creative/styleboxes');

    expect(html).toContain('evaluation criteria profile');
    expect(html).toContain('Evaluation criteria weight breakdown');
    expect(html).toContain('StyleBox final jury scores by submission');
    expect(html).toContain('Filter StyleBox performance by category');
  });

  it('renders publication approval funnel and submission trend', () => {
    const html = renderPath('/publications');

    expect(html).toContain('Publication approval funnel by stage');
    expect(html).toContain(
      'Publication submissions and approvals over the selected period',
    );
    expect(html).toContain('Submission trend range');
    expect(html).toContain('Drafts started');
    expect(html).toContain('Published');
  });

  it('renders opportunity funnel and status distribution', () => {
    const html = renderPath('/opportunities');

    expect(html).toContain('Opportunity application funnel by stage');
    expect(html).toContain('Opportunity briefs grouped by application status');
    expect(html).toContain('Opportunities reviewed');
  });

  it('renders job application funnel and status distribution', () => {
    const html = renderPath('/jobs');

    expect(html).toContain('Job application funnel by hiring stage');
    expect(html).toContain('Job applications grouped by hiring stage');
    expect(html).toContain('Applications submitted');
  });

  it('renders earnings area chart, waterfall and payout donut', () => {
    const html = renderPath('/earnings');

    expect(html).toContain(
      'Monthly earnings over the selected period in euros',
    );
    expect(html).toContain(
      'Earnings balance waterfall for the current period in euros',
    );
    expect(html).toContain('Payout amounts grouped by status in euros');
    expect(html).toContain('Opening balance');
    expect(html).toContain('Available to withdraw');
    expect(html).toContain('Payout pipeline');
  });

  it('renders rankings radial gauge, difficulty stacked bars and milestone timeline', () => {
    const html = renderPath('/rankings');

    expect(html).toContain('Designer rank milestones by Style Credits');
    expect(html).toContain(
      'Style Credits earned through evaluated StyleBoxes by difficulty over the last six months',
    );
    expect(html).toContain('You are here');
    expect(html).toContain('Apprentice');
    expect(html).toMatch(/Progress to [^"]+:/);
  });
});
