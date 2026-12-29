import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { App } from '../src/app/App';
import { DOMAIN } from '../src/app/domain';
import { parseFrontendEnv } from '../src/utils/env';
import { formatDateTime, formatUptime } from '../src/utils/format';

describe(`${DOMAIN.service} frontend scaffold`, () => {
  it('renders the Adorzia homepage with every editorial section', () => {
    const html = renderToStaticMarkup(<App />);
    expect(html).toContain('ADORZIA');
    for (const heading of [
      'Behind Every Creation, There Is a Creator.',
      'Meet the Visionaries.',
      'Fashion, With a Creative Signature.',
      'Where Creative Visions Meet.',
      'Tomorrow&#x27;s Visionaries. Today.',
      'Beyond the Brand Name.',
      'Every Design Deserves a Signature.',
      'Every Creative Journey Has a Story.',
      'Talent Meets Opportunity.',
      'Exceptional Talent Deserves the Spotlight.',
      'Create. Compete. Rise.',
      'Fashion in Motion.',
      'Perspectives That Shape Fashion.',
      'Built Around Creativity.',
      'Be Part of a New Fashion Narrative.',
      'The Future of Fashion, Delivered.',
    ]) {
      expect(html).toContain(heading);
    }
  });

  it('validates public environment configuration with defaults', () => {
    const env = parseFrontendEnv({});
    expect(env.VITE_API_URL).toMatch(/^http:\/\/localhost:\d+\/api\/v1$/);
    expect(env.VITE_KEYCLOAK_REALM).toBe('adorzia');
    expect(env.VITE_KEYCLOAK_CLIENT_ID).toBe(`${DOMAIN.service}-frontend`);
  });

  it('rejects malformed environment values', () => {
    expect(() => parseFrontendEnv({ VITE_API_URL: 'not-a-url' })).toThrow(
      /Invalid frontend environment configuration/,
    );
  });

  it('formats uptime and timestamps for the status card', () => {
    expect(formatUptime(90)).toBe('1m 30s');
    expect(formatUptime(3660)).toBe('1h 1m');
    expect(formatDateTime('not-a-date')).toBe('Not available');
  });
});
