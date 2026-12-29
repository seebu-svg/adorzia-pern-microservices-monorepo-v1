import { appUrls } from '../utils/env';
import {
  AWARD_CATEGORIES,
  FEATURED_AWARDS,
  RECOGNITION_ARCHIVE,
  RECOGNIZED_DESIGNERS,
  type FeaturedAward,
} from './awardsRecognition';
import { COLLECTION_DIRECTORY } from './collections';
import { getCreationProfile } from './creationProfiles';
import { getDesignerProfile } from './designerProfiles';
import {
  DESIGNER_DIRECTORY,
  formatDesignerPlace,
  type DirectoryDesigner,
} from './designers';
import { STYLEATHON_STEPS, styleathonHref } from './landing';
import {
  OPPORTUNITY_DIRECTORY,
  OPPORTUNITY_TYPES,
  OPPORTUNITY_TYPE_DESCRIPTIONS,
  opportunityTypeHref,
  type OpportunityType,
} from './opportunities';
import { getPassportProfile, getSamplePassportId } from './passportProfiles';
import {
  FEATURED_STYLEATHON_CHALLENGES,
  type StyleathonChallenge,
} from './spotlight';

const studioUrl = appUrls.studio;

export const designerJoinHref = `${studioUrl}/join`;
export const designerSignInHref = `${studioUrl}/login`;

function requireDesigner(slug: string): DirectoryDesigner {
  const designer = DESIGNER_DIRECTORY.find((item) => item.slug === slug);
  if (!designer) {
    throw new Error(`Unknown designer slug: ${slug}`);
  }
  return designer;
}

function requireProfile(slug: string) {
  const profile = getDesignerProfile(slug);
  if (!profile) {
    throw new Error(`Missing designer profile for ${slug}`);
  }
  return profile;
}

function requireCreation(collectionSlug: string, creationSlug: string) {
  const creation = getCreationProfile(collectionSlug, creationSlug);
  if (!creation) {
    throw new Error(`Unknown creation: ${collectionSlug}/${creationSlug}`);
  }
  return creation;
}

function requireCollectionFor(houseSlug: string) {
  const collection = COLLECTION_DIRECTORY.find(
    (item) => item.houseSlug === houseSlug,
  );
  if (!collection) {
    throw new Error(`Missing collection for ${houseSlug}`);
  }
  return collection;
}

function requireOpportunityByType(type: OpportunityType) {
  const opportunity = OPPORTUNITY_DIRECTORY.find((item) => item.type === type);
  if (!opportunity) {
    throw new Error(`Missing opportunity of type: ${type}`);
  }
  return opportunity;
}

export interface DesignerBenefitCard {
  title: string;
  description: string;
}

/* -------------------------------------------------------------------------- */
/* 01: Hero Section                                                          */
/* -------------------------------------------------------------------------- */

export interface DesignerLandingHeroPreview {
  name: string;
  slug: string;
  href: string;
  specialisation: string;
  city: string;
  country: string;
  mark: string;
  tone: string;
  verified: boolean;
  tagline: string;
  portfolioCount: number;
  publishedCollections: number;
  creditCount: number;
  passportCount: number;
  joinedYear: number;
  collectionName: string;
  collectionHref: string;
  collectionSeason: string;
}

export interface DesignerLandingHero {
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
  preview: DesignerLandingHeroPreview;
}

const featuredProfile = requireProfile('amara-okafor');
const featuredCollection = requireCollectionFor(featuredProfile.slug);
const designerCityCount = new Set(
  DESIGNER_DIRECTORY.map((designer) => designer.city),
).size;
const verifiedDesignerCount = DESIGNER_DIRECTORY.filter(
  (designer) => designer.verified,
).length;

