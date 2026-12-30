import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from 'react';

import { cn } from '../utils/cn.js';

export interface TooltipProps {
  id?: string;
  content: ReactNode;
  children: ReactNode;
  side?: 'right' | 'top' | 'bottom';
  className?: string;
}

interface TooltipPosition {
  left: number;
  top: number;
}

/**
 * Lightweight tooltip that reveals on hover and keyboard focus.
 * Uses fixed positioning so it can escape independently scrolling sidebars.
 */
export function Tooltip({
  id,
  content,
  children,
  side = 'right',
  className,
}: TooltipProps) {
  const generatedId = useId();
  const tooltipId = id ?? generatedId;
  const triggerRef = useRef<HTMLSpanElement>(null);
  const [position, setPosition] = useState<TooltipPosition | null>(null);

  const show = useCallback(() => {
    const rect = triggerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPosition(
      side === 'right'
        ? { left: rect.right + 10, top: rect.top + rect.height / 2 }
        : side === 'bottom'
          ? { left: rect.left + rect.width / 2, top: rect.bottom + 8 }
          : { left: rect.left + rect.width / 2, top: rect.top - 8 },
    );
  }, [side]);

  const hide = useCallback(() => setPosition(null), []);

  useEffect(() => {
    if (!position) return;
    window.addEventListener('scroll', hide, true);
    window.addEventListener('resize', hide);
    return () => {
      window.removeEventListener('scroll', hide, true);
      window.removeEventListener('resize', hide);
    };
  }, [position, hide]);

  return (
    <span
      ref={triggerRef}
      className={cn('inline-flex', className)}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {children}
      <span
        id={tooltipId}
        role="tooltip"
        style={
          position
            ? {
                left: position.left,
                top: position.top,
                transform:
                  side === 'right'
                    ? 'translateY(-50%)'
                    : side === 'bottom'
                      ? 'translateX(-50%)'
                      : 'translate(-50%, -100%)',
              }
            : undefined
        }
        className={cn(
          'pointer-events-none fixed z-50 whitespace-nowrap rounded-button border border-border bg-card px-2.5 py-1.5 text-xs font-medium text-foreground shadow-card-hover transition-opacity duration-150 ease-out motion-reduce:transition-none',
          position ? 'opacity-100' : 'opacity-0',
        )}
      >
        {content}
      </span>
    </span>
  );
}
