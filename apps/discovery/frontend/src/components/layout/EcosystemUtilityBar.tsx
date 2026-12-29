import { cn } from '@adorzia/ui';

import { ECOSYSTEM_LINKS } from './siteNavigation';

const UTILITY_LINK_CLASS = cn(
  'inline-flex items-center whitespace-nowrap rounded-sm',
  'text-[10px] font-medium uppercase tracking-[0.16em] text-white/65',
  'transition-colors duration-200 motion-reduce:transition-none',
  'hover:text-[#e2c992]',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold',
);

/**
 * Tier 1: ecosystem utility bar (28px).
 * Charcoal brand strip with a champagne gold tagline and platform links.
 */
export function EcosystemUtilityBar() {
  return (
    <div className="hidden border-b border-[#c6a76d]/25 bg-brand-charcoal xl:block">
      <div className="mx-auto flex h-7 w-full max-w-[90rem] items-center justify-between gap-6 px-6 2xl:px-8">
        <p className="flex items-center gap-2.5 whitespace-nowrap text-[9.5px] font-semibold uppercase tracking-[0.26em] text-[#e2c992]">
          <span aria-hidden="true" className="h-px w-5 bg-[#c6a76d]/70" />
          Where Visionaries Rise.
        </p>

        <nav aria-label="Adorzia ecosystem">
          <ul className="flex items-center gap-5">
            {ECOSYSTEM_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noreferrer' : undefined}
                  className={UTILITY_LINK_CLASS}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
