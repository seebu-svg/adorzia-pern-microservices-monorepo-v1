import type { ComponentType, SVGProps } from 'react';
import { cn } from '@adorzia/ui';

import type { SocialLink } from './siteNavigation';

type GlyphProps = SVGProps<SVGSVGElement>;

function InstagramGlyph(props: GlyphProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect width="18" height="18" x="3" y="3" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

function XGlyph(props: GlyphProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M4.5 4.5 19.5 19.5" />
      <path d="M19.5 4.5 4.5 19.5" />
    </svg>
  );
}

function LinkedInGlyph(props: GlyphProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10v7" />
      <circle cx="8" cy="7.25" r="0.75" fill="currentColor" stroke="none" />
      <path d="M12 17v-4.25a2.25 2.25 0 0 1 4.5 0V17" />
      <path d="M12 10v7" />
    </svg>
  );
}

function YouTubeGlyph(props: GlyphProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="m10.25 9.25 4.25 2.75-4.25 2.75V9.25Z" />
    </svg>
  );
}

const SOCIAL_GLYPHS: Record<
  SocialLink['network'],
  ComponentType<GlyphProps>
> = {
  instagram: InstagramGlyph,
  x: XGlyph,
  linkedin: LinkedInGlyph,
  youtube: YouTubeGlyph,
};

/** Outline social-media glyph matching the site's refined icon language. */
export function SocialIcon({
  network,
  className,
}: {
  network: SocialLink['network'];
  className?: string;
}) {
  const Glyph = SOCIAL_GLYPHS[network];
  return (
    <Glyph
      aria-hidden="true"
      className={cn('size-[18px] shrink-0', className)}
    />
  );
}