export const DESIGNER_LANDING_HERO: DesignerLandingHero = {
  eyebrow: 'Join as Designer',
  title: 'Your Work Deserves Its Own Name.',
  description:
    'Join Adorzia as a designer and build a professional identity that grows with every piece: a permanent profile, a showcase portfolio, verified design credits and a Digital Design Passport to call your own.',
  primaryLabel: 'Join as Designer',
  primaryHref: designerJoinHref,
  secondaryLabel: 'Designer Sign In',
  secondaryHref: designerSignInHref,
  note: 'Free to join · Registration takes place at studio.adorzia.com',
  destination: 'studio.adorzia.com',
  stats: [
    { label: 'Designers', value: String(DESIGNER_DIRECTORY.length) },
    { label: 'Verified', value: String(verifiedDesignerCount) },
    { label: 'Cities', value: String(designerCityCount) },
    {
      label: 'Open opportunities',
      value: String(OPPORTUNITY_DIRECTORY.length),
    },
  ],
  preview: {
    name: featuredProfile.name,
    slug: featuredProfile.slug,
    href: `/designers/${featuredProfile.slug}`,
    specialisation: featuredProfile.specialisation,
    city: featuredProfile.city,
    country: featuredProfile.country,
    mark: featuredProfile.mark,
    tone: featuredProfile.tone,
    verified: featuredProfile.verified,
    tagline: featuredProfile.tagline,
    portfolioCount: featuredProfile.portfolio.length,
    publishedCollections: featuredProfile.publishedCollections.length,
    creditCount: featuredProfile.credits.length,
    passportCount: featuredProfile.passports.length,
    joinedYear: featuredProfile.joinedYear,
    collectionName: featuredCollection.name,
    collectionHref: `/collections/${featuredCollection.slug}`,
    collectionSeason: featuredCollection.season,
  },
};

/* -------------------------------------------------------------------------- */
/* 02: Designer Benefits                                                     */
/* -------------------------------------------------------------------------- */

export type DesignerBenefitKey =
  | 'identity'
  | 'profile'
  | 'portfolio'
  | 'credits'
  | 'passport'
  | 'stylebox'
  | 'opportunities'
  | 'styleathon'
  | 'awards';

export interface DesignerBenefit {
  key: DesignerBenefitKey;
  number: string;
  title: string;
  description: string;
  href: string;
}

export const DESIGNER_BENEFITS: readonly DesignerBenefit[] = [
  {
    key: 'identity',
    number: '01',
    title: 'Free Professional Identity',
    description:
      'Create your Adorzia designer identity at no cost and present your practice with the editorial polish it deserves.',
    href: '#free-professional-identity',
  },
  {
    key: 'profile',
    number: '02',
    title: 'Permanent Creative Profile',
    description:
      'A public profile at adorzia.com/designers that keeps your story, timeline and body of work online.',
    href: '#permanent-creative-profile',
  },
  {
    key: 'portfolio',
    number: '03',
    title: 'Portfolio Showcase',
    description:
      'Publish collections and individual creations with materials, process notes and gallery views.',
    href: '#portfolio-showcase',
  },
  {
    key: 'credits',
    number: '04',
    title: 'Verified Design Credits',
    description:
      'Record the pieces you shaped and the role you played, confirmed and attributed on Adorzia.',
    href: '#verified-design-credits',
  },
  {
    key: 'passport',
    number: '05',
    title: 'Digital Design Passport',
    description:
      'Give every finished piece a verifiable record of authorship, craft and attribution history.',
    href: '#digital-design-passport',
  },
  {
    key: 'stylebox',
    number: '06',
    title: 'Introduction to StyleBoxes',
    description:
      'Work from curated creative direction kits that pair a theme and palette with materials and references.',
    href: '#stylebox-intro',
  },
  {
    key: 'opportunities',
    number: '07',
    title: 'Paid Collaboration Opportunities',
    description:
      'Discover paid projects, freelance briefs, commissions and roles posted by brands and studios.',
    href: '#paid-collaboration-opportunities',
  },
  {
    key: 'styleathon',
    number: '08',
    title: 'Styleathon Participation',
    description:
      'Enter live creative challenges, compete for prizes and earn a place in the Styleathon showcase.',
    href: '#styleathon-participation',
  },
  {
    key: 'awards',
    number: '09',
    title: 'Awards & Recognition',
    description:
      'Build a public record of Spotlight honours, industry citations and competition wins.',
    href: '#awards-recognition',
  },
];

/* -------------------------------------------------------------------------- */
/* 03: Free Professional Identity                                            */
/* -------------------------------------------------------------------------- */

