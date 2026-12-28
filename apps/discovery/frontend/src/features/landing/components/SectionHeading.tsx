import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@adorzia/ui';

export interface SectionHeadingProps {
  kicker: string;
  title: string;
  description?: string;
  headingId?: string;
  tone?: 'light' | 'dark';
  action?: ReactNode;
  className?: string;
}

/** Shared editorial heading block for homepage sections. */
export function SectionHeading({
  kicker,
  title,
  description,
  headingId,
  tone = 'light',
  action,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-end justify-between gap-6',
        className,
      )}
    >
      <div className="max-w-3xl">
        <p className={cn('eyebrow', tone === 'dark' && 'text-[#c6a76d]')}>
          {kicker}
        </p>
        <h2
          id={headingId}
          className={cn(
            'editorial-heading mt-2 text-4xl leading-[1.05] sm:text-5xl',
            tone === 'dark' && 'text-white',
          )}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={cn(
              'mt-4 max-w-2xl text-base leading-7',
              tone === 'dark' ? 'text-white/65' : 'text-stone-600',
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export interface SectionLinkProps {
  href: string;
  children: ReactNode;
  tone?: 'light' | 'dark';
  className?: string;
}

/** Editorial text link with a trailing arrow, used for section CTAs. */
export function SectionLink({
  href,
  children,
  tone = 'light',
  className,
}: SectionLinkProps) {
  return (
    <a
      href={href}
      className={cn(
        'section-link',
        tone === 'dark' && 'section-link-on-dark',
        className,
      )}
    >
      {children}
      <ArrowRight aria-hidden="true" className="size-4" />
    </a>
  );
}
