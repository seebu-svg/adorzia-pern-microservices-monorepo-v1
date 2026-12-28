import { cn } from '@adorzia/ui';

export interface BrandLogoProps {
  href?: string;
  tone?: 'default' | 'light';
  onClick?: () => void;
  className?: string;
}

/** Adorzia wordmark with monogram, used in the website header and footer. */
export function BrandLogo({
  href = '/',
  tone = 'default',
  onClick,
  className,
}: BrandLogoProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      aria-label="Adorzia home"
      className={cn(
        'group inline-flex items-center gap-2.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-topbar',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'inline-flex size-8 items-center justify-center rounded-[6px] font-logo text-[15px] font-bold leading-none transition-transform duration-200 group-hover:scale-105 motion-reduce:transform-none',
          tone === 'light'
            ? 'bg-brand-white text-brand-burgundy'
            : 'bg-primary text-primary-foreground',
        )}
      >
        A
      </span>
      <span
        className={cn(
          'font-logo text-[20px] font-semibold leading-none tracking-[0.18em]',
          tone === 'light' ? 'text-brand-white' : 'text-foreground',
        )}
      >
        ADORZIA
      </span>
    </a>
  );
}
