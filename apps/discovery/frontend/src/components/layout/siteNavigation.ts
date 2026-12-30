import {
  Building2,
  LayoutGrid,
  Palette,
  Store,
  type LucideIcon,
} from 'lucide-react';

import { appUrls, env } from '../../utils/env';

const studioUrl = appUrls.studio;
const brandsUrl = appUrls.brands;
const styleathonUrl = env.VITE_STYLEATHON_URL || '/styleathon';

export interface SiteNavLink {
  label: string;
  href: string;
}

export interface NavMenuItem extends SiteNavLink {
  description: string;
}

export interface SiteNavItem extends SiteNavLink {
  menu?: readonly NavMenuItem[];
}

export interface EcosystemLink extends SiteNavLink {
  external: boolean;
}

export interface AuthMenuLink {
  label: string;
  href: string;
  description: string;
  icon: LucideIcon;
}

export const ECOSYSTEM_LINKS: readonly EcosystemLink[] = [
  {
    label: 'Studio',
    href: studioUrl,
    external: /^https?:\/\//i.test(studioUrl),
  },
  {
    label: 'Brand',
    href: brandsUrl,
    external: /^https?:\/\//i.test(brandsUrl),
  },
  {
    label: 'Styleathon',
    href: styleathonUrl,
    external: /^https?:\/\//i.test(styleathonUrl),
  },
];

export const PRIMARY_NAV: readonly SiteNavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Designers',
    href: '/designers',
    menu: [
      {
        label: 'All Designers',
        href: '/designers',
        description: 'Explore the full directory of creative talent',
      },
      {
        label: 'Emerging Talent',
        href: '/designers/emerging-talent',
        description: 'Rising voices, students and recent graduates',
      },
      {
        label: 'Verified Designers',
        href: '/designers?verified=1',
        description: 'Portfolios reviewed and verified by Adorzia',
      },
      {
        label: 'Available for Collaboration',
        href: '/designers?available=1',
        description: 'Designers open to new brand partnerships',
      },
    ],
  },
  {
    label: 'Brands',
    href: '/brands',
    menu: [
      {
        label: 'All Brands',
        href: '/brands',
        description: 'Discover fashion houses and independent labels',
      },
      {
        label: 'Verified Brands',
        href: '/brands?verified=1',
        description: 'Brands with confirmed identity and credentials',
      },
      {
        label: 'Seeking Designers',
        href: '/brands?seeking=1',
        description: 'Brands actively looking for creative partners',
      },
      {
        label: 'Latest Collections',
        href: '/collections',
        description: 'Recent work from brands across the ecosystem',
      },
    ],
  },
  {
    label: 'Collections',
    href: '/collections',
    menu: [
      {
        label: 'All Collections',
        href: '/collections',
        description: 'Browse couture, ready-to-wear and textile work',
      },
      {
        label: 'Couture',
        href: '/collections?category=Couture',
        description: 'Statement craftsmanship and eveningwear',
      },
      {
        label: 'Bridal',
        href: '/collections?category=Bridal',
        description: 'Ceremony and celebration collections',
      },
      {
        label: 'Ready-to-Wear',
        href: '/collections?category=Ready-to-Wear',
        description: 'Contemporary wardrobes and seasonal lines',
      },
      {
        label: 'Digital Design Passports',
        href: '/design-passport',
        description: 'Verified records of creative authorship',
      },
    ],
  },
  {
    label: 'Collaborations',
    href: '/collaborations',
    menu: [
      {
        label: 'Overview',
        href: '/collaborations',
        description: 'Creative partnerships across the Adorzia ecosystem',
      },
      {
        label: 'Open Opportunities',
        href: '/opportunities',
        description: 'Briefs seeking designers and creative partners',
      },
      {
        label: 'Design Passports',
        href: '/design-passport',
        description: 'Verified attribution for collaborative work',
      },
      {
        label: 'StyleBoxes',
        href: '/styleboxes',
        description: 'Curated creative direction and references',
      },
    ],
  },
  {
    label: 'Spotlight',
    href: '/spotlight',
    menu: [
      {
        label: 'Adorzia Spotlight',
        href: '/spotlight',
        description: 'Standout talent selected by the community',
      },
      {
        label: 'Emerging Talent',
        href: '/designers/emerging-talent',
        description: 'Meet the next generation of fashion voices',
      },
      {
        label: 'Styleathon',
        href: styleathonUrl,
        description: 'A platform for rising designers to be seen',
      },
      {
        label: 'Fashion Films',
        href: '/fashion-films',
        description: 'Moving image and behind-the-scenes stories',
      },
    ],
  },
  {
    label: 'Editorial',
    href: '/editorial',
    menu: [
      {
        label: 'The Journal',
        href: '/editorial',
        description: 'Fashion, craft and the people moving it forward',
      },
      {
        label: 'The Rise of Digital Design Passports',
        href: '/editorial/digital-design-passports',
        description: 'How verified authorship is reshaping fashion',
      },
      {
        label: 'Inside Styleathon 2026',
        href: '/editorial/styleathon-2026',
        description: 'A closer look at the emerging talent platform',
      },
      {
        label: 'Meet the Emerging Talent Fellows',
        href: '/editorial/emerging-talent-fellows',
        description: 'Introducing the voices shaping what comes next',
      },
    ],
  },
];

