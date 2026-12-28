import { cn } from '@adorzia/ui';

/** Adorzia monogram used in the layout header. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex size-9 items-center justify-center rounded-button bg-primary font-logo text-base font-semibold tracking-tight text-primary-foreground ring-1 ring-accent/50',
        className,
      )}
    >
      A
    </span>
  );
}
