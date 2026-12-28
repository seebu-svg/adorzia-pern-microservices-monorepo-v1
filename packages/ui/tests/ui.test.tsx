import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import {
  Badge,
  Button,
  Card,
  cn,
  DEFAULT_THEME,
  isThemePreference,
  readThemePreference,
  resolveTheme,
  THEME_STORAGE_KEY,
  ThemeProvider,
  writeThemePreference,
} from '../src/index.js';

describe('ui primitives', () => {
  it('merges conflicting tailwind classes', () => {
    expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4');
  });

  it('renders a button with variant classes', () => {
    const html = renderToStaticMarkup(
      <Button variant="secondary">Continue</Button>,
    );
    expect(html).toContain('<button');
    expect(html).toContain('type="button"');
    expect(html).toContain('Continue');
    expect(html).toContain('border-border');
  });

  it('renders cards and badges', () => {
    const html = renderToStaticMarkup(
      <Card>
        <Badge variant="success">ready</Badge>
      </Card>,
    );
    expect(html).toContain('rounded-card');
    expect(html).toContain('bg-success/15');
  });
});

describe('theme utilities', () => {
  it('defaults to light and resolves the system preference', () => {
    expect(DEFAULT_THEME).toBe('light');
    expect(resolveTheme('system', true)).toBe('dark');
    expect(resolveTheme('system', false)).toBe('light');
    expect(resolveTheme('light', true)).toBe('light');
    expect(resolveTheme('dark', false)).toBe('dark');
  });

  it('persists and validates the theme preference', () => {
    const entries = new Map<string, string>();
    const storage = {
      getItem: (key: string) => entries.get(key) ?? null,
      setItem: (key: string, value: string) => {
        entries.set(key, value);
      },
    };

    expect(readThemePreference(storage)).toBe('light');
    writeThemePreference('dark', storage);
    expect(entries.get(THEME_STORAGE_KEY)).toBe('dark');
    expect(readThemePreference(storage)).toBe('dark');

    entries.set(THEME_STORAGE_KEY, 'neon');
    expect(readThemePreference(storage)).toBe('light');
    expect(isThemePreference('system')).toBe(true);
    expect(isThemePreference('neon')).toBe(false);
  });

  it('renders themed children during SSR', () => {
    const html = renderToStaticMarkup(
      <ThemeProvider>
        <span>themed</span>
      </ThemeProvider>,
    );
    expect(html).toContain('themed');
  });
});
