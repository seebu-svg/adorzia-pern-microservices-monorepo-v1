import { appUrls } from '../utils/env';
import {
  BRAND_COLLABORATIONS,
  BRAND_COLLECTIONS,
  BRAND_DIRECTORY,
  BRANDS_SEEKING_DESIGNERS,
  formatBrandPlace,
  type DirectoryBrand,
} from './brands';
import { getBrandProfile } from './brandProfiles';
import { COLLABORATIONS, type CollaborationRecord } from './collaborations';
import {
  DESIGNER_DIRECTORY,
  DESIGNER_SPECIALISATIONS,
  formatDesignerPlace,
  type DirectoryDesigner,
} from './designers';
import { OPPORTUNITY_DIRECTORY } from './opportunities';
import { getPassportProfile, getSamplePassportId } from './passportProfiles';

const brandsUrl = appUrls.brands;

export const brandJoinHref = `${brandsUrl}/join`;
export const brandSignInHref = `${brandsUrl}/login`;

function requireBrand(slug: string) {
  const brand = getBrandProfile(slug);
  if (!brand) {
    throw new Error(`Missing brand profile for ${slug}`);
  }
  return brand;
}

function requireDesigner(slug: string): DirectoryDesigner {
  const designer = DESIGNER_DIRECTORY.find((item) => item.slug === slug);
  if (!designer) {
    throw new Error(`Unknown designer slug: ${slug}`);
  }
  return designer;
}

function requireCollectionForBrand(brandSlug: string) {
  const collection = BRAND_COLLECTIONS.find(
    (item) => item.brandSlug === brandSlug,
  );
  if (!collection) {
    throw new Error(`Missing collection for brand ${brandSlug}`);
  }
  return collection;
}

function requireSamplePassport() {
  const id = getSamplePassportId();
  const passport = id ? getPassportProfile(id) : null;
  if (!passport) {
    throw new Error('Missing sample Digital Design Passport');
  }
  return passport;
}

const featuredBrand = requireBrand('vela-studio');
const featuredBrandCollection = requireCollectionForBrand(featuredBrand.slug);
const samplePassport = requireSamplePassport();
const brandCityCount = new Set(BRAND_DIRECTORY.map((brand) => brand.city)).size;
const DESIGNER_CITY_COUNT = new Set(
  DESIGNER_DIRECTORY.map((designer) => designer.city),
).size;
const featuredCollaborations = COLLABORATIONS.filter(
  (collaboration) => collaboration.featured,
).slice(0, 4);

function designerDiscoveryCard(slug: string) {
  const designer = requireDesigner(slug);
  return {
    slug: designer.slug,
    name: designer.name,
    href: `/designers/${designer.slug}`,
    mark: designer.mark,
    tone: designer.tone,
    specialisation: designer.specialisation,
    place: formatDesignerPlace(designer),
    tagline: designer.tagline,
    verified: designer.verified,
    collections: designer.collections,
  };
}

/* -------------------------------------------------------------------------- */
/* 01: Hero Section                                                          */
/* -------------------------------------------------------------------------- */

export interface BrandLandingHeroBrandPreview {
  name: string;
  slug: string;
  href: string;
  category: string;
  city: string;
  country: string;
  mark: string;
  tone: string;
  verified: boolean;
  tagline: string;
  foundedYear: number;
  collections: number;
  collaborators: number;
  followers: number;
  seekingFor: string;
  collectionName: string;
  collectionHref: string;
  collectionSeason: string;
}

export interface BrandLandingHero {
  eyebrow: string;
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  note: string;
  destination: string;
  stats: readonly { label: string; value: string }[];
  preview: BrandLandingHeroBrandPreview;
}

