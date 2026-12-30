import { Link, cn } from '@adorzia/ui';

export type PortfolioSectionId = 'designs' | 'collections' | 'insights';

interface PortfolioSectionLink {
  id: PortfolioSectionId;
  label: string;
  href: string;
}

/** Shared section navigation for every page inside Portfolio. */
export const PORTFOLIO_SECTIONS: readonly PortfolioSectionLink[] = [
  { id: 'designs', label: 'All Designs', href: '/portfolio/designs' },
  { id: 'collections', label: 'Collections', href: '/portfolio/collections' },
  { id: 'insights', label: 'Portfolio Insights', href: '/portfolio/insights' },
];

export interface PortfolioSectionNavProps {
  active: PortfolioSectionId;
  className?: string;
}

/** Tab-like nav linking the creative showcase sections under Portfolio. */
export function PortfolioSectionNav({
  active,
  className,
}: PortfolioSectionNavProps) {
  return (
    <nav
      aria-label="Portfolio sections"
      className={cn(
        'flex overflow-x-auto rounded-card border border-border bg-card px-2 shadow-card sm:px-4',
        className,
      )}
    >
      {PORTFOLIO_SECTIONS.map((section) => {
        const isActive = section.id === active;
        return (
          <Link
            key={section.id}
            to={section.href}
            aria-current={isActive ? 'page' : undefined}
            className={cn(
              'relative whitespace-nowrap px-3 py-3 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-4',
              isActive
                ? 'text-foreground after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:rounded-full after:bg-accent sm:after:inset-x-4'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {section.label}
          </Link>
        );
      })}
    </nav>
  );
}
