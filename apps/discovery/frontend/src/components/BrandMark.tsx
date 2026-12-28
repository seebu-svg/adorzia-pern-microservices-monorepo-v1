import { cn } from '@adorzia/ui';

/** Adorzia brand icon used in the layout header. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex size-9 items-center justify-center',
        className,
      )}
    >
      <img
        src="/adorzia-icon.svg"
        alt=""
        width={36}
        height={36}
        draggable={false}
        className="size-full object-contain"
      />
    </span>
  );
}
