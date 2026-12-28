import { Link, cn } from '@adorzia/ui';

export type MeSectionId =
  | 'overview'
  | 'profile'
  | 'portfolio'
  | 'credits'
  | 'achievements';

interface MeSectionLink {
  id: MeSectionId;
  label: string;
  href: string;
}

/** Shared section navigation for every page inside the Me workspace. */
export const ME_SECTIONS: readonly MeSectionLink[] = [
  { id: 'overview', label: 'Overview', href: '/me' },
  { id: 'profile', label: 'Profile', href: '/me/profile' },
  { id: 'portfolio', label: 'Portfolio', href: '/me/portfolio' },
  { id: 'credits', label: 'Design Credits', href: '/me/design-credits' },
  { id: 'achievements', label: 'Achievements', href: '/me/achievements' },
];

export interface MeSectionNavProps {
  active: MeSectionId;
  className?: string;
}

/** Tab-like nav linking the professional identity sections under Me. */
export function MeSectionNav({ active, className }: MeSectionNavProps) {
  return (
    <nav
      aria-label="Me sections"
      className={cn(
        'flex overflow-x-auto rounded-card border border-border bg-card px-2 shadow-card sm:px-4',
        className,
      )}
    >
      {ME_SECTIONS.map((section) => {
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
