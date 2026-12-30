import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { App } from '../src/app/App';
import { filterCommands } from '../src/components/navigation/data';

function renderRoute(path: string): string {
  return renderToStaticMarkup(<App initialPath={path} />);
}

describe('Studio main navigation pages', () => {
  it('renders the dashboard workspace overview', () => {
    const html = renderRoute('/dashboard');

    expect(html).toContain('Dashboard');
    expect(html).toContain('Welcome back, Amara');
    expect(html).toContain('Adorzia Studio · Designer workspace');
    expect(html).toContain('Three StyleBoxes are in motion');
    expect(html).toContain('Open StyleBoxes');
    expect(html).toContain('View portfolio');
    expect(html).toContain('Recognition');
    expect(html).toContain('Designer Rank');
    expect(html).toContain('Where your creative work stands this season.');
    expect(html).toContain('Level 2 of 6');
    expect(html).toContain('Style Credits');
    expect(html).toContain('Open designer rankings');
    expect(html).toContain('Evaluated StyleBoxes only');
    expect(html).toContain('Active StyleBoxes');
    expect(html).toContain('Portfolio designs');
    expect(html).toContain('Earnings');
    expect(html).toContain('Featured StyleBox');
    expect(html).toContain('Atelier Noir · SS27');
    expect(html).toContain('Style credit growth');
    expect(html).toContain('Creative performance');
    expect(html).toContain('StyleBox evaluation scores');
    expect(html).toContain('Activity heatmap');
    expect(html).toContain('Portfolio highlights');
    expect(html).toContain('Understand how your creative work is performing.');
    expect(html).toContain('Total Designs');
    expect(html).toContain('Published Designs');
    expect(html).toContain('Portfolio Views');
    expect(html).toContain('Design Appreciation');
    expect(html).toContain('Top Performing Design');
    expect(html).toContain('View Portfolio Analytics');
    expect(html).toContain('Upcoming deadlines');
    expect(html).toContain('Recommended StyleBoxes');
    expect(html).toContain('Recent activity');
    expect(html).toContain('Professional opportunities');
    expect(html).toContain('View brief');
    expect(html).not.toContain('Quick actions');
    expect(html).not.toContain('API status');
    expect(html).toContain('aria-current="page"');
  });

  it('renders the Me creative workspace', () => {
    const html = renderRoute('/me');

    expect(html).toContain('href="/me"');
    expect(html).toContain('aria-current="page"');
    expect(html).toContain('Welcome to your workspace');
    expect(html).toContain('Private · designer only');
    expect(html).toContain('Amara Okafor');
    expect(html).not.toContain('Professional availability');
    expect(html).toContain('Daily tasks');
    expect(html).toContain('Filter tasks');
    expect(html).toContain('aria-label="New task title"');
    expect(html).toContain('Add task');
    expect(html).toContain('Open tasks');
    expect(html).toContain('Active projects');
    expect(html).toContain('Upcoming schedule');
    expect(html).toContain('Filter calendar events');
    expect(html).toContain('Project progress');
    expect(html).toContain('Open project Maison Lumière Resort Capsule');
    expect(html).toContain('Personal goals');
    expect(html).toContain('Reach 500 Style Credits');
    expect(html).toContain('117 of 500 SC');
    expect(html).toContain('Saved resources');
    expect(html).toContain('Draft designs');
    expect(html).toContain('Unpublished drafts');
    expect(html).toContain('Velvet Noir · Look 04');
    expect(html).toContain('Notes');
    expect(html).toContain('Quick notes');
    expect(html).toContain('Add note');
    expect(html).toContain('Atelier Noir review notes');
    expect(html).toContain(
      'aria-label="Delete note Atelier Noir review notes"',
    );
    expect(html).toContain('Activity heatmap');
    expect(html).toContain('Creative sessions');
    expect(html).toContain('Active days');
    expect(html).toContain('Peak day');
    expect(html).toContain('Recent activity');
  });

  it('renders Profile as a professional designer identity with tabs and preview actions', () => {
    const html = renderRoute('/profile');

    expect(html).toContain('Profile');
    expect(html).toContain('Professional identity');
    expect(html).toContain('Professional title');
    expect(html).toContain('Senior Fashion Designer');
    expect(html).toContain('Verified designer');
    expect(html).toContain('Creative specializations');
    expect(html).toContain('Professional statistics');
    expect(html).toContain('Years of experience');
    expect(html).toContain('Collections delivered');
    expect(html).toContain('Designer biography');
    expect(html).toContain('Featured creative work');
    expect(html).toContain('Velvet Noir');
    expect(html).toContain('Adorzia rank');
    expect(html).toContain('Apprentice');
    expect(html).toContain('Professional details');
    expect(html).toContain('Social links');
    expect(html).toContain('Verification status');
    expect(html).toContain('Availability');
    expect(html).toContain('Professional availability');
    expect(html).toContain('Preview public profile');
    expect(html).toContain('Edit profile');
    expect(html).toContain('Skills and expertise');
    expect(html).toContain('Professional experience');
    expect(html).toContain('Education &amp; training');
    expect(html).toContain('Overview');
    expect(html).toContain('Experience');
    expect(html).toContain('Skills');
    expect(html).toContain('Recognition');
    expect(html).toContain('Digital Design Passport');
    expect(html).toContain('role="tablist"');
    expect(html).toContain('aria-label="Profile sections"');
    expect(html).toContain('role="tab"');
    expect(html).toContain('aria-selected="true"');
    expect(html).toContain('aria-controls="profile-panel-overview"');
    expect(html).toContain('id="profile-panel-overview"');
    expect(html).toContain('id="about"');
    expect(html).toContain('id="experience"');
    expect(html).toContain('id="skills"');
    expect(html).toContain('id="recognition"');
    expect(html).toContain('id="passport"');
    expect(html).toContain('id="achievements"');
    expect(html).toContain('href="/profile/preview"');
    expect(html).toContain('href="/profile/edit"');
    expect(html).toContain('href="/portfolio/designs"');
    expect(html).not.toContain('href="#achievements"');
    expect(html).not.toContain('Change cover');
    expect(html).not.toContain('Design specializations');
    expect(html).not.toContain('Design credits');
    expect(html).not.toContain('Looking for your designs');
    expect(html).not.toContain('Atelier moodboard');
    expect(html).not.toContain('All designs');
    expect(html).not.toContain('Create design');
    expect(html).not.toContain('Portfolio collections');
    expect(html).not.toContain('Archived designs');
    expect(html).not.toContain('Public/private visibility');
    expect(html).not.toContain('Published collections');
  });

  it('renders the Digital Design Passport with contributions and recognition', () => {
    const html = renderRoute('/profile');

    expect(html).toContain('Digital Design Passport (DDP)');
    expect(html).toContain('Verified creative contributions');
    expect(html).toContain('Contribution ledger');
    expect(html).toContain('Brand collaborations');
    expect(html).toContain('Professional timeline');
    expect(html).toContain('Awards and achievements');
    expect(html).toContain('Creative recognition');
    expect(html).toContain('DDP-AO-2026-0148');
    expect(html).toContain('The Imperial Edit');
    expect(html).toContain('Maison Lumière');
    expect(html).not.toContain('Design credits');
    expect(html).not.toContain('First Design Credit');
    expect(html).not.toContain('Adorzia Design Credits');
  });

  it('opens public profile preview and consolidated editor routes', () => {
    const previewHtml = renderRoute('/profile/preview');
    expect(previewHtml).toContain('Public profile preview');
    expect(previewHtml).toContain('aria-modal="true"');
    expect(previewHtml).toContain('Portrait of Amara Okafor');

    const editHtml = renderRoute('/profile/edit');
    expect(editHtml).toContain('aria-label="Edit profile"');
    expect(editHtml).toContain('Professional title');
    expect(editHtml).toContain('Creative specializations');
    expect(editHtml).toContain('Add specialization');
    expect(editHtml).toContain('Save profile');
    expect(editHtml).toContain('Portfolio website');
  });

  it('renders legacy profile routes on the canonical Profile page', () => {
    expect(renderRoute('/profile-portfolio')).toContain('Designer biography');
    expect(renderRoute('/me/profile')).toContain('Designer biography');
    expect(renderRoute('/me/achievements')).toContain(
      'Awards and achievements',
    );
  });

  it('renders legacy credit routes on the Profile credit pages', () => {
    expect(renderRoute('/me/design-credits')).toContain('Design Credits');
    expect(renderRoute('/profile/credits')).toContain('Design Credits');
  });

  it('renders Team with workspace, members, projects and settings panels', () => {
    const html = renderRoute('/team');

    expect(html).toContain('Team');
    expect(html).toContain('Invite collaborator');
    expect(html).toContain('Lena Fischer');
    expect(html).toContain('Pending and invited');
    expect(html).toContain('My teams');
    expect(html).toContain('Create team');
    expect(html).toContain('Team workspace');
    expect(html).toContain('Team members');
    expect(html).toContain('Roles and permissions');
    expect(html).toContain('Shared projects');
    expect(html).toContain('Task assignments');
    expect(html).toContain('Shared design files');
    expect(html).toContain('Team invitations');
    expect(html).toContain('Team settings');
    expect(html).toContain('Maison Okafor Atelier');
    expect(html).toContain('Atelier Noir · SS27');
    expect(html).toContain('Sofia Rossi');
  });

  it('renders StyleBoxes with subpages, categories, difficulty tiers and features', () => {
    const html = renderRoute('/creative/styleboxes');

    expect(html).toContain('StyleBoxes');
    expect(html).toContain('Explore StyleBoxes');
    expect(html).toContain('Recommended StyleBoxes');
    expect(html).toContain('Commercial StyleBoxes');
    expect(html).toContain('My StyleBoxes');
    expect(html).toContain('Saved StyleBoxes');
    expect(html).toContain('Active submissions');
    expect(html).toContain('Completed submissions');
    expect(html).toContain('Results and feedback');
    expect(html).toContain('Fashion Design');
    expect(html).toContain('Textile Design');
    expect(html).toContain('Jewelry Design');
    expect(html).toContain('Difficulty levels');
    expect(html).toContain('10–20 SC');
    expect(html).toContain('20–30 SC');
    expect(html).toContain('30–50 SC');
    expect(html).toContain('50–100 SC');
    expect(html).toContain('Design brief');
    expect(html).toContain('Archetype');
    expect(html).toContain('Mutation');
    expect(html).toContain('Restrictions');
    expect(html).toContain('Manifestation');
    expect(html).toContain('Reference materials');
    expect(html).toContain('Deliverables');
    expect(html).toContain('Submission workspace');
    expect(html).toContain('Evaluation criteria');
    expect(html).toContain('Professional feedback');
    expect(html).toContain('Style Credit rewards');
    expect(html).toContain('Atelier Noir · SS27');
  });

  it('renders Publications with the approval pipeline', () => {
    const html = renderRoute('/publications');

    expect(html).toContain('Publications');
    expect(html).toContain('Atelier Noir · SS27 Lookbook');
    expect(html).toContain('Submit for approval');
    expect(html).toContain('Changes requested');
    expect(html).toContain('My publications');
    expect(html).toContain('Submit for publication');
    expect(html).toContain('Publication details');
    expect(html).toContain('Under review');
    expect(html).toContain('Revision requested');
    expect(html).toContain('Approved publications');
    expect(html).toContain('Rejected submissions');
    expect(html).toContain('Published designs');
    expect(html).toContain('Editorial features');
    expect(html).toContain('Publication history');
    expect(html).toContain('Reviewer feedback');
    expect(html).toContain('Creative attribution');
    expect(html).toContain(
      'Approved content can appear on Adorzia&#x27;s public website following administrative approval.',
    );
    expect(html).toContain('Neon Baroque Capsule');
    expect(html).toContain('Bridal Lookbook 26');
    expect(html).toContain('Lena Fischer');
  });

  it('renders Opportunities with commercial briefs', () => {
    const html = renderRoute('/opportunities');

    expect(html).toContain('Opportunities');
    expect(html).toContain('Resort capsules 2027');
    expect(html).toContain('Apply with portfolio');
  });

  it('renders Job Portal listings and the application tracker', () => {
    const html = renderRoute('/jobs');

    expect(html).toContain('Job Portal');
    expect(html).toContain('Senior Womenswear Designer');
    expect(html).toContain('Application tracker');
    expect(html).toContain('Portfolio call');
  });

  it('renders Earnings with summaries and payout history', () => {
    const html = renderRoute('/earnings');

    expect(html).toContain('Earnings');
    expect(html).toContain('Request payout');
    expect(html).toContain('Payout history');
    expect(html).toContain('PAY-2048');
  });

  it('renders Rankings with leaderboard and recognition progress', () => {
    const html = renderRoute('/rankings');

    expect(html).toContain('Rankings');
    expect(html).toContain('Top designers');
    expect(html).toContain('Apprentice');
    expect(html).toContain('Runway Ready');
  });

  it('renders Notifications with activity filters and read controls', () => {
    const html = renderRoute('/notifications');

    expect(html).toContain('Notifications');
    expect(html).toContain('Collection review scheduled');
    expect(html).toContain('Mark all as read');
  });

  it('renders Settings with account and workspace management sections', () => {
    const html = renderRoute('/settings');

    expect(html).toContain('Settings');
    expect(html).toContain('Designer profile');
    expect(html).toContain('Save changes');
  });

  it('keeps legacy routes pointed at their new Studio modules', () => {
    expect(renderRoute('/insights')).toContain('Top designers');
    expect(renderRoute('/profile')).toContain('Designer biography');
    expect(renderRoute('/portfolio')).toContain('All Designs');
  });

  it('exposes workspace pages in the command palette', () => {
    expect(filterCommands('publications').map((item) => item.id)).toContain(
      'page-publications',
    );
    expect(filterCommands('job portal').map((item) => item.id)).toContain(
      'page-job-portal',
    );
    expect(filterCommands('rankings').map((item) => item.id)).toContain(
      'page-rankings',
    );
  });
});
