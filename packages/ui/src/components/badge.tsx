import { cva, type VariantProps } from 'class-variance-authority';
import type { HTMLAttributes } from 'react';

import { cn } from '../utils/cn.js';

export const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-primary text-primary-foreground',
        muted: 'border-border bg-background text-muted-foreground',
        gold: 'border-accent/40 bg-accent/15 text-gold-text',
        success: 'border-success/30 bg-success/15 text-success-text',
        warning: 'border-warning/30 bg-warning/15 text-warning-text',
        danger: 'border-error/30 bg-error/15 text-error-text',
        info: 'border-info/30 bg-info/15 text-info-text',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
