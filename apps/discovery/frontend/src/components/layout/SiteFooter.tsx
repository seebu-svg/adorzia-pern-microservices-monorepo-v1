
import { ArrowUp } from 'lucide-react';
import { useId } from 'react';
import { cn } from '@adorzia/ui';

import { BrandLogo } from './BrandLogo';
import { SocialIcon } from './SocialIcons';

import {
  FOOTER_COLUMNS,
  LEGAL_LINKS,
  SOCIAL_LINKS,
} from './siteNavigation';

const FOOTER_CONTAINER_CLASS = cn(
  'mx-auto w-full max-w-[90rem]',
  'px-5 sm:px-8 lg:px-10 2xl:px-12',
);

const FOOTER_LINK_CLASS = cn(
  'inline-flex min-h-8 max-w-full items-center',
  'rounded-sm py-1',
  'text-sm font-normal leading-relaxed',
  'text-white/75',
  'transition-colors duration-200',
  'hover:text-[#C6A76D]',
  'focus-visible:outline-none',
  'focus-visible:ring-2',
  'focus-visible:ring-[#C6A76D]',
  'focus-visible:ring-offset-4',
  'focus-visible:ring-offset-brand-charcoal',
);

const LEGAL_LINK_CLASS = cn(
  'inline-flex min-h-8 items-center',
  'rounded-sm py-1',
  'text-xs font-normal leading-relaxed',
  'text-white/65',
  'transition-colors duration-200',
  'hover:text-[#C6A76D]',
  'focus-visible:outline-none',
  'focus-visible:ring-2',
  'focus-visible:ring-[#C6A76D]',
);

const SOCIAL_LINK_CLASS = cn(
  'inline-flex size-11 items-center justify-center',
  'rounded-md text-white/80',
  'transition-colors duration-200',
  'hover:bg-white/5 hover:text-[#C6A76D]',
  'focus-visible:outline-none',
  'focus-visible:ring-2',
  'focus-visible:ring-[#C6A76D]',
);

interface SiteFooterProps {
  showBrandSignature?: boolean;
}

/**
 * Adorzia luxury editorial website footer.
 *
 * Features:
 * - Responsive editorial sitemap
 * - Official brand typography
 * - Minimal social navigation
 * - Accessible legal navigation
 * - Reduced-motion-aware back-to-top action
 * - Optional decorative brand signature
 */