export const BRAND_LANDING_HERO: BrandLandingHero = {
  eyebrow: 'Join as Brand',
  title: 'Original Design Talent, On Record.',
  description:
    'Join Adorzia as a brand and work with verified designers: discover talent, commission commercial StyleBoxes, manage creative projects and attribute every finished piece with a Digital Design Passport.',
  primaryLabel: 'Join as Brand',
  primaryHref: brandJoinHref,
  secondaryLabel: 'Brand Sign In',
  secondaryHref: brandSignInHref,
  note: 'Free to join · Registration takes place at brand.adorzia.com',
  destination: 'brand.adorzia.com',
  stats: [
    { label: 'Brands', value: String(BRAND_DIRECTORY.length) },
    { label: 'Designers', value: String(DESIGNER_DIRECTORY.length) },
    { label: 'Cities', value: String(brandCityCount) },
    {
      label: 'Open opportunities',
      value: String(OPPORTUNITY_DIRECTORY.length),
    },
  ],
  preview: {
    name: featuredBrand.name,
    slug: featuredBrand.slug,
    href: `/brands/${featuredBrand.slug}`,
    category: featuredBrand.category,
    city: featuredBrand.city,
    country: featuredBrand.country,
    mark: featuredBrand.mark,
    tone: featuredBrand.tone,
    verified: featuredBrand.verified,
    tagline: featuredBrand.tagline,
    foundedYear: featuredBrand.foundedYear,
    collections: featuredBrand.collections,
    collaborators: featuredBrand.collaborators,
    followers: featuredBrand.followers,
    seekingFor: featuredBrand.seekingFor,
    collectionName: featuredBrandCollection.name,
    collectionHref: `/collections/${featuredBrandCollection.slug}`,
    collectionSeason: featuredBrandCollection.season,
  },
};

/* -------------------------------------------------------------------------- */
/* 02: Brand Benefits                                                        */
/* -------------------------------------------------------------------------- */

export type BrandBenefitKey =
  | 'discovery'
  | 'talent'
  | 'stylebox'
  | 'projects'
  | 'attribution'
  | 'passport'
  | 'qr'
  | 'plans';

export interface BrandBenefit {
  key: BrandBenefitKey;
  number: string;
  title: string;
  description: string;
  href: string;
}

export const BRAND_BENEFITS: readonly BrandBenefit[] = [
  {
    key: 'discovery',
    number: '01',
    title: 'Designer Discovery',
    description:
      'Browse a directory of verified designers with portfolios, credits and recognition on record.',
    href: '#designer-discovery',
  },
  {
    key: 'talent',
    number: '02',
    title: 'Talent Recruitment',
    description:
      'Post what you are looking for and reach designers actively open to collaboration.',
    href: '#talent-recruitment',
  },
  {
    key: 'stylebox',
    number: '03',
    title: 'Commercial StyleBoxes',
    description:
      'Commission creative direction kits that turn a house brief into designer-ready work.',
    href: '#commercial-styleboxes',
  },
  {
    key: 'projects',
    number: '04',
    title: 'Creative Project Management',
    description:
      'Run briefs, milestones and collaborations from one workspace, with every contributor on record.',
    href: '#creative-project-management',
  },
  {
    key: 'attribution',
    number: '05',
    title: 'Collection Attribution',
    description:
      'Every collection and piece carries the designers who made it, confirmed and published.',
    href: '#collection-attribution',
  },
  {
    key: 'passport',
    number: '06',
    title: 'Digital Design Passport Services',
    description:
      'Issue verifiable passports for your pieces: authorship, materials and history in one record.',
    href: '#digital-design-passport-services',
  },
  {
    key: 'qr',
    number: '07',
    title: 'QR Label Integration',
    description:
      'Attach QR-ready labels so customers and partners can verify a piece at a scan.',
    href: '#qr-label-integration',
  },
  {
    key: 'plans',
    number: '08',
    title: 'Brand Plans & Pricing',
    description:
      'Choose the plan that fits your house, from a free launch listing to full studio services.',
    href: '#brand-plans-pricing',
  },
];

/* -------------------------------------------------------------------------- */
/* 03: Designer Discovery                                                    */
/* -------------------------------------------------------------------------- */

export interface BrandDesignerCard {
  slug: string;
  name: string;
  href: string;
  mark: string;
  tone: string;
  specialisation: string;
  place: string;
  tagline: string;
  verified: boolean;
  collections: number;
}

