import { BadgeCheck, Menu, Search } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { cn } from '@adorzia/ui';

import { BrandLogo } from './BrandLogo';
import { MobileMenu } from './MobileMenu';
import { SiteSearchDialog } from './SiteSearchDialog';

import { JOIN_LINKS, PRIMARY_NAV, isNavLinkActive } from './siteNavigation';

const ICON_BUTTON_CLASS = cn(
  'inline-flex size-11 shrink-0 items-center justify-center',
  'rounded-md text-foreground',
  'transition-colors duration-200',
  'hover:bg-muted',
  'focus-visible:outline-none',
  'focus-visible:ring-2 focus-visible:ring-ring',
  'focus-visible:ring-offset-2',
  'focus-visible:ring-offset-topbar',
);

const NAV_LINK_CLASS = cn(
  'group relative inline-flex items-center',
  'whitespace-nowrap px-0.5 py-3',
  'text-[13px] font-medium tracking-[-0.01em]',
  'transition-colors duration-200',
  'focus-visible:outline-none',
  'focus-visible:ring-2 focus-visible:ring-ring',
  'focus-visible:rounded-sm',
);

const VERIFY_LINK_CLASS = cn(
  'inline-flex items-center gap-1.5 whitespace-nowrap',
  'rounded-sm px-0.5 py-2',
  'text-[13px] font-medium text-muted-foreground',
  'transition-colors duration-200',
  'hover:text-foreground',
  'focus-visible:outline-none',
  'focus-visible:ring-2 focus-visible:ring-ring',
  'focus-visible:rounded-sm',
);

const PRIMARY_CTA_CLASS = cn(
  'inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap',
  'rounded-button bg-primary px-4',
  'text-[13px] font-medium text-primary-foreground shadow-sm',
  'transition-colors duration-150 hover:bg-primary-hover',
  'focus-visible:outline-none',
  'focus-visible:ring-2 focus-visible:ring-ring',
  'focus-visible:ring-offset-2 focus-visible:ring-offset-topbar',
);

const SECONDARY_CTA_CLASS = cn(
  'inline-flex h-9 items-center justify-center whitespace-nowrap',
  'rounded-button border border-border bg-background px-4',
  'text-[13px] font-medium text-foreground',
  'transition-colors duration-150',
  'hover:border-accent hover:text-primary',
  'focus-visible:outline-none',
  'focus-visible:ring-2 focus-visible:ring-ring',
  'focus-visible:ring-offset-2 focus-visible:ring-offset-topbar',
);

type ActiveOverlay = 'mobile' | 'search' | null;

/**
 * Adorzia luxury floating website header.
 *
 * Responsive, theme-aware and accessible.
 * Home · Designers · Brands · Collections · Collaborations · Spotlight · Editorial
 */
