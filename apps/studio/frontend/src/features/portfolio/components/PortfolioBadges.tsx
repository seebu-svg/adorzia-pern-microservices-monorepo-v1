import { Eye, Lock, PencilLine, Star, type LucideIcon } from 'lucide-react';
import { Badge, cn, type BadgeProps } from '@adorzia/ui';

import {
  getPortfolioCategory,
  PORTFOLIO_MEDIA_KIND_LABELS,
  PORTFOLIO_VISIBILITY_LABELS,
  type PortfolioCategoryId,
  type PortfolioMediaKind,
  type PortfolioVisibility,
} from '../model/portfolio';

type BadgeVariant = NonNullable<BadgeProps['variant']>;

const CATEGORY_BADGE_VARIANT: Record<PortfolioCategoryId, BadgeVariant> = {
  eveningwear: 'gold',
  bridal: 'info',
  tailoring: 'default',
  resort: 'success',
  couture: 'warning',
  accessories: 'muted',
};

const VISIBILITY_BADGE_VARIANT: Record<PortfolioVisibility, BadgeVariant> = {
  public: 'success',
  draft: 'warning',
  private: 'muted',
};

const VISIBILITY_ICON: Record<PortfolioVisibility, LucideIcon> = {
  public: Eye,
  draft: PencilLine,
  private: Lock,
};

export function PortfolioCategoryBadge({
  categoryId,
  className,
}: {
  categoryId: PortfolioCategoryId;
  className?: string;
}) {
  const category = getPortfolioCategory(categoryId);
  return (
    <Badge
      variant={CATEGORY_BADGE_VARIANT[categoryId]}
      className={cn('backdrop-blur-sm', className)}
    >
      {category.label}
    </Badge>
  );
}

export function PortfolioVisibilityBadge({
  visibility,
  className,
}: {
  visibility: PortfolioVisibility;
  className?: string;
}) {
  const Icon = VISIBILITY_ICON[visibility];
  return (
    <Badge variant={VISIBILITY_BADGE_VARIANT[visibility]} className={className}>
      <Icon aria-hidden="true" className="size-3" />
      {PORTFOLIO_VISIBILITY_LABELS[visibility]}
    </Badge>
  );
}

export function PortfolioFeaturedBadge({ className }: { className?: string }) {
  return (
    <Badge variant="gold" className={cn('backdrop-blur-sm', className)}>
      <Star aria-hidden="true" className="size-3 fill-current" />
      Featured
    </Badge>
  );
}

export function PortfolioMediaKindBadge({
  kind,
  className,
}: {
  kind: PortfolioMediaKind;
  className?: string;
}) {
  return (
    <Badge variant="muted" className={className}>
      {PORTFOLIO_MEDIA_KIND_LABELS[kind]}
    </Badge>
  );
}
