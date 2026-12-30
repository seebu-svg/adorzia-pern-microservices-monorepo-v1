import { HelpCircle, Keyboard } from 'lucide-react';
import { Link, cn } from '@adorzia/ui';

import { NavigationDropdown } from './NavigationDropdown';
import { HELP_LINKS } from './data';
import { NAV_ICON_BUTTON } from './styles';

/** Quick help dropdown with support resources and shortcut reminder. */
export function HelpMenu() {
  return (
    <NavigationDropdown
      label="Quick help"
      align="right"
      panelClassName="w-[min(19rem,calc(100vw-2rem))]"
      trigger={({ open, toggle, triggerId, panelId }) => (
        <button
          id={triggerId}
          type="button"
          onClick={toggle}
          aria-label="Quick help"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={open ? panelId : undefined}
          className={cn(
            NAV_ICON_BUTTON,
            open && 'bg-background text-foreground',
          )}
        >
          <HelpCircle aria-hidden="true" className="size-[18px]" />
        </button>
      )}
    >
      {({ close }) => (
        <div>
          <div className="px-2.5 pb-2 pt-1.5">
            <h2 className="text-sm font-semibold text-foreground">
              Quick help
            </h2>
            <p className="text-[11px] text-muted-foreground">
              Answers, shortcuts and studio support
            </p>
          </div>

          <div className="flex flex-col gap-0.5">
            {HELP_LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.id}
                  to={link.href}
                  onClick={close}
                  className="flex items-center gap-3 rounded-button px-2.5 py-2 transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-button border border-border bg-card text-muted-foreground">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-medium text-foreground">
                      {link.label}
                    </span>
                    <span className="block truncate text-[11px] text-muted-foreground">
                      {link.description}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="mt-1.5 flex items-center gap-2.5 rounded-button border border-border bg-background/60 px-3 py-2.5">
            <Keyboard
              aria-hidden="true"
              className="size-4 shrink-0 text-accent"
            />
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              Press{' '}
              <kbd className="rounded-md border border-border bg-card px-1.5 py-0.5 text-[10px] font-medium text-foreground">
                Ctrl / ⌘ K
              </kbd>{' '}
              anywhere to search Studio.
            </p>
          </div>
        </div>
      )}
    </NavigationDropdown>
  );
}
