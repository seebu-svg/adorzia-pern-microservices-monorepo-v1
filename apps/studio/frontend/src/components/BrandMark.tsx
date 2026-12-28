import { cn } from '@adorzia/ui';

/** Adorzia brand icon used in the layout header. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex size-9 items-center justify-center rounded-button bg-background p-1 ring-1 ring-accent/50',
        className,
      )}
    >
      <img
        src="/adorzia-icon.svg"
        alt=""
        width={28}
        height={28}
        draggable={false}
        className="size-full object-contain"
      />
    </span>
  );
}
