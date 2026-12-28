import { cn } from '@adorzia/ui';

/** Adorzia monogram used in the layout header. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex size-9 items-center justify-center rounded-xl bg-stone-900 text-sm font-semibold tracking-tight text-stone-50',
        className,
      )}
    >
      A
    </span>
  );
}
