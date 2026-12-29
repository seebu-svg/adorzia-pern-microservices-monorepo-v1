import { cn } from '@adorzia/ui';

export interface BrandLogoProps {
  href?: string;
  tone?: 'default' | 'light';
  onClick?: () => void;
  className?: string;
}

/** Adorzia wordmark with icon, used in the website header and footer. */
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
          'inline-flex shrink-0 items-center justify-center transition-transform duration-200 group-hover:scale-105 motion-reduce:transform-none',
          tone === 'light'
            ? 'size-8 rounded-[6px] bg-brand-white p-0.5 ring-1 ring-[#C6A76D]/40'
            : 'size-[38px]',
        )}
      >
        <img
          src="/adorzia-icon.svg"
          alt=""
          width={40}
          height={40}
          draggable={false}
          className="size-full object-contain"
        />
      </span>
      <span
        className={cn(
          'font-logo text-[20px] font-semibold leading-none tracking-[0.18em]',
          tone === 'light' ? 'text-brand-white' : 'text-brand-burgundy',
        )}
      >
        ADORZIA
      </span>
      <span
        aria-hidden="true"
        className={cn(
          'ml-0.5 inline-block size-1.5 rotate-45 transition-colors duration-200 group-hover:bg-[#e2c992] motion-reduce:transition-none',
          tone === 'light' ? 'bg-[#e2c992]' : 'bg-[#c6a76d]',
        )}
      />
    </a>
  );
}