export const SIGN_IN_LINKS: readonly AuthMenuLink[] = [
  {
    label: 'Designer Studio',
    href: `${studioUrl}/login`,
    description: 'Enter your creative workspace',
    icon: LayoutGrid,
  },
  {
    label: 'Brand Portal',
    href: `${brandsUrl}/login`,
    description: 'Manage collaborations and campaigns',
    icon: Building2,
  },
];

/**
 * Header join actions in display order: outlined brand first, then the
 * burgundy designer call to action.
 */
export const JOIN_LINKS: readonly AuthMenuLink[] = [
  {
    label: 'Join as Brand',
    href: `${brandsUrl}/join`,
    description: 'Find standout design partners',
    icon: Store,
  },
  {
    label: 'Join as Designer',
    href: `${studioUrl}/join`,
    description: 'Showcase your work and get discovered',
    icon: Palette,
  },
];

export interface FooterColumn {
  title: string;
  links: readonly SiteNavLink[];
}

export const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    title: 'Discover',
    links: [
      { label: 'Designers', href: '/designers' },
      { label: 'Brands', href: '/brands' },
      { label: 'Collections', href: '/collections' },
      { label: 'Collaborations', href: '/collaborations' },
      { label: 'Spotlight', href: '/spotlight' },
      { label: 'Editorial', href: '/editorial' },
    ],
  },
  {
    title: 'Ecosystem',
    links: [
      { label: 'Adorzia Studio', href: studioUrl },
      { label: 'Adorzia Brand', href: brandsUrl },
      { label: 'Adorzia Styleathon', href: styleathonUrl },
      { label: 'Digital Design Passports', href: '/design-passport' },
      { label: 'StyleBoxes', href: '/styleboxes' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Adorzia', href: '/about' },
      { label: 'Our Vision', href: '/vision' },
      { label: 'How It Works', href: '/how-it-works' },
      { label: 'Partnerships', href: '/partnerships' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Help Centre', href: '/help' },
      { label: 'Verify a Design', href: '/verify' },
      { label: 'Designer Support', href: '/help#designers' },
      { label: 'Brand Support', href: '/help#brands' },
      { label: 'Report an Attribution Issue', href: '/report-attribution' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/legal/privacy' },
      { label: 'Terms of Service', href: '/legal/terms' },
      { label: 'Creative Attribution Policy', href: '/legal/attribution' },
      {
        label: 'Intellectual Property Policy',
        href: '/legal/intellectual-property',
      },
    ],
  },
];

export interface SocialLink {
  network: 'instagram' | 'x' | 'linkedin' | 'youtube';
  label: string;
  href: string;
}

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    network: 'instagram',
    label: 'Instagram',
    href: 'https://instagram.com/adorzia',
  },
  { network: 'x', label: 'X', href: 'https://x.com/adorzia' },
  {
    network: 'linkedin',
    label: 'LinkedIn',
    href: 'https://linkedin.com/company/adorzia',
  },
  {
    network: 'youtube',
    label: 'YouTube',
    href: 'https://youtube.com/@adorzia',
  },
];

