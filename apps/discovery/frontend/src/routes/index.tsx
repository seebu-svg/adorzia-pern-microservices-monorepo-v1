import { AppShell } from '../layouts/AppShell';
import { AwardsRecognitionPage } from '../pages/AwardsRecognitionPage';
import { BrandsPage } from '../pages/BrandsPage';
import { BrandLandingPage } from '../pages/BrandLandingPage';
import { BrandProfilePage } from '../pages/BrandProfilePage';
import { CollectionProfilePage } from '../pages/CollectionProfilePage';
import { CollectionsPage } from '../pages/CollectionsPage';
import { CollaborationProfilePage } from '../pages/CollaborationProfilePage';
import { CollaborationsPage } from '../pages/CollaborationsPage';
import { CreationProfilePage } from '../pages/CreationProfilePage';
import { DesignPassportPage } from '../pages/DesignPassportPage';
import { DesignerLandingPage } from '../pages/DesignerLandingPage';
import { DesignerOfTheMonthPage } from '../pages/DesignerOfTheMonthPage';
import { DesignerProfilePage } from '../pages/DesignerProfilePage';
import { DesignersPage } from '../pages/DesignersPage';
import { EditorialPage } from '../pages/EditorialPage';
import { EmergingTalentPage } from '../pages/EmergingTalentPage';
import { LandingPage } from '../pages/LandingPage';
import { OpportunityDetailPage } from '../pages/OpportunityDetailPage';
import { OpportunitiesPage } from '../pages/OpportunitiesPage';
import { SearchResultsPage } from '../pages/SearchResultsPage';
import { SpotlightPage } from '../pages/SpotlightPage';
import { StyleathonShowcasePage } from '../pages/StyleathonShowcasePage';
import { VerifyDesignPage } from '../pages/VerifyDesignPage';
import { appUrls, env } from '../utils/env';

const studio = appUrls.studio;
const brand = appUrls.brands;
const styleathon = env.VITE_STYLEATHON_URL;

const sections: Record<
  string,
  { eyebrow: string; title: string; intro: string; links: string[] }
> = {
  designers: {
    eyebrow: 'The people behind the work',
    title: 'Meet the designers shaping what comes next.',
    intro:
      'Explore independent visionaries, emerging voices and verified creative portfolios from across the fashion world.',
    links: ['Featured designers', 'Emerging designers', 'Browse all designers'],
  },
  brands: {
    eyebrow: 'Labels with a point of view',
    title: 'Find your next creative connection.',
    intro:
      'Discover established houses and rising labels, their collections and the contributors who bring them to life.',
    links: ['Featured brands', 'Emerging brands', 'Browse all brands'],
  },
  collections: {
    eyebrow: 'Ideas, made tangible',
    title: 'A closer look at the work.',
    intro:
      'Explore collections, individual creations and the verified design credits behind every piece.',
    links: [
      'Featured collections',
      'Latest collections',
      'Digital design passports',
    ],
  },
  collaborations: {
    eyebrow: 'Made together',
    title: 'Creative partnerships worth knowing.',
    intro:
      'See what happens when a brand and a designer build something with a shared point of view.',
    links: [
      'Featured collaborations',
      'Open opportunities',
      'Freelance projects',
    ],
  },
  spotlight: {
    eyebrow: 'Adorzia Spotlight',
    title: 'A platform for the next generation.',
    intro:
      'Meet standout talent, explore the current edition and celebrate work selected by the Adorzia community.',
    links: ['Current edition', 'Featured talent', 'Guidelines & eligibility'],
  },
  editorial: {
    eyebrow: 'The Adorzia journal',
    title: 'Fashion, craft and the people moving it forward.',
    intro:
      'Stories, interviews and perspectives from across a changing creative industry.',
    links: ['Designer stories', 'Interviews', 'Industry insights'],
  },
};

const titles: Record<string, string> = {
  about: 'About Adorzia',
  vision: 'Our vision',
  'how-it-works': 'How Adorzia works',
  'design-passport': 'Digital Design Passport',
  verify: 'Verify a design',
  stylebox: 'StyleBox Standard',
  partnerships: 'Partnerships',
  press: 'Press & media',
  contact: 'Contact',
  help: 'Help center',
  faq: 'Frequently asked questions',
  join: 'Join Adorzia',
  opportunities: 'Open opportunities',
  search: 'Search Adorzia',
  'fashion-films': 'Fashion films & behind the scenes',
  'report-attribution': 'Report an attribution issue',
};

