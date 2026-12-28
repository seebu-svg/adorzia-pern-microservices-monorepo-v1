import type { AuthMenuLink } from './siteNavigation';

export interface AccountMenuLinksProps {
  links: readonly AuthMenuLink[];
  onNavigate?: () => void;
  itemRole?: 'menuitem';
}

/** Shared link list for Sign In / Join dropdown panels and the mobile drawer. */
export function AccountMenuLinks({
  links,
  onNavigate,
  itemRole,
}: AccountMenuLinksProps) {
  return (
    <div className="flex flex-col gap-0.5">
      {links.map((link) => {
        const Icon = link.icon;
        return (
          <a
            key={link.href}
            href={link.href}
            role={itemRole}
            onClick={onNavigate}
            className="group flex items-start gap-3 rounded-button px-3 py-2.5 transition-colors duration-150 hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-button border border-border bg-background text-muted-foreground transition-colors duration-150 group-hover:border-accent/60 group-hover:text-primary">
              <Icon aria-hidden="true" strokeWidth={1.75} className="size-4" />
            </span>
            <span className="flex min-w-0 flex-col gap-0.5">
              <span className="text-[13px] font-medium leading-tight text-foreground">
                {link.label}
              </span>
              <span className="text-xs leading-relaxed text-muted-foreground">
                {link.description}
              </span>
            </span>
          </a>
        );
      })}
    </div>
  );
}