export interface DesignerDiscovery {
  description: string;
  stats: readonly { label: string; value: string }[];
  designers: readonly BrandDesignerCard[];
  highlights: readonly string[];
  note: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export const DESIGNER_DISCOVERY: DesignerDiscovery = {
  description:
    'Adorzia keeps every designer on record: their specialisation, city, portfolio, verified credits and recognition. Discover the voices behind the work before you ever send a brief.',
  stats: [
    { label: 'Designers', value: String(DESIGNER_DIRECTORY.length) },
    { label: 'Cities', value: String(DESIGNER_CITY_COUNT) },
    {
      label: 'Specialisations',
      value: String(DESIGNER_SPECIALISATIONS.length),
    },
    {
      label: 'Verified designers',
      value: String(
        DESIGNER_DIRECTORY.filter((designer) => designer.verified).length,
      ),
    },
  ],
  designers: [
    designerDiscoveryCard('amara-okafor'),
    designerDiscoveryCard('kofi-mensah'),
    designerDiscoveryCard('nia-adeyemi'),
    designerDiscoveryCard('hana-kobayashi'),
  ],
  highlights: [
    'Public profiles with portfolio, timeline and recognition',
    'Verified design credits and Digital Design Passports',
    'Specialisation, city and experience at a glance',
    'Emerging talent and established voices in one directory',
  ],
  note: 'Every profile is a permanent public record that grows with the designer’s work.',
  primaryLabel: 'Browse Designers',
  primaryHref: '/designers',
  secondaryLabel: 'Meet Emerging Talent',
  secondaryHref: '/designers/emerging-talent',
};

/* -------------------------------------------------------------------------- */
/* 04: Talent Recruitment                                                    */
/* -------------------------------------------------------------------------- */

export interface BrandRecruitmentCard {
  name: string;
  slug: string;
  href: string;
  mark: string;
  tone: string;
  category: string;
  place: string;
  verified: boolean;
  collections: number;
  collaborators: number;
  seekingFor: string;
}

function recruitmentCard(brand: DirectoryBrand): BrandRecruitmentCard {
  return {
    name: brand.name,
    slug: brand.slug,
    href: `/brands/${brand.slug}`,
    mark: brand.mark,
    tone: brand.tone,
    category: brand.category,
    place: formatBrandPlace(brand),
    verified: brand.verified,
    collections: brand.collections,
    collaborators: brand.collaborators,
    seekingFor: brand.seekingFor,
  };
}

export interface TalentRecruitment {
  description: string;
  brands: readonly BrandRecruitmentCard[];
  highlights: readonly string[];
  note: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export const TALENT_RECRUITMENT: TalentRecruitment = {
  description:
    'Houses on Adorzia publish exactly what they are looking for, from handloom weavers and embroidery artists to capsule designers, so the right talent finds the right brief.',
  brands: BRANDS_SEEKING_DESIGNERS.map(recruitmentCard),
  highlights: [
    'State what your house is seeking, in your own words',
    'Reach designers across every specialisation and city',
    'Shortlist and invite collaborators from Adorzia Studio',
    'Verified designer profiles with credits and passports',
  ],
  note: 'Recruitment conversations and shortlists are managed inside Adorzia Studio.',
  primaryLabel: 'Browse All Brands',
  primaryHref: '/brands',
  secondaryLabel: 'Join as Brand',
  secondaryHref: brandJoinHref,
};

/* -------------------------------------------------------------------------- */
/* 05: Commercial StyleBoxes                                                 */
/* -------------------------------------------------------------------------- */

export interface CommercialStyleBoxes {
  description: string;
  definition: string;
  items: readonly { number: string; title: string; description: string }[];
  steps: readonly { number: string; title: string; description: string }[];
  note: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export const COMMERCIAL_STYLEBOXES: CommercialStyleBoxes = {
  description:
    'A commercial StyleBox turns your house brief into a creative direction kit designers can answer in their own hand: theme, palette, materials and references, packaged for commission.',
  definition:
    'A commercial StyleBox is commissioned by your house: a theme, palette, material direction and reference board, published for designers to interpret, with rights and credit terms agreed up front.',
  items: [
    {
      number: '01',
      title: 'Brief & direction',
      description:
        'The story, silhouette cues and commercial goal your collection needs to meet.',
    },
    {
      number: '02',
      title: 'Palette & materials',
      description:
        'Colour direction, fabric suggestions and finish notes from your studio.',
    },
    {
      number: '03',
      title: 'Reference board',
      description:
        'Mood imagery, craft references and archive details gathered for the brief.',
    },
    {
      number: '04',
      title: 'Rights & credit terms',
      description:
        'Usage, licensing and designer credit agreed before work begins.',
    },
  ],
  steps: [
    {
      number: '01',
      title: 'Commission a StyleBox',
      description:
        'Package your brief inside Adorzia Studio and publish it to the designer community.',
    },
    {
      number: '02',
      title: 'Review responses',
      description:
        'Compare designer interpretations side by side, with portfolios and credits on record.',
    },
    {
      number: '03',
      title: 'Select & credit',
      description:
        'Commission the outcome you choose, with the designer and brief credited on publication.',
    },
  ],
  note: 'StyleBoxes can also run as open challenges through Styleathon.',
  primaryLabel: 'Explore StyleBoxes',
  primaryHref: '/styleboxes',
  secondaryLabel: 'Browse Brands',
  secondaryHref: '/brands',
};

/* -------------------------------------------------------------------------- */
/* 06: Creative Project Management                                           */
/* -------------------------------------------------------------------------- */

export interface BrandProjectPreview {
  slug: string;
  href: string;
  title: string;
  kind: string;
  year: string;
  season: string;
  focus: string;
  description: string;
  outcome: string;
  location: string;
  brandName: string;
  brandHref: string;
  brandRole: string;
  designerName: string;
  designerHref: string;
  designerRole: string;
}

function projectPreview(
  collaboration: CollaborationRecord,
): BrandProjectPreview {
  return {
    slug: collaboration.slug,
    href: `/collaborations/${collaboration.slug}`,
    title: collaboration.title,
    kind: collaboration.kind,
    year: collaboration.year,
    season: collaboration.season,
    focus: collaboration.focus,
    description: collaboration.description,
    outcome: collaboration.outcome,
    location: collaboration.location,
    brandName: collaboration.brand.name,
    brandHref: collaboration.brand.href,
    brandRole: collaboration.brand.role,
    designerName: collaboration.designer.name,
    designerHref: collaboration.designer.href,
    designerRole: collaboration.designer.role,
  };
}

export interface CreativeProjectManagement {
  description: string;
  projects: readonly BrandProjectPreview[];
  features: readonly { title: string; description: string }[];
  note: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export const CREATIVE_PROJECT_MANAGEMENT: CreativeProjectManagement = {
  description:
    'From first brief to published collection, Adorzia keeps the collaboration in one workspace: milestones, files, approvals and every named contributor on record.',
  projects: featuredCollaborations.map(projectPreview),
  features: [
    {
      title: 'Brief to delivery in one place',
      description:
        'Briefs, milestones, files and approvals live together instead of across inboxes.',
    },
    {
      title: 'Named contributors & roles',
      description:
        'Brand and designer teams are recorded with the roles they played on the project.',
    },
    {
      title: 'Approvals with history',
      description:
        'Every round of feedback and sign-off is dated, so the record never drifts.',
    },
    {
      title: 'Outcome archived with credits',
      description:
        'Finished work is published with its collection, credits and passport attached.',
    },
  ],
  note: 'Project workspaces are available inside Adorzia Studio once your brand joins.',
  primaryLabel: 'Explore Collaborations',
  primaryHref: '/collaborations',
  secondaryLabel: 'Join as Brand',
  secondaryHref: brandJoinHref,
};

/* -------------------------------------------------------------------------- */
/* 07: Collection Attribution                                                */
/* -------------------------------------------------------------------------- */

export interface BrandAttributionPreview {
  title: string;
  slug: string;
  brand: string;
  brandHref: string;
  designer: string;
  designerHref: string;
  year: string;
  description: string;
  tone: string;
}

export interface CollectionAttribution {
  description: string;
  collaborations: readonly BrandAttributionPreview[];
  features: readonly { title: string; description: string }[];
  note: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export const COLLECTION_ATTRIBUTION: CollectionAttribution = {
  description:
    'When your collection ships, the people who made it ship with it. Adorzia records every designer credit against the collection and publishes it beside the work.',
  collaborations: BRAND_COLLABORATIONS.map((collaboration) => ({
    title: collaboration.title,
    slug: collaboration.slug,
    brand: collaboration.brand,
    brandHref: `/brands/${collaboration.brandSlug}`,
    designer: collaboration.designer,
    designerHref: `/designers/${collaboration.designerSlug}`,
    year: collaboration.year,
    description: collaboration.description,
    tone: collaboration.tone,
  })),
  features: [
    {
      title: 'Every piece credited',
      description:
        'Lead designers, co-designers and specialists recorded against each collection.',
    },
    {
      title: 'Brand and designer on record',
      description:
        'Both houses named on the collection page, with links to their public profiles.',
    },
    {
      title: 'Verified against the work',
      description:
        'Credits confirmed by the Adorzia attribution team before publication.',
    },
    {
      title: 'Attribution travels with the passport',
      description:
        'The same credits appear on the Digital Design Passport for every piece.',
    },
  ],
  note: 'Attribution records are permanent and publicly visible beside every collection.',
  primaryLabel: 'Explore Collections',
  primaryHref: '/collections',
  secondaryLabel: 'See Design Passports',
  secondaryHref: '/design-passport',
};

/* -------------------------------------------------------------------------- */
/* 08: Digital Design Passport Services                                      */
/* -------------------------------------------------------------------------- */

export interface BrandPassportPreview {
  id: string;
  piece: string;
  pieceType: string;
  status: string;
  issued: string;
  houseName: string;
  leadDesignerName: string;
  collectionName: string;
  verifyHref: string;
  creationHref: string | null;
}

export interface DigitalDesignPassportServices {
  description: string;
  passport: BrandPassportPreview;
  services: readonly { title: string; description: string }[];
  note: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export const DIGITAL_DESIGN_PASSPORT_SERVICES: DigitalDesignPassportServices = {
  description:
    'Issue a Digital Design Passport for every finished piece: a verifiable record of authorship, materials and attribution history that customers, partners and resale buyers can check.',
  passport: {
    id: samplePassport.id,
    piece: samplePassport.piece,
    pieceType: samplePassport.pieceType,
    status: samplePassport.status,
    issued: samplePassport.issued,
    houseName: samplePassport.house.name,
    leadDesignerName: samplePassport.leadDesigner.name,
    collectionName: samplePassport.collection.name,
    verifyHref: samplePassport.verifyHref,
    creationHref: samplePassport.creationHref,
  },
  services: [
    {
      title: 'Issue passports for your collections',
      description:
        'Every published piece can carry its own verifiable passport record.',
    },
    {
      title: 'Credits confirmed by the attribution team',
      description:
        'Authorship and contributor credits are checked before a passport is issued.',
    },
    {
      title: 'Public verification for customers',
      description:
        'Anyone can check a passport through the public verification page.',
    },
    {
      title: 'QR-ready passport links',
      description:
        'Each passport link is QR-ready, so labels and care cards can point straight to the record.',
    },
  ],
  note: 'Passports are issued at publication and remain valid for the life of the piece.',
  primaryLabel: 'Explore Design Passports',
  primaryHref: '/design-passport',
  secondaryLabel: 'Verify a Design',
  secondaryHref: '/verify',
};

/* -------------------------------------------------------------------------- */
/* 09: QR Label Integration                                                  */
/* -------------------------------------------------------------------------- */

export interface QrLabelIntegration {
  description: string;
  features: readonly { title: string; description: string }[];
  steps: readonly { number: string; title: string; description: string }[];
  examplePassportId: string;
  exampleVerifyHref: string;
  note: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export const QR_LABEL_INTEGRATION: QrLabelIntegration = {
  description:
    'Attach a QR-ready label to each piece and let a scan open its Digital Design Passport: proof of origin for customers, traceability for resale and repair.',
  features: [
    {
      title: 'QR on care & hang labels',
      description:
        'Print the passport link into your existing label artwork: no new packaging required.',
    },
    {
      title: 'Scans open the passport',
      description:
        'One scan shows authorship, materials, techniques and attribution history.',
    },
    {
      title: 'Proof of origin at retail',
      description:
        'Customers can verify a piece before they buy, in store or online.',
    },
    {
      title: 'Traceability after sale',
      description:
        'Resale, repair and archival teams can trace every record attached to the piece.',
    },
  ],
  steps: [
    {
      number: '01',
      title: 'Generate the label QR',
      description:
        'Each passport produces a QR-ready link for your production team.',
    },
    {
      number: '02',
      title: 'Attach at production',
      description:
        'Add the QR to care labels, hang tags or authenticity cards.',
    },
    {
      number: '03',
      title: 'Customers scan to verify',
      description:
        'Every scan opens the public passport record: no app required.',
    },
  ],
  examplePassportId: samplePassport.id,
  exampleVerifyHref: samplePassport.verifyHref,
  note: 'QR labels are produced through Adorzia Studio alongside your passport records.',
  primaryLabel: 'Explore Design Passports',
  primaryHref: '/design-passport',
  secondaryLabel: 'Verify a Design',
  secondaryHref: '/verify',
};

/* -------------------------------------------------------------------------- */
/* 10: Brand Plans & Pricing                                                 */
/* -------------------------------------------------------------------------- */

export interface BrandPlan {
  id: string;
  name: string;
  audience: string;
  price: string;
  description: string;
  features: readonly string[];
  ctaLabel: string;
  ctaHref: string;
  highlighted: boolean;
}

export interface BrandPlansPricing {
  description: string;
  plans: readonly BrandPlan[];
  note: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export const BRAND_PLANS_PRICING: BrandPlansPricing = {
  description:
    'Every house starts free. Grow into studio services, including commercial StyleBoxes, project workspaces and passport services, as your collaboration programme grows.',
  plans: [
    {
      id: 'launch',
      name: 'Launch',
      audience: 'For emerging labels',
      price: 'Free',
      description:
        'Establish your house on Adorzia and start discovering designer talent.',
      features: [
        'Brand profile and public listings',
        'Designer discovery & recruitment',
        '1 active StyleBox at a time',
        'Collection attribution on published work',
      ],
      ctaLabel: 'Start Free',
      ctaHref: brandJoinHref,
      highlighted: false,
    },
    {
      id: 'studio',
      name: 'Studio',
      audience: 'For established houses',
      price: 'From €250 / month',
      description:
        'Run a full collaboration programme with commercial briefs and project tools.',
      features: [
        'Everything in Launch',
        'Unlimited commercial StyleBoxes',
        'Creative project workspaces',
        'Digital Design Passport services',
        'QR label production support',
      ],
      ctaLabel: 'Join as Brand',
      ctaHref: brandJoinHref,
      highlighted: true,
    },
    {
      id: 'house',
      name: 'House',
      audience: 'For couture & global houses',
      price: 'Custom pricing',
      description:
        'Dedicated partnership support for houses running constant creative programmes.',
      features: [
        'Everything in Studio',
        'Dedicated partnership manager',
        'Styleathon & Spotlight participation',
        'Archival attribution support',
        'Custom integration options',
      ],
      ctaLabel: 'Talk to Adorzia',
      ctaHref: '/contact',
      highlighted: false,
    },
  ],
  note: 'Every plan includes attribution, verification and QR-ready passport links.',
  primaryLabel: 'Join as Brand',
  primaryHref: brandJoinHref,
  secondaryLabel: 'Browse Brands',
  secondaryHref: '/brands',
};

/* -------------------------------------------------------------------------- */
/* 11: How It Works                                                          */
/* -------------------------------------------------------------------------- */

export interface BrandHowItWorks {
  description: string;
  steps: readonly { number: string; title: string; description: string }[];
  checklist: readonly string[];
  note: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export const BRAND_HOW_IT_WORKS: BrandHowItWorks = {
  description:
    'From registration to published collection, the path is clear. Set up your house, find your designers and let Adorzia keep the record of everything you make together.',
  steps: [
    {
      number: '01',
      title: 'Register your house',
      description:
        'Create your brand identity at brand.adorzia.com in a few minutes.',
    },
    {
      number: '02',
      title: 'Build your brand profile',
      description:
        'Publish your story, collections and what your house is seeking in designers.',
    },
    {
      number: '03',
      title: 'Discover & commission',
      description:
        'Browse designer profiles, commission commercial StyleBoxes and run projects.',
    },
    {
      number: '04',
      title: 'Publish, attribute & verify',
      description:
        'Ship collections with credited designers, Digital Design Passports and QR labels.',
    },
  ],
  checklist: [
    'Free to join at brand.adorzia.com',
    'No minimum collection size to start',
    'Manage everything from one Adorzia Studio workspace',
    'Your brand profile stays part of Adorzia.com',
  ],
  note: 'You can start with a single collaboration and grow from there.',
  primaryLabel: 'Join as Brand',
  primaryHref: brandJoinHref,
  secondaryLabel: 'Brand Sign In',
  secondaryHref: brandSignInHref,
};

/* -------------------------------------------------------------------------- */
/* 12: FAQs                                                                  */
/* -------------------------------------------------------------------------- */

export interface BrandFaq {
  id: string;
  question: string;
  answer: string;
}

export interface BrandFaqs {
  description: string;
  items: readonly BrandFaq[];
  helpLabel: string;
  helpHref: string;
  contactLabel: string;
  contactHref: string;
}

export const BRAND_FAQS: BrandFaqs = {
  description:
    'Everything brands ask before joining Adorzia, from registration and costs to discovery, StyleBoxes, attribution and passports.',
  items: [
    {
      id: 'join-free',
      question: 'Is joining Adorzia free for brands?',
      answer:
        'Yes. The Launch plan is free and includes your brand profile, designer discovery and collection attribution. Paid studio services start when you need commercial StyleBoxes and project workspaces.',
    },
    {
      id: 'where-register',
      question: 'Where do I register as a brand?',
      answer:
        'Registration and sign-in take place at brand.adorzia.com. Use Join as Brand to create your house account, or Brand Sign In if you already have an Adorzia Studio profile.',
    },
    {
      id: 'designer-discovery',
      question: 'How does designer discovery work?',
      answer:
        'Every designer on Adorzia keeps a public profile with portfolio, verified credits and recognition. You can browse by specialisation, city and experience before inviting anyone to collaborate.',
    },
    {
      id: 'talent-recruitment',
      question: 'How do I recruit designers?',
      answer:
        'State what your house is seeking on your brand profile, then reach designers actively open to collaboration. Shortlists and invitations are managed inside Adorzia Studio.',
    },
    {
      id: 'styleboxes',
      question: 'What is a commercial StyleBox?',
      answer:
        'A commercial StyleBox is a brief commissioned by your house: theme, palette, material direction and references, published for designers to interpret, with rights and credit terms agreed up front.',
    },
    {
      id: 'projects',
      question: 'How are creative projects managed?',
      answer:
        'Briefs, milestones, files, approvals and named contributors live together in one Adorzia Studio workspace, and the outcome is archived with its credits when the collection publishes.',
    },
    {
      id: 'attribution',
      question: 'How is collection attribution handled?',
      answer:
        'Designer credits are recorded against every collection and piece, confirmed by the Adorzia attribution team, and published beside the work with links to both public profiles.',
    },
    {
      id: 'passport-qr',
      question: 'What do Digital Design Passport services include?',
      answer:
        'Every finished piece can carry a verifiable passport: authorship, materials, techniques and attribution history. Passports are QR-ready, so care labels and authenticity cards can point customers straight to the record.',
    },
  ],
  helpLabel: 'Visit the Help Centre',
  helpHref: '/help',
  contactLabel: 'Contact Adorzia',
  contactHref: '/contact',
};

/* -------------------------------------------------------------------------- */
/* 13: Join as Brand                                                         */
/* -------------------------------------------------------------------------- */

export interface JoinAsBrandCta {
  eyebrow: string;
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  highlights: readonly string[];
  destination: string;
  note: string;
}

export const JOIN_AS_BRAND_CTA: JoinAsBrandCta = {
  eyebrow: 'Your Next Collaboration',
  title: 'Join as Brand',
  description:
    'Create your free brand identity at brand.adorzia.com and start working with verified designers: discovery, StyleBoxes, projects, attribution and passports in one ecosystem.',
  primaryLabel: 'Join as Brand',
  primaryHref: brandJoinHref,
  secondaryLabel: 'Explore Designers',
  secondaryHref: '/designers',
  highlights: [
    'Free to join: establish your house in minutes',
    'A permanent public profile and collection record',
    'Commercial StyleBoxes and creative project workspaces',
    'Collection attribution, Digital Design Passports and QR labels',
  ],
  destination: 'brand.adorzia.com',
  note: 'Registration destination: brand.adorzia.com',
};

/* -------------------------------------------------------------------------- */
/* 14: Brand Sign In                                                         */
/* -------------------------------------------------------------------------- */

export interface BrandSignInSection {
  eyebrow: string;
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  highlights: readonly string[];
  destination: string;
  note: string;
}

export const BRAND_SIGN_IN: BrandSignInSection = {
  eyebrow: 'Welcome Back',
  title: 'Brand Sign In',
  description:
    'Already have an Adorzia brand identity? Sign in to Adorzia Studio to manage your house, run collaborations and keep attribution and passports up to date.',
  primaryLabel: 'Brand Sign In',
  primaryHref: brandSignInHref,
  secondaryLabel: 'Explore Brands',
  secondaryHref: '/brands',
  highlights: [
    'Manage your brand profile and listings',
    'Run StyleBoxes and creative projects',
    'Track collaborations and attribution records',
    'Keep Digital Design Passports and QR labels current',
  ],
  destination: 'brand.adorzia.com',
  note: 'Sign in destination: brand.adorzia.com/login',
};
