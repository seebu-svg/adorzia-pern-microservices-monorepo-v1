import { Menu, Search } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { cn } from '@adorzia/ui';

import { BrandLogo } from './BrandLogo';
import { EcosystemUtilityBar } from './EcosystemUtilityBar';
import { MainNavigation } from './MainNavigation';
import { MobileMenu } from './MobileMenu';
import { JOIN_LINKS } from './siteNavigation';

const ICON_BUTTON_CLASS = cn(
  'inline-flex size-10 shrink-0 items-center justify-center',
  'rounded-full border border-[#e6dfd5] bg-[#faf8f4] text-brand-charcoal',
  'transition-colors duration-200 motion-reduce:transition-none',
  'hover:border-brand-burgundy hover:bg-brand-burgundy hover:text-brand-white',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-white',
);

const PRIMARY_CTA_CLASS = cn(
  'inline-flex h-10 items-center justify-center whitespace-nowrap',
  'rounded-full bg-brand-burgundy px-5',
  'text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-white',
  'shadow-[0_1px_2px_rgba(28,28,28,0.12)]',
  'transition-colors duration-200 motion-reduce:transition-none',
  'hover:bg-[#660019]',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-white',
);

const SECONDARY_CTA_CLASS = cn(
  'inline-flex h-10 items-center justify-center whitespace-nowrap',
  'rounded-full border border-brand-burgundy bg-brand-white px-5',
  'text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-burgundy',
  'transition-colors duration-200 motion-reduce:transition-none',
  'hover:bg-brand-burgundy hover:text-brand-white',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-white',
);

const SEARCH_FIELD_CLASS = cn(
  'group flex w-full items-center gap-2.5',
  'rounded-full border border-[#e6dfd5] bg-[#faf8f4] px-4 py-2.5',
  'transition-colors duration-200 motion-reduce:transition-none',
  'focus-within:border-[#c6a76d] focus-within:bg-brand-white focus-within:shadow-[0_0_0_3px_rgba(198,167,109,0.14)]',
);

const SEARCH_ICON_CLASS = cn(
  'size-4 shrink-0 text-brand-burgundy/70',
  'transition-colors duration-200 group-focus-within:text-brand-burgundy',
  'motion-reduce:transition-none',
);

const SEARCH_INPUT_CLASS = cn(
  'min-w-0 flex-1 bg-transparent text-[13px] leading-none text-brand-charcoal',
  'placeholder:text-muted-foreground focus:outline-none',
  '[&::-webkit-search-cancel-button]:hidden',
);

/**
 * Three-tier Adorzia.com global header.
 *
 * Tier 1: ecosystem utility bar (28px, desktop)
 * Tier 2: primary header (72px) with brand identity, search and join actions
 * Tier 3: centred main navigation (44px, desktop)
 *
 * The header sits in normal document flow at the top of every page so heroes
 * begin naturally beneath it. Mobile and tablet viewports use a compact header
 * with a search field beneath the brand row and a navigation drawer.
 */