export function SiteHeader() {
  const [pathname, setPathname] = useState('/');
  const [activeOverlay, setActiveOverlay] = useState<ActiveOverlay>(null);

  const [isScrolled, setIsScrolled] = useState(false);
  const [searchShortcut, setSearchShortcut] = useState('Ctrl+K');

  const mobileOpen = activeOverlay === 'mobile';
  const searchOpen = activeOverlay === 'search';

  const openMobile = useCallback(() => {
    setActiveOverlay('mobile');
  }, []);

  const openSearch = useCallback(() => {
    setActiveOverlay('search');
  }, []);

  const closeMobile = useCallback(() => {
    setActiveOverlay((current) => (current === 'mobile' ? null : current));
  }, []);

  const closeSearch = useCallback(() => {
    setActiveOverlay((current) => (current === 'search' ? null : current));
  }, []);

  // Synchronize browser navigation.
  useEffect(() => {
    const syncPathname = () => {
      setPathname(window.location.pathname);
      setActiveOverlay(null);
    };

    syncPathname();

    window.addEventListener('popstate', syncPathname);

    return () => {
      window.removeEventListener('popstate', syncPathname);
    };
  }, []);

  // Adaptive floating header behavior.
  useEffect(() => {
    let frameId: number | null = null;

    const updateScrollState = () => {
      setIsScrolled(window.scrollY > 48);
      frameId = null;
    };

    const handleScroll = () => {
      if (frameId !== null) return;

      frameId = window.requestAnimationFrame(updateScrollState);
    };

    updateScrollState();

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  // Platform-aware global search shortcut.
  useEffect(() => {
    const isApple = /Mac|iPhone|iPad|iPod/i.test(navigator.platform);

    setSearchShortcut(isApple ? '⌘K' : 'Ctrl+K');

    const handleKeyDown = (event: KeyboardEvent) => {
      const isSearchShortcut =
        (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';

      if (!isSearchShortcut || event.repeat) return;

      event.preventDefault();

      setActiveOverlay((current) => (current === 'search' ? null : 'search'));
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
        setActiveOverlay((current) => (current === 'mobile' ? null : current));
      }
    };

    desktopQuery.addEventListener('change', handleBreakpointChange);

    return () => {
      desktopQuery.removeEventListener('change', handleBreakpointChange);
    };
  }, []);

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-40 w-full',
          'pointer-events-none',
          'h-[88px] xl:h-[108px]',
          'px-3 sm:px-6 lg:px-8 2xl:px-12',
        )}
      >
        <div
          className={cn(
            'pointer-events-auto',
            'mx-auto w-full max-w-[90rem]',
            'relative isolate',
            'rounded-lg border border-border',
            'bg-topbar text-foreground',
            'transition-[transform,box-shadow]',
            'duration-200 ease-out',
            'motion-reduce:transition-none',
            isScrolled ? 'translate-y-2 shadow-lg' : 'translate-y-4 shadow-sm',
          )}
        >
          {/* Desktop header */}
          <div
            className={cn(
              'hidden xl:flex',
              'h-[76px] items-center justify-between',
              'gap-4 px-6 2xl:gap-6 2xl:px-8',
            )}
          >
            {/* Brand identity */}
            <div className="shrink-0">
              <BrandLogo />
            </div>

            {/* Primary navigation */}
            <nav
              aria-label="Primary navigation"
              className={cn(
                'flex min-w-0 flex-1',
                'items-center justify-center',
                'gap-3.5 2xl:gap-6',
              )}
            >
              {PRIMARY_NAV.map((link) => {
                const active = isNavLinkActive(link.href, pathname);

                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={
                      active
                        ? pathname === link.href
                          ? 'page'
                          : 'location'
                        : undefined
                    }
                    className={cn(
                      NAV_LINK_CLASS,
                      active
                        ? 'text-foreground'
                        : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {link.label}

                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute inset-x-0 bottom-1',
                        'h-px origin-center bg-[#800020]',
                        'transition-transform duration-200',
                        'motion-reduce:transition-none',
                        active
                          ? 'scale-x-100'
                          : 'scale-x-0 group-hover:scale-x-100',
                      )}
                    />
                  </a>
                );
              })}
            </nav>

            {/* Search, verification and community actions */}
            <div
              className={cn('flex shrink-0 items-center', 'gap-2 2xl:gap-3')}
            >
              <button
                type="button"
                onClick={openSearch}
                aria-label={`Global search (${searchShortcut})`}
                aria-haspopup="dialog"
                aria-expanded={searchOpen}
                aria-keyshortcuts="Control+K Meta+K"
                title={`Search Adorzia (${searchShortcut})`}
                className={ICON_BUTTON_CLASS}
              >
                <Search
                  aria-hidden="true"
                  strokeWidth={1.65}
                  className="size-[19px]"
                />
              </button>

              <span aria-hidden="true" className="mx-0.5 h-6 w-px bg-border" />

              <a href="/verify" className={VERIFY_LINK_CLASS}>
                <BadgeCheck
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="size-[15px] shrink-0"
                />
                Verify a Design
              </a>

              <span aria-hidden="true" className="mx-0.5 h-6 w-px bg-border" />

              {JOIN_LINKS.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={
                    index === 0 ? PRIMARY_CTA_CLASS : SECONDARY_CTA_CLASS
                  }
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Mobile and tablet header */}
          <div
            className={cn(
              'grid h-14 w-full',
              'grid-cols-[44px_minmax(0,1fr)_44px]',
              'items-center gap-2 px-2',
              'sm:h-16 sm:px-4',
              'xl:hidden',
            )}
          >
            <button
              type="button"
              onClick={openMobile}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="site-mobile-menu"
              className={cn(ICON_BUTTON_CLASS, 'justify-self-start')}
            >
              <Menu
                aria-hidden="true"
                strokeWidth={1.65}
                className="size-[22px]"
              />
            </button>

            <BrandLogo className="min-w-0 justify-self-center" />

            <button
              type="button"
              onClick={openSearch}
              aria-label="Global search"
              aria-haspopup="dialog"
              aria-expanded={searchOpen}
              aria-keyshortcuts="Control+K Meta+K"
              className={cn(ICON_BUTTON_CLASS, 'justify-self-end')}
            >
              <Search
                aria-hidden="true"
                strokeWidth={1.65}
                className="size-[21px]"
              />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={closeMobile} pathname={pathname} />

      <SiteSearchDialog open={searchOpen} onClose={closeSearch} />
    </>
  );
}
