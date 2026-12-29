import { COLLECTION_DIRECTORY, type DirectoryCollection } from './collections';
import { getCreationProfile } from './creationProfiles';
import { getDesignerProfile } from './designerProfiles';
import { DESIGNER_DIRECTORY, type DirectoryDesigner } from './designers';
import {
  EXTRA_TALENT_DESIGNERS,
  STYLEATHON_DISCOVERIES,
} from './emergingTalent';
import { styleathonChallengesHref, styleathonHref } from './landing';
import {
  COMPETITION_WINNERS,
  FEATURED_STYLEATHON_CHALLENGES,
  type StyleathonChallenge,
  type StyleathonChallengeStatus,
} from './spotlight';

export type { StyleathonChallenge, StyleathonChallengeStatus };

function requireTalent(slug: string): DirectoryDesigner {
  const designer = [...DESIGNER_DIRECTORY, ...EXTRA_TALENT_DESIGNERS].find(
    (item) => item.slug === slug,
  );
  if (!designer) {
    throw new Error(`Unknown talent slug: ${slug}`);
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

function requireWinner(id: string) {
  const winner = COMPETITION_WINNERS.find((item) => item.id === id);
  if (!winner) {
    throw new Error(`Unknown competition winner id: ${id}`);
  }
  return winner;
}

function requireDiscovery(slug: string) {
  const discovery = STYLEATHON_DISCOVERIES.find((item) => item.slug === slug);
  if (!discovery) {
    throw new Error(`Unknown Styleathon discovery slug: ${slug}`);
  }
  return discovery;
}

function requireCreation(collectionSlug: string, creationSlug: string) {
  const creation = getCreationProfile(collectionSlug, creationSlug);
  if (!creation) {
    throw new Error(`Unknown creation: ${collectionSlug}/${creationSlug}`);
  }
  return creation;
}

function firstCollectionFor(slug: string): DirectoryCollection | undefined {
  return COLLECTION_DIRECTORY.find((item) => item.houseSlug === slug);
}

/* -------------------------------------------------------------------------- */
/* 01: Featured Challenges                                                   */
/* -------------------------------------------------------------------------- */

export const FEATURED_CHALLENGES: readonly StyleathonChallenge[] =
  FEATURED_STYLEATHON_CHALLENGES;

/* -------------------------------------------------------------------------- */
/* 02: Upcoming Challenges                                                   */
/* -------------------------------------------------------------------------- */

export interface UpcomingChallenge {
  id: string;
  slug: string;
  title: string;
  theme: string;
  status: 'Upcoming';
  opens: string;
  deadline: string;
  prize: string;
  summary: string;
  description: string;
  entries: string;
  href: string;
}

export const UPCOMING_CHALLENGES: readonly UpcomingChallenge[] = [
  {
    id: 'upcoming-ceremony-cloth',
    slug: 'the-ceremony-cloth',
    title: 'The Ceremony Cloth',
    theme: 'Hand-embroidery & ceremonial wear',
    status: 'Upcoming',
    opens: 'Opens 15 July 2026',
    deadline: 'Entries close 30 September 2026',
    prize: '€8,000 + collection spotlight',
    summary:
      'Reimagine ceremonial dressing through hand-embroidery, heirloom techniques and a modern silhouette.',
    description:
      'A brief for designers working at the intersection of heritage craft and contemporary occasion wear.',
    entries: 'Registration opens soon',
    href: styleathonChallengesHref,
  },
  {
    id: 'upcoming-atelier-repair',
    slug: 'atelier-of-repair',
    title: 'Atelier of Repair',
    theme: 'Visible mending & circular construction',
    status: 'Upcoming',
    opens: 'Opens 01 September 2026',
    deadline: 'Entries close 15 November 2026',
    prize: '€10,000 + material residency',
    summary:
      'Build a capsule that treats repair, alteration and longevity as part of the design signature.',
    description:
      'For designers developing pieces made to be kept, reworked and passed on across seasons.',
    entries: 'Registration opens soon',
    href: styleathonChallengesHref,
  },
  {
    id: 'upcoming-indigo-futures',
    slug: 'indigo-futures',
    title: 'Indigo Futures',
    theme: 'Natural dye & regenerative textiles',
    status: 'Upcoming',
    opens: 'Opens 01 November 2026',
    deadline: 'Entries close 20 January 2027',
    prize: '€8,000 + showcase slot',
    summary:
      'Explore natural dyes, regenerative fibres and low-impact finishing across a three-look study.',
    description:
      'A material-led brief created with Textile Futures Lab to push responsible colour further.',
    entries: 'Registration opens soon',
    href: styleathonChallengesHref,
  },
];

/* -------------------------------------------------------------------------- */
/* 03: Featured Participants                                                 */
/* -------------------------------------------------------------------------- */

export interface StyleathonParticipant {
  slug: string;
  name: string;
  mark: string;
  tone: string;
  specialisation: string;
  city: string;
  country: string;
  verified: boolean;
  challenge: string;
  placement: string;
  year: string;
  project: string;
  description: string;
  profileHref: string;
}

function participant(
  slug: string,
  details: {
    challenge: string;
    placement: string;
    year: string;
    project: string;
    description: string;
  },
): StyleathonParticipant {
  const talent = requireTalent(slug);
  return {
    slug: talent.slug,
    name: talent.name,
    mark: talent.mark,
    tone: talent.tone,
    specialisation: talent.specialisation,
    city: talent.city,
    country: talent.country,
    verified: talent.verified,
    challenge: details.challenge,
    placement: details.placement,
    year: details.year,
    project: details.project,
    description: details.description,
    profileHref: `/designers/${talent.slug}`,
  };
}

export const FEATURED_PARTICIPANTS: readonly StyleathonParticipant[] = [
  participant('mina-park', {
    challenge: requireDiscovery('mina-park').challenge,
    placement: requireDiscovery('mina-park').placement,
    year: requireDiscovery('mina-park').year,
    project: requireWinner('winner-mina-park').projectTitle,
    description: requireDiscovery('mina-park').description,
  }),
  participant('nia-adeyemi', {
    challenge: requireDiscovery('nia-adeyemi').challenge,
    placement: requireDiscovery('nia-adeyemi').placement,
    year: requireDiscovery('nia-adeyemi').year,
    project: 'Heritage Weave',
    description: requireDiscovery('nia-adeyemi').description,
  }),
  participant('elias-laurent', {
    challenge: requireDiscovery('elias-laurent').challenge,
    placement: requireDiscovery('elias-laurent').placement,
    year: requireDiscovery('elias-laurent').year,
    project: 'Deconstructed Lapel',
    description: requireDiscovery('elias-laurent').description,
  }),
  participant('imani-osei', {
    challenge: requireDiscovery('imani-osei').challenge,
    placement: requireDiscovery('imani-osei').placement,
    year: requireDiscovery('imani-osei').year,
    project: 'Root & Thread',
    description: requireDiscovery('imani-osei').description,
  }),
  participant('thabo-nkosi', {
    challenge: requireWinner('winner-thabo-nkosi').challenge,
    placement: requireWinner('winner-thabo-nkosi').placement,
    year: requireWinner('winner-thabo-nkosi').year,
    project: requireWinner('winner-thabo-nkosi').projectTitle,
    description: requireWinner('winner-thabo-nkosi').description,
  }),
  participant('hana-kobayashi', {
    challenge: requireWinner('winner-hana-kobayashi').challenge,
    placement: requireWinner('winner-hana-kobayashi').placement,
    year: requireWinner('winner-hana-kobayashi').year,
    project: requireWinner('winner-hana-kobayashi').projectTitle,
    description: requireWinner('winner-hana-kobayashi').description,
  }),
];

/* -------------------------------------------------------------------------- */
/* 04: Finalist Showcase                                                     */
/* -------------------------------------------------------------------------- */

export interface FinalistWork {
  slug: string;
  name: string;
  mark: string;
  tone: string;
  specialisation: string;
  city: string;
  country: string;
  verified: boolean;
  challenge: string;
  placement: string;
  year: string;
  project: string;
  description: string;
  profileHref: string;
  workHref: string;
  workLabel: string;
}

function finalist(
  slug: string,
  details: {
    challenge: string;
    placement: string;
    year: string;
    project: string;
    description: string;
    workHref: string;
    workLabel: string;
  },
): FinalistWork {
  const talent = requireTalent(slug);
  return {
    slug: talent.slug,
    name: talent.name,
    mark: talent.mark,
    tone: talent.tone,
    specialisation: talent.specialisation,
    city: talent.city,
    country: talent.country,
    verified: talent.verified,
    challenge: details.challenge,
    placement: details.placement,
    year: details.year,
    project: details.project,
    description: details.description,
    profileHref: `/designers/${talent.slug}`,
    workHref: details.workHref,
    workLabel: details.workLabel,
  };
}

export const FINALIST_SHOWCASE: readonly FinalistWork[] = [
  finalist('nia-adeyemi', {
    challenge: requireDiscovery('nia-adeyemi').challenge,
    placement: requireDiscovery('nia-adeyemi').placement,
    year: requireDiscovery('nia-adeyemi').year,
    project: 'Heritage Weave',
    description: requireDiscovery('nia-adeyemi').description,
    workHref: '/collections/heritage-weave',
    workLabel: 'Explore Heritage Weave',
  }),
  finalist('elias-laurent', {
    challenge: requireDiscovery('elias-laurent').challenge,
    placement: requireDiscovery('elias-laurent').placement,
    year: requireDiscovery('elias-laurent').year,
    project: 'Deconstructed Lapel',
    description: requireDiscovery('elias-laurent').description,
    workHref: '/designers/elias-laurent',
    workLabel: 'View Designer Profile',
  }),
  finalist('priya-raman', {
    challenge: 'The Soft Vows Challenge',
    placement: 'Finalist',
    year: '2025',
    project: 'Vows in Bloom',
    description:
      'Modular bridal embroideries that detach and reattach, designed to live beyond a single ceremony.',
    workHref: '/collections/vows-in-bloom',
    workLabel: 'Explore Vows in Bloom',
  }),
  finalist('mateo-silva', {
    challenge: 'Future Craft Brief',
    placement: 'Top 10',
    year: '2024',
    project: 'Meridian Coat',
    description:
      'The closing coat of a graduate collection: a single natural-fibre shell with hidden reinforcements.',
    workHref: '/collections/meridian',
    workLabel: 'Explore Meridian',
  }),
  finalist('freya-lindqvist', {
    challenge: 'Future Craft Brief',
    placement: 'Top 10',
    year: '2024',
    project: 'Plant-Dyed Knit',
    description:
      'A ribbed knit swatch developed with madder and indigo dyes for the Circular Bloom line-up.',
    workHref: '/collections/circular-bloom',
    workLabel: 'Explore Circular Bloom',
  }),
  finalist('aisha-bello', {
    challenge: 'Future Craft Brief',
    placement: 'Top 10',
    year: '2024',
    project: 'Handloom Dupatta',
    description:
      'A dupatta study mapping handloom borders onto relaxed modern separates.',
    workHref: '/collections/lagos-loom',
    workLabel: 'Explore Lagos Loom',
  }),
];

/* -------------------------------------------------------------------------- */
/* 05: Winning Creations                                                     */
/* -------------------------------------------------------------------------- */

export interface WinningCreation {
  slug: string;
  name: string;
  type: string;
  description: string;
  materials: string;
  edition: string;
  tone: string;
  mark: string;
  passportId: string;
  href: string;
  collectionName: string;
  collectionSlug: string;
  collectionHref: string;
  season: string;
  designerName: string;
  designerSlug: string;
  designerHref: string;
  challenge: string;
  placement: string;
  year: string;
  project: string;
  citation: string;
}

function winningCreation(
  collectionSlug: string,
  creationSlug: string,
  details: {
    challenge: string;
    placement: string;
    year: string;
    project: string;
    citation: string;
  },
): WinningCreation {
  const creation = requireCreation(collectionSlug, creationSlug);
  return {
    slug: creation.slug,
    name: creation.name,
    type: creation.type,
    description: creation.description,
    materials: creation.materials,
    edition: creation.edition,
    tone: creation.tone,
    mark: creation.mark,
    passportId: creation.passport.id,
    href: creation.href,
    collectionName: creation.collection.name,
    collectionSlug: creation.collection.slug,
    collectionHref: creation.collection.href,
    season: creation.season,
    designerName: creation.designer.name,
    designerSlug: creation.designer.slug,
    designerHref: creation.designer.href,
    challenge: details.challenge,
    placement: details.placement,
    year: details.year,
    project: details.project,
    citation: details.citation,
  };
}

export const WINNING_CREATIONS: readonly WinningCreation[] = [
  winningCreation('velvet-noir', 'velvet-noir-the-cathedral-column', {
    challenge: 'Adorzia Spotlight',
    placement: 'Winner',
    year: '2026',
    project: 'Velvet Noir',
    citation:
      'A hand-finished column gown from Velvet Noir, selected for its sculptural restraint and couture craft.',
  }),
  winningCreation('indigo-lines', 'indigo-lines-loom-stitched-tunic', {
    challenge: 'Circular Design Challenge',
    placement: 'Winner',
    year: '2025',
    project: 'Indigo Lines',
    citation:
      'A hand-loomed tunic from Indigo Lines, honouring circular design and natural dye in indigo and undyed cotton.',
  }),
  winningCreation('city-studies', 'city-studies-the-everyday-coat', {
    challenge: 'The Unfinished Silhouette',
    placement: 'Winner',
    year: '2025',
    project: 'City Studies Tailoring',
    citation:
      'A quietly architectural coat from City Studies Tailoring, revealing the seams and process behind the silhouette.',
  }),
  winningCreation('heritage-weave', 'heritage-weave-indigo-drape', {
    challenge: 'Heritage, Rewoven Challenge',
    placement: 'People’s Choice',
    year: '2025',
    project: 'Heritage Weave',
    citation:
      'An indigo-dyed drape from Heritage Weave, carrying living handloom traditions into a modern wardrobe.',
  }),
];

/* -------------------------------------------------------------------------- */
/* 06: Winner Profiles                                                       */
/* -------------------------------------------------------------------------- */

export interface WinnerProfile {
  id: string;
  placement: string;
  competition: string;
  year: string;
  challenge: string;
  projectTitle: string;
  designer: DirectoryDesigner;
  profileHref: string;
  description: string;
  prize: string;
  quote: string;
  collectionName?: string;
  collectionHref?: string;
}

function winnerProfile(id: string): WinnerProfile {
  const winner = requireWinner(id);
  const designer = requireTalent(winner.designerSlug);
  const profile = requireProfile(designer.slug);
  const collection = firstCollectionFor(designer.slug);
  return {
    id: winner.id,
    placement: winner.placement,
    competition: winner.competition,
    year: winner.year,
    challenge: winner.challenge,
    projectTitle: winner.projectTitle,
    designer,
    profileHref: `/designers/${designer.slug}`,
    description: winner.description,
    prize: winner.prize,
    quote: profile.quote,
    ...(collection
      ? {
          collectionName: collection.name,
          collectionHref: `/collections/${collection.slug}`,
        }
      : {}),
  };
}

export const WINNER_PROFILES: readonly WinnerProfile[] = [
  winnerProfile('winner-mina-park'),
  winnerProfile('winner-thabo-nkosi'),
  winnerProfile('winner-hana-kobayashi'),
  winnerProfile('winner-nia-adeyemi'),
];

/* -------------------------------------------------------------------------- */
/* 07: Previous Editions                                                     */
/* -------------------------------------------------------------------------- */

export interface EditionWinner {
  name: string;
  slug: string;
  href: string;
}

function editionWinner(slug: string): EditionWinner {
  const talent = requireTalent(slug);
  return {
    name: talent.name,
    slug: talent.slug,
    href: `/designers/${talent.slug}`,
  };
}

export interface StyleathonEdition {
  id: string;
  year: string;
  season: string;
  theme: string;
  title: string;
  description: string;
  entries: string;
  challengeCount: number;
  winners: readonly EditionWinner[];
  highlights: readonly string[];
  href: string;
}

export const PREVIOUS_EDITIONS: readonly StyleathonEdition[] = [
  {
    id: 'edition-2025',
    year: '2025',
    season: 'Season 04',
    theme: 'Heritage, Rewoven',
    title: 'Handloom & living craft',
    description:
      'The fourth edition took Styleathon to the loom, asking designers to carry handwoven traditions, natural dyes and maker stories into contemporary wardrobes.',
    entries: '180+ entries',
    challengeCount: 3,
    winners: [
      editionWinner('thabo-nkosi'),
      editionWinner('hana-kobayashi'),
      editionWinner('nia-adeyemi'),
    ],
    highlights: [
      'Circular Design Challenge',
      'The Unfinished Silhouette',
      'Heritage, Rewoven Challenge',
    ],
    href: styleathonHref,
  },
  {
    id: 'edition-2024',
    year: '2024',
    season: 'Season 03',
    theme: 'Material Futures',
    title: 'Material-led design',
    description:
      'A season devoted to responsible materials, natural-dye systems and repair-first construction, judged by an international panel of makers and researchers.',
    entries: '140+ entries',
    challengeCount: 2,
    winners: [
      editionWinner('amara-okafor'),
      editionWinner('zainab-qureshi'),
      editionWinner('sofia-marchetti'),
    ],
    highlights: ['Future Craft Brief', 'Emerging Textiles Brief'],
    href: styleathonHref,
  },
  {
    id: 'edition-2023',
    year: '2023',
    season: 'Season 02',
    theme: 'The Handmade Edition',
    title: 'Craft in the making',
    description:
      'The second edition celebrated hand finishing, traditional techniques and the patient labour behind every seam, with briefs written around craft process.',
    entries: '110+ entries',
    challengeCount: 2,
    winners: [editionWinner('kofi-mensah'), editionWinner('sofia-marchetti')],
    highlights: ['The Handmade Brief', 'Everyday Uniform Challenge'],
    href: styleathonHref,
  },
  {
    id: 'edition-2022',
    year: '2022',
    season: 'Season 01',
    theme: 'First Cut',
    title: 'The debut edition',
    description:
      'The very first Styleathon invited designers to respond to a single open brief: one silhouette, one story, made under a tight creative deadline.',
    entries: '80+ entries',
    challengeCount: 1,
    winners: [editionWinner('maison-lumiere'), editionWinner('zainab-qureshi')],
    highlights: ['First Cut Brief'],
    href: styleathonHref,
  },
];

/* -------------------------------------------------------------------------- */
/* 08: Visit Styleathon                                                      */
/* -------------------------------------------------------------------------- */

export interface VisitStyleathon {
  eyebrow: string;
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  highlights: readonly string[];
  stats: readonly { label: string; value: string }[];
}

export const VISIT_STYLEATHON: VisitStyleathon = {
  eyebrow: 'Inside the Arena',
  title: 'Visit Styleathon',
  description:
    'Step inside Adorzia’s ongoing creative competition: live briefs, an industry judging panel and a community of designers turning original thinking into visible recognition.',
  primaryLabel: 'Visit Styleathon',
  primaryHref: styleathonHref,
  secondaryLabel: 'Browse Challenges',
  secondaryHref: styleathonChallengesHref,
  highlights: [
    'Open to designers at every stage: students, graduates and independent studios.',
    'Live briefs judged by industry voices and the Adorzia community.',
    'Standout work receives editorial spotlights and verified recognition.',
    'Every edition is archived in the Styleathon showcase.',
  ],
  stats: [
    { label: 'Editions', value: String(PREVIOUS_EDITIONS.length + 1) },
    {
      label: 'Briefs in play',
      value: String(
        FEATURED_CHALLENGES.filter(
          (challenge) => challenge.status !== 'Upcoming',
        ).length,
      ),
    },
    {
      label: 'Featured participants',
      value: String(FEATURED_PARTICIPANTS.length),
    },
    { label: 'Winning creations', value: String(WINNING_CREATIONS.length) },
  ],
};

/* -------------------------------------------------------------------------- */
/* 09: Enter Competition                                                     */
/* -------------------------------------------------------------------------- */

export interface EnterCompetition {
  eyebrow: string;
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  steps: readonly { number: string; title: string; description: string }[];
  checklist: readonly string[];
  note: string;
}

export const ENTER_COMPETITION: EnterCompetition = {
  eyebrow: 'Your Next Brief',
  title: 'Enter Competition',
  description:
    'Choose a live Styleathon brief, develop an original response and put your work in front of an industry judging panel and the Adorzia community.',
  primaryLabel: 'Enter Competition',
  primaryHref: styleathonChallengesHref,
  secondaryLabel: 'Visit Styleathon',
  secondaryHref: styleathonHref,
  steps: [
    {
      number: '01',
      title: 'Choose your brief',
      description:
        'Browse live and upcoming Styleathon challenges and read each brief closely before you commit.',
    },
    {
      number: '02',
      title: 'Develop your response',
      description:
        'Create original work, document your process and gather the credits behind every piece.',
    },
    {
      number: '03',
      title: 'Submit before the deadline',
      description:
        'Upload final imagery, process notes and material details directly to the challenge page.',
    },
    {
      number: '04',
      title: 'Judging & recognition',
      description:
        'Industry judges and the community review entries; winners receive prizes, spotlights and verified recognition.',
    },
  ],
  checklist: [
    'Open to designers at every stage: students, graduates and independent studios',
    'Original work created specifically for the brief',
    'Process notes and material credits shared with each entry',
    'Free to enter, with individual and studio submissions welcome',
  ],
  note: 'Entries for live briefs close on the dates listed on each challenge page.',
};