export function SiteFooter({
  showBrandSignature = true,
}: SiteFooterProps) {
  const footerId = useId();
  const currentYear = new Date().getUTCFullYear();

  const handleBackToTop = () => {
    if (typeof window === 'undefined') return;

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    // Restore keyboard focus near the beginning of the page.
    const focusTarget = document.getElementById('page-top');

    if (focusTarget instanceof HTMLElement) {
      focusTarget.focus({ preventScroll: true });
    }

    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? 'instant' : 'smooth',
    });
  };

  return (
    <footer
      className={cn(
        'relative isolate w-full',
        'overflow-hidden',
        'border-t border-white/10',
        'bg-brand-charcoal text-brand-white',
      )}
    >
      {/* Main editorial footer */}
      <div
        className={cn(
          FOOTER_CONTAINER_CLASS,
          'relative z-10',
          'grid gap-12 py-12',
          'sm:py-16',
          'xl:grid-cols-[minmax(220px,1.15fr)_minmax(0,4fr)]',
          'xl:gap-12 xl:py-20',
        )}
      >
        {/* Brand identity */}
        <section
          aria-label="About Adorzia"
          className="flex min-w-0 flex-col items-start"
        >
          <BrandLogo
            tone="light"
            className="origin-left"
          />

          <p
            className={cn(
              'mt-5 font-display',
              'text-[26px] font-medium leading-tight',
              'text-[#C6A76D]',
              'sm:text-[30px]',
            )}
          >
            Where Visionaries Rise.
          </p>

          <p
            className={cn(
              'mt-4 max-w-[280px]',
              'text-sm font-normal leading-7',
              'text-white/70',
            )}
          >
            Discover the creative minds behind fashion.
            Connecting designers, brands and the world
            through creativity and recognition.
          </p>

          {/* Social media */}
          <ul
            aria-label="Adorzia on social media"
            className="mt-6 flex flex-wrap items-center gap-1"
          >
            {SOCIAL_LINKS.map((social) => (
              <li key={social.network}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} (opens in a new tab)`}
                  className={SOCIAL_LINK_CLASS}
                >
                  <span aria-hidden="true">
                    <SocialIcon network={social.network} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Footer navigation columns */}
        <div
          className={cn(
            'grid min-w-0',
            'grid-cols-1 gap-x-6 gap-y-9',
            'min-[360px]:grid-cols-2',
            'sm:grid-cols-3',
            'lg:grid-cols-5',
            'xl:gap-x-5',
            '2xl:gap-x-8',
          )}
        >
          {FOOTER_COLUMNS.map((column, index) => {
            const headingId = `${footerId}-column-${index}`;

            return (
              <section
                key={column.title}
                className="min-w-0"
                aria-labelledby={headingId}
              >
                <h2
                  id={headingId}
                  className={cn(
                    'font-display',
                    'text-[23px] font-semibold',
                    'leading-tight tracking-normal',
                    'text-[#C6A76D]',
                    'break-words',
                  )}
                >
                  {column.title}
                </h2>

                <nav
                  aria-labelledby={headingId}
                  className="mt-4"
                >
                  <ul className="flex flex-col gap-1">
                    {column.links.map((link) => (
                      <li
                        key={link.href}
                        className="min-w-0"
                      >
                        <a
                          href={link.href}
                          className={cn(
                            FOOTER_LINK_CLASS,
                            'break-words',
                          )}
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </section>
            );
          })}
        </div>
      </div>

      {/* Legal and copyright bar */}
      <div className={cn(FOOTER_CONTAINER_CLASS, 'relative z-10')}>
        <div
          className={cn(
            'flex flex-col gap-5',
            'border-t border-white/15',
            'py-6',
            'lg:flex-row lg:items-center',
            'lg:justify-between lg:gap-8',
          )}
        >
          {/* Copyright */}
          <p
            className={cn(
              'shrink-0 text-xs',
              'font-normal leading-relaxed',
              'text-white/65',
            )}
          >
            © {currentYear} Adorzia. All rights reserved.
          </p>

          {/* Legal navigation */}
          <nav aria-label="Legal navigation">
            <ul
              className={cn(
                'flex flex-wrap items-center',
                'gap-x-5 gap-y-1',
                'lg:justify-center',
              )}
            >
              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={LEGAL_LINK_CLASS}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Back to top */}
          <button
            type="button"
            onClick={handleBackToTop}
            className={cn(
              'group inline-flex min-h-11 w-fit',
              'shrink-0 items-center gap-3',
              'rounded-sm',
              'text-xs font-medium',
              'text-white/80',
              'transition-colors duration-200',
              'hover:text-[#C6A76D]',
              'focus-visible:outline-none',
              'focus-visible:ring-2',
              'focus-visible:ring-[#C6A76D]',
            )}
          >
            Back to Top

            <ArrowUp
              aria-hidden="true"
              strokeWidth={1.5}
              className={cn(
                'size-4',
                'transition-transform duration-200',
                'group-hover:-translate-y-1',
                'motion-reduce:transition-none',
                'motion-reduce:transform-none',
              )}
            />
          </button>
        </div>
      </div>

      {/* Decorative editorial brand signature */}
      {showBrandSignature && (
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none select-none',
            'relative overflow-hidden',
            'mx-auto w-full max-w-[90rem]',
            'px-4 pt-3 sm:px-8',
          )}
        >
          <div
            className={cn(
              'text-center font-normal',
              'whitespace-nowrap',
              'leading-[0.85]',
              'tracking-[0.08em]',
              'text-white/[0.045]',
              'text-[clamp(2.75rem,12vw,11rem)]',
            )}
            style={{
              fontFamily: '"Bodoni Moda", Georgia, serif',
            }}
          >
            ADORZIA
          </div>
        </div>
      )}
    </footer>
  );
}