function humanize(value: string) {
  return decodeURIComponent(value)
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function SectionPage({ path }: { path: string }) {
  const parts = path.split('/').filter(Boolean);
  const section = sections[parts[0] ?? ''];
  const title = titles[parts[0] ?? ''] ?? humanize(parts.at(-1) ?? 'Adorzia');
  const heading = parts.length > 1 ? title : (section?.title ?? title);
  const intro =
    section?.intro ??
    'Adorzia is a public home for fashion discovery, creative recognition and verified design attribution.';
  return (
    <AppShell>
      <div className="mx-auto max-w-6xl py-12 sm:py-20">
        <p className="eyebrow">{section?.eyebrow ?? 'Discover Adorzia'}</p>
        <h1 className="editorial-heading mt-4 max-w-4xl text-5xl leading-[1.02] sm:text-7xl">
          {heading}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-600">
          {intro}
        </p>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(
            section?.links ?? [
              'Discover designers',
              'Explore collections',
              'Read the journal',
            ]
          ).map((item, index) => (
            <a
              key={item}
              href={`/${parts[0]}/${item.toLowerCase().replaceAll(' ', '-').replace('&', 'and')}`}
              className="group flex min-h-44 flex-col justify-between rounded-xl border border-stone-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#c6a76d] hover:shadow-lg"
            >
              <span className="text-xs uppercase tracking-[.18em] text-stone-400">
                0{index + 1}
              </span>
              <span className="flex items-center justify-between font-medium">
                {item}
              </span>
            </a>
          ))}
        </div>
        <div className="mt-16 rounded-2xl bg-[#1c1c1c] p-8 text-white sm:p-12">
          <p className="eyebrow text-[#c6a76d]">Your next chapter</p>
          <h2 className="editorial-heading mt-3 text-4xl">
            Bring your work into view.
          </h2>
          <p className="mt-3 max-w-xl text-white/65">
            Create your public presence and connect with the wider fashion
            community.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="cta-light" href={`${studio}/join`}>
              Join as a designer
            </a>
            <a className="cta-outline" href={`${brand}/join`}>
              Join as a brand
            </a>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function NotFound() {
  return <SectionPage path="/" />;
}

export function AppRoutes() {
  const path =
    typeof window === 'undefined'
      ? '/'
      : window.location.pathname.replace(/\/$/, '') || '/';
  if (path === '/') return <LandingPage />;
  if (path === '/search') return <SearchResultsPage />;
  if (path === '/editorial') return <EditorialPage />;
  if (path === '/designers') return <DesignersPage />;
  if (path === '/brands') return <BrandsPage />;
  if (path === '/collections') return <CollectionsPage />;
  if (path === '/collaborations' || path === '/collaborations/featured')
    return <CollaborationsPage />;
  if (path === '/opportunities') return <OpportunitiesPage />;
  if (path === '/opportunities/apply') {
    window.location.replace(`${studio}/opportunities`);
    return null;
  }
  if (path.startsWith('/opportunities/')) {
    const slug = path.slice('/opportunities/'.length);
    if (slug && !slug.includes('/')) {
      return <OpportunityDetailPage slug={decodeURIComponent(slug)} />;
    }
  }
  if (path === '/spotlight' || path === '/spotlight/current') {
    return <SpotlightPage />;
  }
  if (
    path === '/spotlight/designer-of-the-month' ||
    path === '/spotlight/designer'
  ) {
    return <DesignerOfTheMonthPage />;
  }
  if (
    path === '/spotlight/awards' ||
    path === '/spotlight/recognition' ||
    path === '/awards'
  ) {
    return <AwardsRecognitionPage />;
  }
  if (
    path === '/spotlight/styleathon' ||
    path === '/spotlight/styleathon-showcase'
  ) {
    return <StyleathonShowcasePage />;
  }
  if (path.startsWith('/collaborations/')) {
    const slug = path.slice('/collaborations/'.length);
    if (slug && !slug.includes('/')) {
      return <CollaborationProfilePage slug={decodeURIComponent(slug)} />;
    }
  }
  if (path.startsWith('/design-passport/') || path.startsWith('/passport/')) {
    const prefix = path.startsWith('/passport/')
      ? '/passport/'
      : '/design-passport/';
    const passportId = path.slice(prefix.length);
    if (passportId && !passportId.includes('/')) {
      return <DesignPassportPage passportId={decodeURIComponent(passportId)} />;
    }
  }
  if (path.startsWith('/collections/')) {
    const segments = path
      .slice('/collections/'.length)
      .split('/')
      .filter(Boolean);
    if (segments.length === 1 && segments[0]) {
      return <CollectionProfilePage slug={decodeURIComponent(segments[0])} />;
    }
    if (segments.length === 2 && segments[0] && segments[1]) {
      return (
        <CreationProfilePage
          collectionSlug={decodeURIComponent(segments[0])}
          creationSlug={decodeURIComponent(segments[1])}
        />
      );
    }
  }
  if (path.startsWith('/brands/')) {
    const slug = path.slice('/brands/'.length);
    if (slug && !slug.includes('/')) {
      return <BrandProfilePage slug={decodeURIComponent(slug)} />;
    }
  }
  if (
    path === '/designers/emerging-talent' ||
    path === '/designers/emerging' ||
    path === '/emerging-talent'
  ) {
    return <EmergingTalentPage />;
  }
  if (path.startsWith('/designers/')) {
    const username = path.slice('/designers/'.length);
    if (
      username &&
      !username.includes('/') &&
      username !== 'emerging' &&
      username !== 'emerging-talent'
    ) {
      return <DesignerProfilePage username={decodeURIComponent(username)} />;
    }
  }
  if (path === '/join/designer') return <DesignerLandingPage />;
  if (path === '/join/brand') return <BrandLandingPage />;
  if (path === '/join') return <SectionPage path="/join" />;
  if (path.startsWith('/legal/')) return <SectionPage path={path} />;
  if (path === '/verify' || path === '/verify-design')
    return <VerifyDesignPage />;
  if (path === '/faqs') return <SectionPage path="/faq" />;
  if (path === '/styleboxes') return <SectionPage path="/stylebox" />;
  if (path === '/studio') {
    window.location.replace(`${studio}/login`);
    return null;
  }
  if (path === '/brand-portal') {
    window.location.replace(`${brand}/login`);
    return null;
  }
  if (path === '/styleathon' || path.startsWith('/styleathon/')) {
    if (styleathon) {
      const suffix = path.slice('/styleathon'.length);
      window.location.replace(`${styleathon}${suffix}`);
      return null;
    }
    return <SectionPage path={path} />;
  }
  const firstSegment = path.slice(1).split('/')[0] ?? '';
  if (sections[firstSegment]) return <SectionPage path={path} />;
  if (titles[firstSegment]) return <SectionPage path={path} />;
  if (
    /^\/(designs|passport)\//.test(path) ||
    /^\/(designers|brands|collections|collaborations|opportunities|editorial)\//.test(
      path,
    )
  )
    return <SectionPage path={path} />;
  return <NotFound />;
}