export function SiteHeader() {
  const [pathname, setPathname] = useState('/');
  const [mobileOpen, setMobileOpen] = useState(false);

  const openMobile = useCallback(() => {
    setMobileOpen(true);
  }, []);

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
  }, []);

  // Synchronize browser navigation.
  useEffect(() => {
    const syncPathname = () => {
      setPathname(window.location.pathname);
      setMobileOpen(false);
    };

    syncPathname();

    window.addEventListener('popstate', syncPathname);

    return () => {
      window.removeEventListener('popstate', syncPathname);
    };
  }, []);

  // Platform-aware global search shortcut focuses the visible search field.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const isSearchShortcut =
        (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';

      if (!isSearchShortcut || event.repeat) return;

      const visibleInput = Array.from(
        document.querySelectorAll<HTMLInputElement>('[data-site-search-input]'),
      ).find((input) => input.offsetParent !== null);

      if (!visibleInput) return;

      event.preventDefault();
      visibleInput.focus();
      visibleInput.select();
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Close mobile navigation when entering desktop layout.
  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1280px)');

    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMobileOpen(false);
      }
    };

    desktopQuery.addEventListener('change', handleBreakpointChange);

    return () => {
      desktopQuery.removeEventListener('change', handleBreakpointChange);
    };
  }, []);

  return (
    <>
      <header className="w-full bg-brand-white">
        <div
          aria-hidden="true"
          className="h-[3px] w-full bg-[linear-gradient(90deg,#800020_0%,#800020_28%,#c6a76d_50%,#800020_72%,#800020_100%)] xl:hidden"
        />

        {/* Tier 1: ecosystem utility bar */}
        <EcosystemUtilityBar />

        {/* Tier 2: desktop primary header */}
        <div className="hidden border-b border-[#e6dfd5] bg-brand-white xl:block">
          <div className="mx-auto grid h-[72px] w-full max-w-[90rem] grid-cols-[minmax(0,1fr)_minmax(0,28rem)_minmax(0,1fr)] items-center gap-6 px-6 2xl:px-8">
            <div className="flex items-center gap-4 justify-self-start">
              <BrandLogo className="justify-self-start" />
              <span
                aria-hidden="true"
                className="hidden h-7 w-px bg-[#e6dfd5] 2xl:block"
              />
              <span className="hidden text-[9px] font-semibold uppercase leading-4 tracking-[0.24em] text-[#8b7562] 2xl:block">
                Fashion
                <br />
                Discovery
              </span>
            </div>

            <form
              role="search"
              action="/search"
              method="get"
              className="mx-auto w-full max-w-[16rem] transition-[max-width] duration-300 ease-out focus-within:max-w-[28rem] motion-reduce:transition-none"
            >
              <div className={SEARCH_FIELD_CLASS}>
                <Search
                  aria-hidden="true"
                  strokeWidth={1.65}
                  className={SEARCH_ICON_CLASS}
                />
                <input
                  type="search"
                  name="q"
                  data-site-search-input
                  aria-label="Search Adorzia"
                  aria-keyshortcuts="Control+K Meta+K"
                  placeholder="Discover fashion..."
                  className={SEARCH_INPUT_CLASS}
                />
              </div>
            </form>

            <div className="flex items-center justify-end gap-2.5 justify-self-end">
              {JOIN_LINKS.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={
                    index === 0 ? SECONDARY_CTA_CLASS : PRIMARY_CTA_CLASS
                  }
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Tier 3: desktop main navigation */}
        <div className="hidden border-b border-[#e6dfd5] bg-brand-white shadow-[0_1px_0_0_rgba(198,167,109,0.22)] xl:block">
          <MainNavigation pathname={pathname} />
        </div>

        {/* Mobile and tablet primary header */}
        <div className="border-b border-[#e6dfd5] bg-brand-white xl:hidden">
          <div className="mx-auto w-full max-w-[90rem] px-4 pb-4 sm:px-6">
            <div className="flex h-[72px] items-center justify-between gap-3">
              <BrandLogo className="min-w-0" />

              <button
                type="button"
                onClick={openMobile}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                aria-controls="site-mobile-menu"
                className={cn(ICON_BUTTON_CLASS, '-mr-2')}
              >
                <Menu
                  aria-hidden="true"
                  strokeWidth={1.65}
                  className="size-[22px]"
                />
              </button>
            </div>

            <form
              role="search"
              action="/search"
              method="get"
              className="w-full"
            >
              <div className={SEARCH_FIELD_CLASS}>
                <Search
                  aria-hidden="true"
                  strokeWidth={1.65}
                  className={SEARCH_ICON_CLASS}
                />
                <input
                  type="search"
                  name="q"
                  data-site-search-input
                  aria-label="Search Adorzia"
                  placeholder="Discover fashion..."
                  className={cn(SEARCH_INPUT_CLASS, 'text-sm')}
                />
              </div>
            </form>
          </div>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={closeMobile} pathname={pathname} />
    </>
  );
}
