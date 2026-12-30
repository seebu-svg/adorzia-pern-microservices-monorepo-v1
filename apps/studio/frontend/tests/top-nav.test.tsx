import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { App } from '../src/app/App';
import { CommandPalette } from '../src/components/navigation/CommandPalette';
import {
  DESIGNER,
  UNREAD_MESSAGE_COUNT,
  UNREAD_NOTIFICATION_COUNT,
  filterCommands,
} from '../src/components/navigation/data';

describe('Studio top navigation', () => {
  it('renders a fixed 76px header with brand identity, search and actions', () => {
    const html = renderToStaticMarkup(<App />);

    expect(html).toContain('<header');
    expect(html).toContain('h-[76px]');
    expect(html).toContain('fixed');
    expect(html).toContain('aria-label="Toggle sidebar"');
    expect(html).toContain('aria-label="Collapse sidebar"');
    expect(html).toContain('translate-x-64');
    expect(html).toContain('role="tooltip"');
    expect(html).toContain('ADORZIA');
    expect(html).toContain('Studio');
    expect(html).toContain('Search Studio (Ctrl/Cmd + K)');
    expect(html).toContain('Search designs, collections, brands…');
    expect(html).toContain(`Messages (${UNREAD_MESSAGE_COUNT} unread)`);
    expect(html).toContain(
      `Notifications (${UNREAD_NOTIFICATION_COUNT} unread)`,
    );
    expect(html).toContain('aria-label="Quick help"');
    expect(html).toContain(`Account menu for ${DESIGNER.name}`);
    expect(html).toContain('Available');
  });

  it('renders the command palette with grouped mock results when open', () => {
    const html = renderToStaticMarkup(
      <CommandPalette open onClose={() => {}} />,
    );

    expect(html).toContain('role="dialog"');
    expect(html).toContain('aria-label="Command palette"');
    expect(html).toContain('role="combobox"');
    expect(html).toContain('Quick actions');
    expect(html).toContain('Recent designs');
    expect(html).toContain('New design draft');
    expect(html).toContain('Velvet Noir · Look 04');
    expect(html).toContain('aria-selected="true"');
  });

  it('filters palette commands by label, description and group', () => {
    expect(filterCommands('')).toHaveLength(filterCommands('   ').length);
    expect(filterCommands('velvet').map((item) => item.id)).toContain(
      'design-velvet-noir',
    );
    expect(filterCommands('maison lumière').map((item) => item.id)).toContain(
      'brand-maison-lumiere',
    );
    expect(
      filterCommands('collection').some((item) => item.group === 'Collections'),
    ).toBe(true);
    expect(filterCommands('no-such-command')).toEqual([]);
  });
});
