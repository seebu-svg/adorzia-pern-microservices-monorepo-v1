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

export interface AuthMenuLink {
  label: string;
  href: string;
  description: string;
  icon: LucideIcon;
}

export const PRIMARY_NAV: readonly SiteNavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Designers', href: '/designers' },
  { label: 'Brands', href: '/brands' },
  { label: 'Collections', href: '/collections' },
  { label: 'Collaborations', href: '/collaborations' },
  { label: 'Spotlight', href: '/spotlight' },
  { label: 'Editorial', href: '/editorial' },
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

export const JOIN_LINKS: readonly AuthMenuLink[] = [
  {
    label: 'Join as Designer',
    href: `${studioUrl}/join`,
    description: 'Showcase your work and get discovered',
    icon: Palette,
  },
  {
    label: 'Join as Brand',
    href: `${brandsUrl}/join`,
    description: 'Find standout design partners',
    icon: Store,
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
      { label: 'Emerging Talent', href: '/designers/emerging' },
      { label: 'Editorial', href: '/editorial' },
    ],
  },
  {
    title: 'Opportunities',
    links: [
      { label: 'Collaborations', href: '/collaborations' },
      { label: 'Open Opportunities', href: '/opportunities' },
      { label: 'Spotlight', href: '/spotlight' },
      { label: 'Styleathon', href: styleathonUrl },
      { label: 'Awards & Recognition', href: '/spotlight/awards' },
    ],
  },
  {
    title: 'Ecosystem',
    links: [
      { label: 'Designer Studio', href: studioUrl },
      { label: 'Brand Portal', href: brandsUrl },
      { label: 'Digital Design Passport', href: '/design-passport' },
      { label: 'Verify a Design', href: '/verify' },
      { label: 'StyleBox Standard', href: '/stylebox' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Adorzia', href: '/about' },
      { label: 'How It Works', href: '/how-it-works' },
      { label: 'Partnerships', href: '/partnerships' },
      { label: 'Press & Media', href: '/press' },
      { label: 'Contact Us', href: '/contact' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Help Center', href: '/help' },
      { label: 'FAQs', href: '/faq' },
      { label: 'Contact', href: '/contact' },
      { label: 'Creative Attribution', href: '/legal/attribution' },
    ],
  },
];

export const LEGAL_LINKS: readonly SiteNavLink[] = [
  { label: 'Terms of Use', href: '/legal/terms' },
  { label: 'Privacy Policy', href: '/legal/privacy' },
  { label: 'Cookies', href: '/legal/cookies' },
  { label: 'Intellectual Property', href: '/legal/intellectual-property' },
  { label: 'Attribution', href: '/legal/attribution' },
  { label: 'Community Guidelines', href: '/legal/community-guidelines' },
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
    description: 'Lagos, Nigeria · Atelier Gold',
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
    label: 'Velvet Noir — Look 04',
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
