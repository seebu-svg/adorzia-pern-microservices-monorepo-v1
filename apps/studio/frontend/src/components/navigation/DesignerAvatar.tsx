import { cn } from '@adorzia/ui';

import type { AvailabilityStatus } from './data';

const SIZES = {
  sm: 'size-8 text-[10px]',
  md: 'size-9 text-[11px]',
  lg: 'size-11 text-sm',
} as const;

const AVAILABILITY_COLORS: Record<AvailabilityStatus, string> = {
  available: 'bg-success',
  busy: 'bg-warning',
  away: 'bg-muted-foreground',
};

export interface DesignerAvatarProps {
  initials: string;
  size?: keyof typeof SIZES;
  availability?: AvailabilityStatus;
  className?: string;
}

/** Monogram avatar with an optional professional availability indicator. */
export function DesignerAvatar({
  initials,
  size = 'md',
  availability,
  className,
}: DesignerAvatarProps) {
  return (
    <span
      className={cn('relative inline-flex shrink-0', className)}
      aria-hidden="true"
    >
      <span
        className={cn(
          'inline-flex items-center justify-center rounded-full bg-primary font-semibold uppercase tracking-wide text-primary-foreground ring-1 ring-border',
          SIZES[size],
        )}
      >
        {initials}
      </span>
      {availability ? (
        <span
          className={cn(
            'absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full border-2 border-topbar',
            AVAILABILITY_COLORS[availability],
          )}
        />
      ) : null}
    </span>
  );
}
