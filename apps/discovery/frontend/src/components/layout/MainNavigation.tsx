import { cn } from '@adorzia/ui';

import { PRIMARY_NAV, isNavLinkActive } from './siteNavigation';

const NAV_LINK_CLASS = cn(
  'inline-flex h-11 items-center whitespace-nowrap',
  'border-b-2 border-transparent px-4 text-[11px] font-semibold uppercase tracking-[0.18em]',
  'transition-colors duration-200 motion-reduce:transition-none',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-inset',
);

function isCurrentPage(href: string, pathname: string): boolean {
  const target = href.replace(/\/+$/, '') || '/';
  const current = pathname.replace(/\/+$/, '') || '/';
  return target === current;
}

/**
 * Tier 3: desktop main navigation (44px).
 * Home · Designers · Brands · Collections · Collaborations · Spotlight · Editorial
 */
export function MainNavigation({ pathname }: { pathname: string }) {
  return (
    <nav
      aria-label="Primary navigation"
      className="mx-auto w-full max-w-[90rem] px-6 2xl:px-8"
    >
      <ul className="flex h-11 items-center justify-center gap-0.5 2xl:gap-1.5">
        {PRIMARY_NAV.map((item) => {
          const active = isNavLinkActive(item.href, pathname);
          const currentPage = isCurrentPage(item.href, pathname);

          return (
            <li key={item.href} className="flex h-11 items-center">
              <a
                href={item.href}
                aria-current={
                  active ? (currentPage ? 'page' : 'location') : undefined
                }
                className={cn(
                  NAV_LINK_CLASS,
                  active
                    ? 'border-brand-burgundy text-brand-burgundy'
                    : 'text-brand-charcoal hover:border-[#c6a76d]/70 hover:text-brand-burgundy',
                )}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
