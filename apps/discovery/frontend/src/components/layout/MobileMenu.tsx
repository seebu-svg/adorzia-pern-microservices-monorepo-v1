import { ArrowUpRight, BadgeCheck, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { cn } from '@adorzia/ui';

import { AccountMenuLinks } from './AccountMenuLinks';
import { BrandLogo } from './BrandLogo';
import {
  JOIN_LINKS,
  PRIMARY_NAV,
  SIGN_IN_LINKS,
  isNavLinkActive,
} from './siteNavigation';

export interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  pathname: string;
}

/** Slide-in navigation drawer for mobile and tablet viewports. */
export function MobileMenu({ open, onClose, pathname }: MobileMenuProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const frame = window.requestAnimationFrame(() =>
      closeButtonRef.current?.focus(),
    );
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);

    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 xl:hidden">
      <div
        className="absolute inset-0 bg-black/45 backdrop-blur-[2px] animate-[backdrop-enter_140ms_ease-out]"
        aria-hidden="true"
        onClick={onClose}
      />
      <div
        id="site-mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className="absolute inset-y-0 left-0 flex w-[min(21rem,calc(100vw-3rem))] flex-col border-r border-border bg-card text-foreground shadow-card-hover animate-[drawer-enter_200ms_ease-out] motion-reduce:animate-none"
      >
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-border px-5 py-4">
          <BrandLogo onClick={onClose} />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-button text-muted-foreground transition-colors duration-150 hover:bg-background hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X aria-hidden="true" strokeWidth={1.75} className="size-[18px]" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-5">
          <nav aria-label="Primary mobile">
            <ul className="flex flex-col gap-1">
              {PRIMARY_NAV.map((link) => {
                const active = isNavLinkActive(link.href, pathname);
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={onClose}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'flex h-11 items-center justify-between rounded-button px-3 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                        active
                          ? 'bg-nav-active text-nav-active-foreground shadow-sm'
                          : 'text-foreground hover:bg-background',
                      )}
                    >
                      {link.label}
                      {active ? (
                        <span
                          aria-hidden="true"
                          className="size-1.5 rounded-full bg-accent"
                        />
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="my-5 h-px bg-border" />

          <a
            href="/verify"
            onClick={onClose}
            className="flex h-11 items-center gap-2.5 rounded-button px-3 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <BadgeCheck
              aria-hidden="true"
              strokeWidth={1.75}
              className="size-[18px] shrink-0 text-primary"
            />
            Verify a Design
          </a>

          <div className="mt-4 grid gap-2">
            {JOIN_LINKS.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={onClose}
                className={cn(
                  'flex h-11 items-center justify-between rounded-button px-4 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  index === 0
                    ? 'bg-primary text-primary-foreground hover:bg-primary-hover'
                    : 'border border-border bg-background text-foreground hover:border-accent hover:text-primary',
                )}
              >
                {link.label}
                <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
              </a>
            ))}
          </div>

          <p className="mt-5 flex items-center gap-2 px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            <span
              aria-hidden="true"
              className="size-1 rounded-full bg-accent/90"
            />
            Sign In
          </p>
          <AccountMenuLinks links={SIGN_IN_LINKS} onNavigate={onClose} />
        </div>
      </div>
    </div>
  );
}
