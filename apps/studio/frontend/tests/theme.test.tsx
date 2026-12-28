import { ThemeProvider } from '@adorzia/ui';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { ThemeToggle } from '../src/components/ThemeToggle';

describe('studio theme controls', () => {
  it('offers light, dark and system options with light active by default', () => {
    const html = renderToStaticMarkup(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>,
    );

    expect(html).toContain('aria-label="Theme"');
    expect(html).toContain('aria-label="Light theme"');
    expect(html).toContain('aria-label="Dark theme"');
    expect(html).toContain('aria-label="System theme"');
    expect(html).toContain('aria-label="Light theme" aria-pressed="true"');
  });
});