export interface FreeProfessionalIdentity {
  description: string;
  highlights: readonly { label: string; value: string }[];
  benefits: readonly DesignerBenefitCard[];
  note: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export const FREE_PROFESSIONAL_IDENTITY: FreeProfessionalIdentity = {
  description:
    'Your Adorzia designer identity is free to create. Claim your name, state your specialisation and introduce your point of view, then let that identity travel with every piece you publish.',
  highlights: [
    { label: 'Cost to join', value: 'Free' },
    { label: 'Public profile', value: 'Included' },
    { label: 'Registration', value: 'studio.adorzia.com' },
    { label: 'Open to', value: 'Students, graduates & studios' },
  ],
  benefits: [
    {
      title: 'Start with no cost',
      description:
        'Creating your designer identity is free: no fee, no subscription and no application barrier to entry.',
    },
    {
      title: 'A professional first impression',
      description:
        'Your name, specialisation, city and signature point of view are presented within the Adorzia editorial standard.',
    },
    {
      title: 'One identity across the ecosystem',
      description:
        'Move between Adorzia Studio, Styleathon, opportunities and Spotlight with the same verified identity.',
    },
    {
      title: 'Built for every stage',
      description:
        'Whether you are a student, recent graduate, emerging voice or independent studio, the door is open.',
    },
  ],
  note: 'Registration takes place securely at studio.adorzia.com.',
  primaryLabel: 'Create Your Free Profile',
  primaryHref: designerJoinHref,
  secondaryLabel: 'Explore the Designer Directory',
  secondaryHref: '/designers',
};

/* -------------------------------------------------------------------------- */
/* 04: Permanent Creative Profile                                            */
/* -------------------------------------------------------------------------- */

export interface DesignerProfilePreview {
  slug: string;
  name: string;
  href: string;
  mark: string;
  tone: string;
  specialisation: string;
  place: string;
  verified: boolean;
  joinedYear: number;
  followers: number;
  collections: number;
  tagline: string;
}

function profilePreview(slug: string): DesignerProfilePreview {
  const designer = requireDesigner(slug);
  const profile = requireProfile(slug);
  return {
    slug: designer.slug,
    name: designer.name,
    href: `/designers/${designer.slug}`,
    mark: designer.mark,
    tone: designer.tone,
    specialisation: designer.specialisation,
    place: formatDesignerPlace(designer),
    verified: designer.verified,
    joinedYear: designer.joinedYear,
    followers: profile.followers,
    collections: designer.collections,
    tagline: designer.tagline,
  };
}

export interface PermanentCreativeProfile {
  description: string;
  features: readonly DesignerBenefitCard[];
  profiles: readonly DesignerProfilePreview[];
  note: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export const PERMANENT_CREATIVE_PROFILE: PermanentCreativeProfile = {
  description:
    'A profile on Adorzia is not a temporary listing. It is a permanent public record of who you are and what you have made: searchable, linkable and built to grow with your practice.',
  features: [
    {
      title: 'A public profile URL',
      description:
        'Claim adorzia.com/designers/your-name and share one link that holds your entire practice.',
    },
    {
      title: 'Timeline & experience',
      description:
        'Your journey, roles and milestones arranged as an editorial history rather than a CV.',
    },
    {
      title: 'Education & recognition',
      description:
        'Training, awards and Styleathon placements recorded alongside your published work.',
    },
    {
      title: 'Social links & followers',
      description:
        'Connect your social channels and follow how your work is being discovered.',
    },
  ],
  profiles: [
    profilePreview('amara-okafor'),
    profilePreview('nia-adeyemi'),
    profilePreview('hana-kobayashi'),
  ],
  note: 'Every profile remains live at adorzia.com/designers/your-name, keeping your name attached to your work.',
  primaryLabel: 'Explore Designer Profiles',
  primaryHref: '/designers',
  secondaryLabel: 'Create Your Profile',
  secondaryHref: designerJoinHref,
};

/* -------------------------------------------------------------------------- */
/* 05: Portfolio Showcase                                                    */
/* -------------------------------------------------------------------------- */

export interface DesignerPortfolioPiece {
  slug: string;
  name: string;
  type: string;
  description: string;
  materials: string;
  edition: string;
  season: string;
  year: number;
  tone: string;
  mark: string;
  verified: boolean;
  passportId: string;
  passportHref: string;
  href: string;
  collectionName: string;
  collectionHref: string;
  designerName: string;
  designerSlug: string;
  designerHref: string;
}

function portfolioPiece(
  collectionSlug: string,
  creationSlug: string,
): DesignerPortfolioPiece {
  const creation = requireCreation(collectionSlug, creationSlug);
  return {
    slug: creation.slug,
    name: creation.name,
    type: creation.type,
    description: creation.description,
    materials: creation.materials,
    edition: creation.edition,
    season: creation.season,
    year: creation.year,
    tone: creation.tone,
    mark: creation.mark,
    verified: creation.verified,
    passportId: creation.passport.id,
    passportHref: `/design-passport/${creation.passport.id}`,
    href: creation.href,
    collectionName: creation.collection.name,
    collectionHref: creation.collection.href,
    designerName: creation.designer.name,
    designerSlug: creation.designer.slug,
    designerHref: creation.designer.href,
  };
}

export interface PortfolioShowcase {
  description: string;
  highlights: readonly string[];
  pieces: readonly DesignerPortfolioPiece[];
  note: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export const PORTFOLIO_SHOWCASE: PortfolioShowcase = {
  description:
    'Your portfolio is where your practice speaks for itself. Publish complete collections and individual creations in one gallery, with the material story behind every piece close at hand.',
  highlights: [
    'Collections and individual creations in one gallery',
    'Materials, techniques and edition notes on every piece',
    'Each published piece can carry its own Digital Design Passport',
    'Portfolio work surfaces across search, collections and Styleathon',
  ],
  pieces: [
    portfolioPiece('velvet-noir', 'velvet-noir-the-cathedral-column'),
    portfolioPiece('indigo-lines', 'indigo-lines-loom-stitched-tunic'),
    portfolioPiece('city-studies', 'city-studies-the-everyday-coat'),
    portfolioPiece('heritage-weave', 'heritage-weave-indigo-drape'),
  ],
  note: 'Start with one piece and let your portfolio grow collection by collection.',
  primaryLabel: 'Explore Collections',
  primaryHref: '/collections',
  secondaryLabel: 'View Styleathon Showcase',
  secondaryHref: '/spotlight/styleathon',
};

/* -------------------------------------------------------------------------- */
/* 06: Verified Design Credits                                               */
/* -------------------------------------------------------------------------- */

export interface VerifiedCreditPreview {
  id: string;
  title: string;
  role: string;
  brand: string;
  year: string;
  passportId: string;
  passportHref: string;
  verifyHref: string;
  designerName: string;
  designerSlug: string;
  designerHref: string;
  designerMark: string;
  designerTone: string;
  verified: boolean;
}

function creditPreview(slug: string): VerifiedCreditPreview {
  const profile = requireProfile(slug);
  const credit = profile.credits[0];
  if (!credit) {
    throw new Error(`Missing verified credit for ${slug}`);
  }
  return {
    id: `${profile.slug}-credit`,
    title: credit.title,
    role: credit.role,
    brand: credit.brand,
    year: credit.year,
    passportId: credit.passportId,
    passportHref: `/design-passport/${credit.passportId}`,
    verifyHref: `/verify?passport=${encodeURIComponent(credit.passportId)}`,
    designerName: profile.name,
    designerSlug: profile.slug,
    designerHref: `/designers/${profile.slug}`,
    designerMark: profile.mark,
    designerTone: profile.tone,
    verified: profile.verified,
  };
}

export interface VerifiedDesignCredits {
  description: string;
  checks: readonly string[];
  credits: readonly VerifiedCreditPreview[];
  note: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export const VERIFIED_DESIGN_CREDITS: VerifiedDesignCredits = {
  description:
    'Credit where it is due, and proof of it. Every verified design credit records the piece you shaped, the role you played and the house you made it with, confirmed by the Adorzia attribution team.',
  checks: [
    'Publishing house confirms authorship for the piece',
    'Materials and technique notes logged with the work',
    'Lead designer and contributor credits confirmed',
    'Credit matched against the published collection',
  ],
  credits: [
    creditPreview('amara-okafor'),
    creditPreview('kofi-mensah'),
    creditPreview('nia-adeyemi'),
    creditPreview('hana-kobayashi'),
  ],
  note: 'Each credit links to its Digital Design Passport and a public verification record.',
  primaryLabel: 'Verify a Design',
  primaryHref: '/verify',
  secondaryLabel: 'Explore Design Passports',
  secondaryHref: '/design-passport',
};

/* -------------------------------------------------------------------------- */
/* 07: Digital Design Passport                                               */
/* -------------------------------------------------------------------------- */

function requireSamplePassport() {
  const id = getSamplePassportId();
  const passport = id ? getPassportProfile(id) : null;
  if (!passport) {
    throw new Error('Missing sample Digital Design Passport');
  }
  return passport;
}

const samplePassport = requireSamplePassport();

export interface PassportStagePreview {
  date: string;
  stage: string;
  title: string;
  description: string;
}

export interface PassportRecordPreview {
  id: string;
  piece: string;
  pieceType: string;
  description: string;
  edition: string;
  status: string;
  verified: boolean;
  issued: string;
  mark: string;
  tone: string;
  houseName: string;
  houseHref: string;
  housePlace: string;
  leadDesignerName: string;
  leadDesignerRole: string;
  leadDesignerHref: string;
  collectionName: string;
  collectionHref: string | null;
  collectionSeason: string;
  collectionCategory: string;
  materialNames: readonly string[];
  techniqueCount: number;
  ledger: string;
  holder: string;
  checks: readonly string[];
  history: readonly PassportStagePreview[];
  verifyHref: string;
  creationHref: string | null;
}

export interface DigitalDesignPassport {
  description: string;
  passport: PassportRecordPreview;
  features: readonly DesignerBenefitCard[];
  note: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export const DIGITAL_DESIGN_PASSPORT: DigitalDesignPassport = {
  description:
    'Every finished piece can carry a Digital Design Passport: a verified record of who made it, how it was made and where it came from, permanently attached to the work.',
  passport: {
    id: samplePassport.id,
    piece: samplePassport.piece,
    pieceType: samplePassport.pieceType,
    description: samplePassport.description,
    edition: samplePassport.edition,
    status: samplePassport.status,
    verified: samplePassport.verified,
    issued: samplePassport.issued,
    mark: samplePassport.mark,
    tone: samplePassport.tone,
    houseName: samplePassport.house.name,
    houseHref: samplePassport.house.href,
    housePlace: `${samplePassport.house.city}, ${samplePassport.house.country}`,
    leadDesignerName: samplePassport.leadDesigner.name,
    leadDesignerRole: samplePassport.leadDesigner.role,
    leadDesignerHref: samplePassport.leadDesigner.href,
    collectionName: samplePassport.collection.name,
    collectionHref: samplePassport.collection.href,
    collectionSeason: samplePassport.collection.season,
    collectionCategory: samplePassport.collection.category,
    materialNames: samplePassport.materials.map((material) => material.name),
    techniqueCount: samplePassport.techniques.length,
    ledger: samplePassport.verification.ledger,
    holder: samplePassport.verification.holder,
    checks: samplePassport.verification.checks,
    history: samplePassport.attributionHistory.map((event) => ({
      date: event.date,
      stage: event.stage,
      title: event.title,
      description: event.description,
    })),
    verifyHref: samplePassport.verifyHref,
    creationHref: samplePassport.creationHref,
  },
  features: [
    {
      title: 'Verified authorship',
      description:
        'Lead designer, co-designers and specialist contributors recorded against every piece.',
    },
    {
      title: 'Materials & techniques',
      description:
        'Cloth, hours and hand-finishing documented by the atelier for every passport.',
    },
    {
      title: 'Attribution history',
      description:
        'Every stage from registration to publication is dated and traceable on the record.',
    },
    {
      title: 'Shareable verification',
      description:
        'Each passport carries a public verification link, so anyone can check a design.',
    },
  ],
  note: 'Passports are issued at publication and can be checked by anyone through the public verification page.',
  primaryLabel: 'Explore Design Passports',
  primaryHref: '/design-passport',
  secondaryLabel: 'Verify a Design',
  secondaryHref: '/verify',
};

/* -------------------------------------------------------------------------- */
/* 08: Introduction to StyleBoxes                                            */
/* -------------------------------------------------------------------------- */

export interface StyleBoxIntro {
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

export const STYLEBOX_INTRO: StyleBoxIntro = {
  description:
    'StyleBoxes are how Adorzia turns a starting point into a creative brief. They give your next collection a clear direction while leaving the interpretation entirely in your hands.',
  definition:
    'A StyleBox is a curated creative direction kit: a theme, palette, material note and reference board assembled by a brand or the Adorzia studio, ready for designers to interpret in their own hand.',
  items: [
    {
      number: '01',
      title: 'Creative direction',
      description:
        'A clear theme, silhouette cues and the story the collection wants to tell.',
    },
    {
      number: '02',
      title: 'Palette & materials',
      description:
        'Colour direction, fabric suggestions and finish notes to guide your choices.',
    },
    {
      number: '03',
      title: 'Reference board',
      description:
        'Mood imagery, craft references and archive details gathered in one place.',
    },
    {
      number: '04',
      title: 'Credit-ready outcome',
      description:
        'Work created from a StyleBox carries its brief and shared credit through to your portfolio.',
    },
  ],
  steps: [
    {
      number: '01',
      title: 'Open a StyleBox',
      description:
        'Browse curated directions inside Adorzia Studio or through the public StyleBoxes page.',
    },
    {
      number: '02',
      title: 'Make it yours',
      description:
        'Develop your own response using the palette, references and material guidance.',
    },
    {
      number: '03',
      title: 'Publish & credit',
      description:
        'Share the outcome on your profile with the brief and any collaborators credited.',
    },
  ],
  note: 'StyleBoxes are available inside Adorzia Studio and are occasionally published as open challenges.',
  primaryLabel: 'Explore StyleBoxes',
  primaryHref: '/styleboxes',
  secondaryLabel: 'See StyleBox Work in Collections',
  secondaryHref: '/collections',
};

/* -------------------------------------------------------------------------- */
/* 09: Paid Collaboration Opportunities                                      */
/* -------------------------------------------------------------------------- */

export interface OpportunityPreview {
  slug: string;
  href: string;
  title: string;
  type: OpportunityType;
  organisation: string;
  organisationHref: string;
  mark: string;
  tone: string;
  compensation: string;
  commitment: string;
  location: string;
  workMode: string;
  remote: boolean;
  closes: string;
  status: string;
  verified: boolean;
  description: string;
}

function opportunityPreview(type: OpportunityType): OpportunityPreview {
  const opportunity = requireOpportunityByType(type);
  return {
    slug: opportunity.slug,
    href: `/opportunities/${opportunity.slug}`,
    title: opportunity.title,
    type: opportunity.type,
    organisation: opportunity.organisation,
    organisationHref: opportunity.organisationHref,
    mark: opportunity.mark,
    tone: opportunity.tone,
    compensation: opportunity.compensation,
    commitment: opportunity.commitment,
    location: opportunity.location,
    workMode: opportunity.workMode,
    remote: opportunity.remote,
    closes: opportunity.closes,
    status: opportunity.status,
    verified: opportunity.verified,
    description: opportunity.description,
  };
}

export interface OpportunityTypeSummary {
  type: OpportunityType;
  description: string;
  count: number;
  href: string;
}

export interface PaidCollaborationOpportunities {
  description: string;
  types: readonly OpportunityTypeSummary[];
  opportunities: readonly OpportunityPreview[];
  note: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export const PAID_COLLABORATION_OPPORTUNITIES: PaidCollaborationOpportunities =
  {
    description:
      'Brands and studios come to Adorzia looking for original design voices. Explore paid work across capsule projects, freelance engagements, commissions and full-time roles.',
    types: OPPORTUNITY_TYPES.map((type) => ({
      type,
      description: OPPORTUNITY_TYPE_DESCRIPTIONS[type],
      count: OPPORTUNITY_DIRECTORY.filter(
        (opportunity) => opportunity.type === type,
      ).length,
      href: opportunityTypeHref(type),
    })),
    opportunities: [
      opportunityPreview('Paid Design Projects'),
      opportunityPreview('Freelance Opportunities'),
      opportunityPreview('Design Commissions'),
      opportunityPreview('Full-Time Positions'),
    ],
    note: 'Applications and project conversations are managed inside Adorzia Studio once you join.',
    primaryLabel: 'Browse All Opportunities',
    primaryHref: '/opportunities',
    secondaryLabel: 'Join as Designer',
    secondaryHref: designerJoinHref,
  };

/* -------------------------------------------------------------------------- */
/* 10: Styleathon Participation                                              */
/* -------------------------------------------------------------------------- */

export interface StyleathonParticipation {
  description: string;
  challenges: readonly StyleathonChallenge[];
  steps: readonly { number: string; title: string; description: string }[];
  highlights: readonly string[];
  note: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export const STYLEATHON_PARTICIPATION: StyleathonParticipation = {
  description:
    'Styleathon is Adorzia’s live creative arena. Respond to real briefs, develop original work under a deadline and put it in front of industry judges and the community.',
  challenges: FEATURED_STYLEATHON_CHALLENGES,
  steps: STYLEATHON_STEPS,
  highlights: [
    'Turn live briefs into portfolio-ready work',
    'Compete for prizes, editorial features and showcase slots',
    'Every edition is archived in the Styleathon showcase',
    'Winners are considered for Spotlight and Awards & Recognition',
  ],
  note: 'Free to enter, with individual and studio submissions welcome.',
  primaryLabel: 'Explore Styleathon',
  primaryHref: styleathonHref,
  secondaryLabel: 'View Styleathon Showcase',
  secondaryHref: '/spotlight/styleathon',
};

/* -------------------------------------------------------------------------- */
/* 11: Awards & Recognition                                                  */
/* -------------------------------------------------------------------------- */

export interface AwardCategorySummary {
  id: string;
  name: string;
  description: string;
  count: number;
  href: string;
  ctaLabel: string;
}

export interface AwardsRecognition {
  description: string;
  stats: readonly { label: string; value: string }[];
  awards: readonly FeaturedAward[];
  categories: readonly AwardCategorySummary[];
  note: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export const AWARDS_RECOGNITION: AwardsRecognition = {
  description:
    'Consistent work gets noticed. Adorzia celebrates designers through monthly Spotlight honours, Styleathon wins, industry citations and a public recognition archive that keeps every honour on record.',
  stats: [
    { label: 'Featured awards', value: String(FEATURED_AWARDS.length) },
    { label: 'Archive honours', value: String(RECOGNITION_ARCHIVE.length) },
    { label: 'Award categories', value: String(AWARD_CATEGORIES.length) },
    {
      label: 'Recognised designers',
      value: String(RECOGNIZED_DESIGNERS.length),
    },
  ],
  awards: FEATURED_AWARDS,
  categories: AWARD_CATEGORIES.map((category) => ({
    id: category.id,
    name: category.name,
    description: category.description,
    count: category.count,
    href: category.href,
    ctaLabel: category.ctaLabel,
  })),
  note: 'Honours are kept on record in the public recognition archive.',
  primaryLabel: 'Explore Awards & Recognition',
  primaryHref: '/spotlight/awards',
  secondaryLabel: 'Visit Adorzia Spotlight',
  secondaryHref: '/spotlight',
};

/* -------------------------------------------------------------------------- */
/* 12: How It Works                                                          */
/* -------------------------------------------------------------------------- */

export interface DesignerHowItWorks {
  description: string;
  steps: readonly { number: string; title: string; description: string }[];
  checklist: readonly string[];
  note: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export const DESIGNER_HOW_IT_WORKS: DesignerHowItWorks = {
  description:
    'From your first sign-up to your first commission, the path is clear. Set up your identity, publish your work and let Adorzia put it in front of the people looking for it.',
  steps: [
    {
      number: '01',
      title: 'Create your free account',
      description:
        'Register at studio.adorzia.com and set up your designer identity in a few minutes.',
    },
    {
      number: '02',
      title: 'Build your profile & portfolio',
      description:
        'Publish your bio, signature style, collections and individual creations.',
    },
    {
      number: '03',
      title: 'Verify your work',
      description:
        'Collect verified design credits and issue a Digital Design Passport for each finished piece.',
    },
    {
      number: '04',
      title: 'Get discovered & get paid',
      description:
        'Respond to opportunities, enter Styleathon and build a record of awards and recognition.',
    },
  ],
  checklist: [
    'Free to join at studio.adorzia.com',
    'No portfolio minimum to get started',
    'Manage everything from one Adorzia Studio workspace',
    'Your public profile and credits remain part of Adorzia.com',
  ],
  note: 'You can start with a single piece and grow your profile over time.',
  primaryLabel: 'Join as Designer',
  primaryHref: designerJoinHref,
  secondaryLabel: 'Designer Sign In',
  secondaryHref: designerSignInHref,
};

/* -------------------------------------------------------------------------- */
/* 13: FAQs                                                                  */
/* -------------------------------------------------------------------------- */

export interface DesignerFaq {
  id: string;
  question: string;
  answer: string;
}

export interface DesignerFaqs {
  description: string;
  items: readonly DesignerFaq[];
  helpLabel: string;
  helpHref: string;
  contactLabel: string;
  contactHref: string;
}

export const DESIGNER_FAQS: DesignerFaqs = {
  description:
    'Everything designers ask before creating their Adorzia profile, from registration and costs to credits, passports and StyleBoxes.',
  items: [
    {
      id: 'join-free',
      question: 'Is joining Adorzia free for designers?',
      answer:
        'Yes. Creating your professional identity on Adorzia is free, with no subscription fee or application barrier. You only need your work and your point of view.',
    },
    {
      id: 'where-register',
      question: 'Where do I register as a designer?',
      answer:
        'Registration and sign-in take place at studio.adorzia.com. Use Join as Designer to create your account, or Designer Sign In if you already have an Adorzia Studio profile.',
    },
    {
      id: 'permanent-profile',
      question: 'What makes my creative profile permanent?',
      answer:
        'Once published, your profile lives at adorzia.com/designers/your-name alongside your bio, portfolio, verified credits and recognition: a public record that grows with every piece you add.',
    },
    {
      id: 'design-credits',
      question: 'What are verified design credits?',
      answer:
        'Verified design credits record the pieces you shaped, the role you played and the house you made them with. Each credit is confirmed by the Adorzia attribution team and links to its Digital Design Passport.',
    },
    {
      id: 'design-passport',
      question: 'What is a Digital Design Passport?',
      answer:
        'A Digital Design Passport is a verifiable record of authorship attached to a finished piece. It documents the lead designer, contributors, materials, techniques and attribution history, and anyone can check it through the public verification page.',
    },
    {
      id: 'styleboxes',
      question: 'What is a StyleBox?',
      answer:
        'A StyleBox is a curated creative direction kit made up of a theme, palette, material notes and reference board. Designers interpret StyleBoxes in their own hand and publish the outcome with the brief credited.',
    },
    {
      id: 'paid-opportunities',
      question: 'How do paid collaboration opportunities work?',
      answer:
        'Brands and studios publish paid briefs to the Adorzia opportunities board: capsule projects, freelance engagements, commissions, internships and full-time roles. Applications and project conversations are managed inside Adorzia Studio.',
    },
    {
      id: 'styleathon',
      question: 'Can emerging designers and students join Styleathon?',
      answer:
        'Yes. Styleathon is open to students, graduates, emerging talent and independent studios. Entries are free, and standout work receives prizes, editorial features, showcase slots and recognition in Spotlight and Awards & Recognition.',
    },
  ],
  helpLabel: 'Visit the Help Centre',
  helpHref: '/help',
  contactLabel: 'Contact Adorzia',
  contactHref: '/contact',
};

/* -------------------------------------------------------------------------- */
/* 14: Join as Designer                                                      */
/* -------------------------------------------------------------------------- */

export interface JoinAsDesignerCta {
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

export const JOIN_AS_DESIGNER_CTA: JoinAsDesignerCta = {
  eyebrow: 'Your Next Chapter',
  title: 'Join as Designer',
  description:
    'Create your free professional identity at studio.adorzia.com and start building a permanent portfolio of work, credits and recognition.',
  primaryLabel: 'Join as Designer',
  primaryHref: designerJoinHref,
  secondaryLabel: 'Explore Opportunities',
  secondaryHref: '/opportunities',
  highlights: [
    'Free to join: create your professional identity in minutes',
    'A permanent public profile and portfolio that carry your name',
    'Verified design credits and a Digital Design Passport for your work',
    'Paid opportunities, Styleathon and awards in one ecosystem',
  ],
  destination: 'studio.adorzia.com',
  note: 'Registration destination: studio.adorzia.com',
};

/* -------------------------------------------------------------------------- */
/* 15: Designer Sign In                                                      */
/* -------------------------------------------------------------------------- */

export interface DesignerSignInSection {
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

export const DESIGNER_SIGN_IN: DesignerSignInSection = {
  eyebrow: 'Welcome Back',
  title: 'Designer Sign In',
  description:
    'Already have an Adorzia designer identity? Sign in to Adorzia Studio to manage your profile, publish new work and keep your credits up to date.',
  primaryLabel: 'Designer Sign In',
  primaryHref: designerSignInHref,
  secondaryLabel: 'Explore Designers',
  secondaryHref: '/designers',
  highlights: [
    'Update your portfolio and published collections',
    'Track opportunities and applications',
    'Keep credits and Digital Design Passports current',
    'Manage your public profile details',
  ],
  destination: 'studio.adorzia.com',
  note: 'Sign in destination: studio.adorzia.com/login',
};
