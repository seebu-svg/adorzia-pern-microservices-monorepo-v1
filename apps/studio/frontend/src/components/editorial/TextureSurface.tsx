import type { ReactNode } from 'react';
import { cn } from '@adorzia/ui';

export type SurfaceTexture = 'linen' | 'paper' | 'silk';

const TEXTURE_CLASS: Record<SurfaceTexture, string> = {
  linen: 'texture-linen',
  paper: 'texture-paper',
  silk: 'texture-silk',
};

export interface TextureSurfaceProps {
  texture?: SurfaceTexture;
  className?: string;
  children: ReactNode;
}

/**
 * Card-like surface that adds a subtle woven, paper or silk texture while
 * keeping the standard Studio card chrome.
 */
export function TextureSurface({
  texture = 'paper',
  className,
  children,
}: TextureSurfaceProps) {
  return (
    <div
      className={cn(
        'rounded-card border border-border bg-card shadow-card',
        TEXTURE_CLASS[texture],
        className,
      )}
    >
      {children}
    </div>
  );
}
