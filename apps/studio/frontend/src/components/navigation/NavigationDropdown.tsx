import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { cn } from '@adorzia/ui';

export interface DropdownTriggerArgs {
  open: boolean;
  toggle: () => void;
  triggerId: string;
  panelId: string;
}

export interface DropdownContentArgs {
  close: () => void;
}

export interface NavigationDropdownProps {
  label: string;
  align?: 'left' | 'right';
  panelClassName?: string;
  className?: string;
  trigger: (args: DropdownTriggerArgs) => ReactNode;
  children: (args: DropdownContentArgs) => ReactNode;
}

/**
 * Accessible popover/dropdown used by the Studio top navigation.
 * Closes on outside pointer down and Escape, and animates open via tokens.
 */
export function NavigationDropdown({
  label,
  align = 'right',
  panelClassName,
  className,
  trigger,
  children,
}: NavigationDropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const baseId = useId();
  const triggerId = `${baseId}-trigger`;
  const panelId = `${baseId}-panel`;

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: MouseEvent | TouchEvent) {
      const target = event.target;
      if (
        target instanceof Node &&
        containerRef.current &&
        !containerRef.current.contains(target)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const close = useCallback(() => setOpen(false), []);
  const toggle = useCallback(() => setOpen((value) => !value), []);

  return (
    <div ref={containerRef} className={cn('relative', className)}>
      {trigger({ open, toggle, triggerId, panelId })}
      {open ? (
        <div
          id={panelId}
          role="dialog"
          aria-label={label}
          className={cn(
            'absolute top-[calc(100%+0.75rem)] z-50 max-h-[calc(100vh-6rem)] origin-top overflow-y-auto rounded-card border border-border bg-card p-2 text-foreground shadow-card-hover animate-[dropdown-enter_140ms_ease-out]',
            align === 'right' ? 'right-0' : 'left-0',
            panelClassName,
          )}
        >
          {children({ close })}
        </div>
      ) : null}
    </div>
  );
}
