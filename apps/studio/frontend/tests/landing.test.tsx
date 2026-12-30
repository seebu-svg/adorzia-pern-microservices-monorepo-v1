import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { App } from '../src/app/App';
import { DOMAIN } from '../src/app/domain';
import { parseFrontendEnv } from '../src/utils/env';
import { formatDateTime, formatUptime } from '../src/utils/format';

describe(`${DOMAIN.service} frontend scaffold`, () => {
  it('renders the landing page for the domain', () => {
    const html = renderToStaticMarkup(<App />);
    expect(html).toContain(DOMAIN.name);
    expect(html).toContain(DOMAIN.tagline);
    expect(html).toContain('Welcome back, Amara');
    expect(html).toContain('Designer Rank');
    expect(html).not.toContain('API status');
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
