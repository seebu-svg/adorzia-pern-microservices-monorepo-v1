import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { cn } from '@adorzia/ui';

import { AccountMenuLinks } from './AccountMenuLinks';
import { BrandLogo } from './BrandLogo';
import {
  ECOSYSTEM_LINKS,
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
        className="absolute inset-0 bg-black/40 animate-[backdrop-enter_140ms_ease-out]"
        aria-hidden="true"
        onClick={onClose}
      />
      <div
        id="site-mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className="absolute inset-y-0 left-0 flex w-[min(21rem,calc(100vw-3rem))] flex-col border-r border-[#e6dfd5] bg-brand-white text-foreground animate-[drawer-enter_200ms_ease-out] motion-reduce:animate-none"
      >
        <div
          aria-hidden="true"
          className="h-[3px] w-full shrink-0 bg-[linear-gradient(90deg,#800020_0%,#800020_28%,#c6a76d_50%,#800020_72%,#800020_100%)]"
        />
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#e6dfd5] bg-[#faf8f4] px-5 py-4">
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
                        'flex h-11 items-center justify-between border-l-2 px-4 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                        active
                          ? 'border-brand-burgundy bg-[#faf8f4] text-brand-burgundy'
                          : 'border-transparent text-brand-charcoal hover:border-[#c6a76d]/70 hover:bg-background hover:text-brand-burgundy',
                      )}
                    >
                      {link.label}
                      {active ? (
                        <span
                          aria-hidden="true"
                          className="size-1.5 rotate-45 bg-[#c6a76d]"
                        />
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="my-5 h-px bg-[#e6dfd5]" />

          <p className="flex items-center gap-2 px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8b7562]">
            <span aria-hidden="true" className="h-px w-4 bg-[#c6a76d]" />
            Ecosystem
          </p>
          <ul className="flex flex-col gap-0.5">
            {ECOSYSTEM_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noreferrer' : undefined}
                  onClick={onClose}
                  className="flex h-10 items-center justify-between rounded-button px-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-charcoal transition-colors duration-150 hover:bg-background hover:text-brand-burgundy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="my-4 h-px bg-[#e6dfd5]" />

          <div className="grid gap-2">
            {JOIN_LINKS.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={onClose}
                className={cn(
                  'flex h-11 items-center justify-center rounded-full px-4 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-white',
                  index === 0
                    ? 'border border-brand-burgundy bg-brand-white text-brand-burgundy hover:bg-brand-burgundy hover:text-brand-white'
                    : 'bg-brand-burgundy text-brand-white hover:bg-[#660019]',
                )}
              >
                {link.label}
              </a>
            ))}
          </div>

          <p className="mt-5 flex items-center gap-2 px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8b7562]">
            <span aria-hidden="true" className="h-px w-4 bg-[#c6a76d]" />
            Sign In
          </p>
          <AccountMenuLinks links={SIGN_IN_LINKS} onNavigate={onClose} />

          <div className="mt-6 border-t border-[#e6dfd5] pt-4">
            <p className="font-logo text-[11px] tracking-[0.3em] text-brand-burgundy">
              ADORZIA
            </p>
            <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#8b7562]">
              Where Visionaries Rise.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