export type SiteSearchCategory =
  | 'Designers'
  | 'Brands'
  | 'Collections'
  | 'Editorial';

export interface SiteSearchItem {
  id: string;
  label: string;
  description: string;
  href: string;
  category: SiteSearchCategory;
}

export const SITE_SEARCH_ITEMS: readonly SiteSearchItem[] = [
  {
    id: 'designer-amara-okafor',
    label: 'Amara Okafor',
    description: 'Lagos, Nigeria · Apprentice Designer',
    href: '/designers/amara-okafor',
    category: 'Designers',
  },
  {
    id: 'designer-maison-lumiere',
    label: 'Maison Lumière',
    description: 'Paris, France · Couture & textile',
    href: '/designers/maison-lumiere',
    category: 'Designers',
  },
  {
    id: 'designer-kofi-mensah',
    label: 'Kofi Mensah',
    description: 'Accra, Ghana · Menswear',
    href: '/designers/kofi-mensah',
    category: 'Designers',
  },
  {
    id: 'brand-vela-studio',
    label: 'Vela Studio',
    description: 'Milan, Italy · Ready-to-wear',
    href: '/brands/vela-studio',
    category: 'Brands',
  },
  {
    id: 'brand-oja-collective',
    label: 'Oja Collective',
    description: 'Lagos, Nigeria · Heritage craft',
    href: '/brands/oja-collective',
    category: 'Brands',
  },
  {
    id: 'brand-nord-atelier',
    label: 'Nord Atelier',
    description: 'Copenhagen, Denmark · Sustainable luxury',
    href: '/brands/nord-atelier',
    category: 'Brands',
  },
  {
    id: 'collection-velvet-noir',
    label: 'Velvet Noir · Look 04',
    description: 'Eveningwear · 12 looks',
    href: '/collections/velvet-noir',
    category: 'Collections',
  },
  {
    id: 'collection-heritage-weave',
    label: 'Heritage Weave SS26',
    description: 'Resort · 18 looks',
    href: '/collections/heritage-weave',
    category: 'Collections',
  },
  {
    id: 'collection-midnight-tailoring',
    label: 'Midnight Tailoring',
    description: 'Menswear · 9 looks',
    href: '/collections/midnight-tailoring',
    category: 'Collections',
  },
  {
    id: 'editorial-design-passports',
    label: 'The Rise of Digital Design Passports',
    description: 'Editorial · 6 min read',
    href: '/editorial/digital-design-passports',
    category: 'Editorial',
  },
  {
    id: 'editorial-styleathon-2026',
    label: 'Inside Styleathon 2026',
    description: 'Editorial · 8 min read',
    href: '/editorial/styleathon-2026',
    category: 'Editorial',
  },
  {
    id: 'editorial-emerging-talent',
    label: 'Meet the Emerging Talent Fellows',
    description: 'Editorial · 5 min read',
    href: '/editorial/emerging-talent-fellows',
    category: 'Editorial',
  },
];

const SEARCH_CATEGORIES: readonly SiteSearchCategory[] = [
  'Designers',
  'Brands',
  'Collections',
  'Editorial',
];

export interface SiteSearchGroup {
  category: SiteSearchCategory;
  items: SiteSearchItem[];
}

/** Filters the global-search mock directory by label, description or category. */
export function filterSiteSearch(query: string): SiteSearchGroup[] {
  const normalized = query.trim().toLowerCase();
  const matches = normalized
    ? SITE_SEARCH_ITEMS.filter((item) =>
        [item.label, item.description, item.category].some((value) =>
          value.toLowerCase().includes(normalized),
        ),
      )
    : SITE_SEARCH_ITEMS;

  return SEARCH_CATEGORIES.map((category) => ({
    category,
    items: matches.filter((item) => item.category === category),
  })).filter((group) => group.items.length > 0);
}

/** Returns true when a primary navigation pathname matches the current route. */
export function isNavLinkActive(href: string, pathname: string): boolean {
  const target = href.replace(/\/+$/, '') || '/';
  const current = pathname.replace(/\/+$/, '') || '/';
  if (target === '/') return current === '/';
  return current === target || current.startsWith(`${target}/`);
}
