import { ChevronDown } from 'lucide-react';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { cn } from '@adorzia/ui';

export interface NavDropdownProps {
  label: string;
  align?: 'start' | 'end';
  triggerVariant?: 'ghost' | 'primary';
  children: (helpers: { close: () => void }) => ReactNode;
}

const TRIGGER_BASE =
  'inline-flex h-9 items-center gap-1.5 rounded-button text-[13px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

const TRIGGER_VARIANTS: Record<'ghost' | 'primary', string> = {
  ghost:
    'px-2.5 text-foreground hover:bg-background hover:text-primary focus-visible:ring-offset-2 focus-visible:ring-offset-topbar',
  primary:
    'bg-primary px-4 text-primary-foreground shadow-sm hover:bg-primary-hover focus-visible:ring-offset-2 focus-visible:ring-offset-topbar',
};

/** Accessible header dropdown that closes on outside press, Escape or selection. */
export function NavDropdown({
  label,
  align = 'end',
  triggerVariant = 'ghost',
  children,
}: NavDropdownProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerId = useId();
  const panelId = useId();

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        id={triggerId}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className={cn(TRIGGER_BASE, TRIGGER_VARIANTS[triggerVariant])}
      >
        {label}
        <ChevronDown
          aria-hidden="true"
          strokeWidth={1.75}
          className={cn(
            'size-3.5 shrink-0 transition-transform duration-200 motion-reduce:transition-none',
            open && 'rotate-180',
          )}
        />
      </button>
      {open ? (
        <div
          id={panelId}
          role="menu"
          aria-labelledby={triggerId}
          className={cn(
            'absolute top-[calc(100%+0.75rem)] z-50 w-72 origin-top rounded-card border border-border bg-card p-2 text-foreground shadow-card-hover animate-[dropdown-enter_140ms_ease-out]',
            align === 'end' ? 'right-0' : 'left-0',
          )}
        >
          {children({ close: () => setOpen(false) })}
        </div>
      ) : null}
    </div>
  );
}
