import {
  COLLECTION_DIRECTORY,
  collectionHouseHref,
  formatCollectionHouse,
  type DirectoryCollection,
} from './collections';
import { getDesignerProfile } from './designerProfiles';
import { DESIGNER_DIRECTORY, type DirectoryDesigner } from './designers';
import {
  COMPETITION_WINNERS,
  DESIGNER_OF_THE_MONTH,
  FEATURED_CREATIVE_ACHIEVEMENTS,
  INDUSTRY_RECOGNITION,
  SPOTLIGHT_EDITION,
} from './spotlight';

function requireDesigner(slug: string): DirectoryDesigner {
  const designer = DESIGNER_DIRECTORY.find((item) => item.slug === slug);
  if (!designer) {
    throw new Error(`Unknown designer slug: ${slug}`);
  }
  return designer;
}

function requireCollection(slug: string): DirectoryCollection {
  const collection = COLLECTION_DIRECTORY.find((item) => item.slug === slug);
  if (!collection) {
    throw new Error(`Unknown collection slug: ${slug}`);
  }
  return collection;
}

function requireProfile(slug: string) {
  const profile = getDesignerProfile(slug);
  if (!profile) {
    throw new Error(`Missing designer profile for ${slug}`);
  }
  return profile;
}

function requireRecognition(id: string) {
  const recognition = INDUSTRY_RECOGNITION.find((item) => item.id === id);
  if (!recognition) {
    throw new Error(`Unknown recognition id: ${id}`);
  }
  return recognition;
}

function requireWinner(id: string) {
  const winner = COMPETITION_WINNERS.find((item) => item.id === id);
  if (!winner) {
    throw new Error(`Unknown competition winner id: ${id}`);
  }
  return winner;
}

function requireAchievement(id: string) {
  const achievement = FEATURED_CREATIVE_ACHIEVEMENTS.find(
    (item) => item.id === id,
  );
  if (!achievement) {
    throw new Error(`Unknown creative achievement id: ${id}`);
  }
  return achievement;
}

const honouree = requireDesigner(DESIGNER_OF_THE_MONTH.designer.slug);
requireProfile(honouree.slug);

/* -------------------------------------------------------------------------- */
/* 01: Featured Awards                                                       */
/* -------------------------------------------------------------------------- */

export interface FeaturedAward {
  id: string;
  name: string;
  organisation: string;
  monogram: string;
  category: string;
  year: string;
  recipient: string;
  recipientSlug: string;
  recipientHref: string;
  citation: string;
  description: string;
  scope: string;
  mark: string;
  tone: string;
  href: string;
}

function featuredRecognition(
  id: string,
  scope: string,
  description: string,
): FeaturedAward {
  const recognition = requireRecognition(id);
  const designer = requireDesigner(recognition.recipientSlug);
  return {
    id: recognition.id,
    name: recognition.programme,
    organisation: recognition.organisation,
    monogram: recognition.monogram,
    category: recognition.category,
    year: recognition.year,
    recipient: recognition.recipient,
    recipientSlug: recognition.recipientSlug,
    recipientHref: recognition.recipientHref,
    citation: recognition.description,
    description,
    scope,
    mark: designer.mark,
    tone: designer.tone,
    href: recognition.recipientHref,
  };
}

export const FEATURED_AWARDS: readonly FeaturedAward[] = [
  {
    id: 'featured-spotlight-honour',
    name: 'Adorzia Spotlight Honour',
    organisation: 'Adorzia',
    monogram: 'AZ',
    category: 'Spotlight Honour',
    year: SPOTLIGHT_EDITION.year,
    recipient: honouree.name,
    recipientSlug: honouree.slug,
    recipientHref: DESIGNER_OF_THE_MONTH.profileHref,
    citation: DESIGNER_OF_THE_MONTH.citation,
    description:
      'Awarded each month to a designer whose craft, point of view and contribution to the community deserve a wider stage.',
    scope: `Monthly · ${SPOTLIGHT_EDITION.season} ${SPOTLIGHT_EDITION.year}`,
    mark: honouree.mark,
    tone: honouree.tone,
    href: '/spotlight/designer-of-the-month',
  },
  featuredRecognition(
    'recognition-ifc-citation',
    'Annual · Industry council jury',
    'A citation for an emerging designer whose material-led couture practice puts craft, traceability and the maker at the centre.',
  ),
  featuredRecognition(
    'recognition-tfl-circular',
    'Annual · Material research panel',
    'An innovation prize for natural-dye systems and repair-first construction that design pieces to be kept, not replaced.',
  ),
  featuredRecognition(
    'recognition-fcwa-fellowship',
    'Annual · West African craft council',
    'A fellowship awarded for carrying handloom traditions into contemporary wardrobes through responsible making.',
  ),
];

/* -------------------------------------------------------------------------- */
/* 06: Recognition Archive                                                   */
/* -------------------------------------------------------------------------- */

export interface RecognitionArchiveEntry {
  id: string;
  year: string;
  title: string;
  recipient: string;
  organisation: string;
  category: string;
  description: string;
  href: string;
}

export const RECOGNITION_ARCHIVE: readonly RecognitionArchiveEntry[] = [
  {
    id: 'archive-spotlight-designer-month',
    year: '2026',
    title: 'Designer of the Month',
    recipient: honouree.name,
    organisation: 'Adorzia',
    category: 'Spotlight Honour',
    description:
      'Named Adorzia’s Designer of the Month for a couture practice that treats material as memory and makes craft visible.',
    href: '/spotlight/designer-of-the-month',
  },
  {
    id: 'archive-ifc-citation',
    year: '2026',
    title: 'Emerging Designer Citation',
    recipient: requireRecognition('recognition-ifc-citation').recipient,
    organisation: requireRecognition('recognition-ifc-citation').organisation,
    category: 'Industry Award',
    description: requireRecognition('recognition-ifc-citation').description,
    href: requireRecognition('recognition-ifc-citation').recipientHref,
  },
  {
    id: 'archive-tfl-circular',
    year: '2026',
    title: 'Circular Innovation Prize',
    recipient: requireRecognition('recognition-tfl-circular').recipient,
    organisation: requireRecognition('recognition-tfl-circular').organisation,
    category: 'Innovation',
    description: requireRecognition('recognition-tfl-circular').description,
    href: requireRecognition('recognition-tfl-circular').recipientHref,
  },
  {
    id: 'archive-tcj-studio-watch',
    year: '2026',
    title: 'Studio to Watch',
    recipient: requireRecognition('recognition-craft-journal').recipient,
    organisation: requireRecognition('recognition-craft-journal').organisation,
    category: 'Editorial',
    description: requireRecognition('recognition-craft-journal').description,
    href: requireRecognition('recognition-craft-journal').recipientHref,
  },
  {
    id: 'archive-styleathon-future-craft',
    year: '2026',
    title: 'Future Craft Brief · Winner',
    recipient: requireWinner('winner-mina-park').designer,
    organisation: 'Adorzia Styleathon',
    category: 'Competition',
    description: requireWinner('winner-mina-park').description,
    href: requireWinner('winner-mina-park').href,
  },
  {
    id: 'archive-velvet-noir',
    year: '2026',
    title: 'Defining Collection of the Season',
    recipient: 'Velvet Noir',
    organisation: 'Adorzia Editorial',
    category: 'Editorial',
    description: requireAchievement('achievement-velvet-noir').description,
    href: '/collections/velvet-noir',
  },
  {
    id: 'archive-fcwa-fellowship',
    year: '2025',
    title: 'Heritage Craft Fellowship',
    recipient: requireRecognition('recognition-fcwa-fellowship').recipient,
    organisation: requireRecognition('recognition-fcwa-fellowship')
      .organisation,
    category: 'Fellowship',
    description: requireRecognition('recognition-fcwa-fellowship').description,
    href: requireRecognition('recognition-fcwa-fellowship').recipientHref,
  },
  {
    id: 'archive-thabo-circular-challenge',
    year: '2025',
    title: 'Circular Design Challenge · Winner',
    recipient: requireWinner('winner-thabo-nkosi').designer,
    organisation: 'Adorzia Spotlight',
    category: 'Competition',
    description: requireWinner('winner-thabo-nkosi').description,
    href: requireWinner('winner-thabo-nkosi').href,
  },
  {
    id: 'archive-styleathon-unfinished',
    year: '2025',
    title: 'The Unfinished Silhouette · Winner',
    recipient: requireWinner('winner-hana-kobayashi').designer,
    organisation: 'Adorzia Styleathon',
    category: 'Competition',
    description: requireWinner('winner-hana-kobayashi').description,
    href: requireWinner('winner-hana-kobayashi').href,
  },
  {
    id: 'archive-styleathon-peoples-choice',
    year: '2025',
    title: 'Heritage, Rewoven Challenge · People’s Choice',
    recipient: requireWinner('winner-nia-adeyemi').designer,
    organisation: 'Adorzia Styleathon',
    category: 'Competition',
    description: requireWinner('winner-nia-adeyemi').description,
    href: requireWinner('winner-nia-adeyemi').href,
  },
  {
    id: 'archive-couture-craft-award',
    year: '2025',
    title: 'Couture Craft Award',
    recipient: 'Amara Okafor',
    organisation: 'Nigeria Fashion Council',
    category: 'Craft Award',
    description:
      'Recognised for hand-finished couture that carries material memory through every seam and silhouette.',
    href: '/designers/amara-okafor',
  },
  {
    id: 'archive-menswear-craft-award',
    year: '2025',
    title: 'Menswear Craft Award',
    recipient: 'Kofi Mensah',
    organisation: 'Ghana Fashion Council',
    category: 'Craft Award',
    description:
      'Recognised for modern tailoring that moves with ease between heritage and the everyday.',
    href: '/designers/kofi-mensah',
  },
  {
    id: 'archive-emerging-showcase',
    year: '2025',
    title: 'Emerging Talent Showcase · Selected Designer',
    recipient: 'Mina Park',
    organisation: 'Adorzia',
    category: 'Spotlight Honour',
    description:
      'Selected for the emerging talent cohort in recognition of a singular point of view in sculptural accessories.',
    href: '/designers/mina-park',
  },
  {
    id: 'archive-innovation-bridal',
    year: '2024',
    title: 'Innovation in Bridal',
    recipient: 'Zainab Qureshi',
    organisation: 'International Fashion Forum',
    category: 'Industry Award',
    description:
      'Honoured for rethinking heirloom embroidery as luminous, contemporary bridal silhouettes.',
    href: '/designers/zainab-qureshi',
  },
  {
    id: 'archive-innovation-couture',
    year: '2024',
    title: 'Innovation in Couture',
    recipient: 'Maison Lumière',
    organisation: 'International Fashion Forum',
    category: 'Industry Award',
    description:
      'Honoured for a sculptural couture language shaped by light, crinoline and movement.',
    href: '/designers/maison-lumiere',
  },
  {
    id: 'archive-designer-to-watch',
    year: '2024',
    title: 'Designer to Watch',
    recipient: 'Sofia Marchetti',
    organisation: 'Adorzia',
    category: 'Spotlight Honour',
    description:
      'Named a designer to watch for refined everyday luxury with an archival Italian sensibility.',
    href: '/designers/sofia-marchetti',
  },
];

/* -------------------------------------------------------------------------- */
/* 02: Award Categories                                                      */
/* -------------------------------------------------------------------------- */

export interface AwardCategory {
  id: string;
  name: string;
  description: string;
  count: number;
  href: string;
  ctaLabel: string;
  mark: string;
  tone: string;
}

function archiveCount(categories: readonly string[]) {
  return RECOGNITION_ARCHIVE.filter((entry) =>
    categories.includes(entry.category),
  ).length;
}

export const AWARD_CATEGORIES: readonly AwardCategory[] = [
  {
    id: 'category-spotlight-honours',
    name: 'Spotlight Honours',
    description:
      'Monthly and seasonal honours celebrating the designers, collections and emerging voices defining the Adorzia Spotlight.',
    count: archiveCount(['Spotlight Honour']),
    href: '/spotlight',
    ctaLabel: 'Explore Spotlight',
    mark: 'SH',
    tone: 'from-[#987367] via-[#d6b7a2] to-[#e6d6c7]',
  },
  {
    id: 'category-industry-awards',
    name: 'Industry Awards',
    description:
      'Recognitions conferred by fashion councils, publications and international forums beyond the Adorzia platform.',
    count: archiveCount(['Industry Award']),
    href: '/designers',
    ctaLabel: 'Meet the Designers',
    mark: 'IA',
    tone: 'from-[#6e5d69] via-[#ad98a1] to-[#e5d9d0]',
  },
  {
    id: 'category-craft-atelier',
    name: 'Craft & Atelier',
    description:
      'Fellowships and craft awards for handwork, heritage techniques and material-led ateliers.',
    count: archiveCount(['Craft Award', 'Fellowship']),
    href: '/collections',
    ctaLabel: 'Explore Collections',
    mark: 'CA',
    tone: 'from-[#a8735a] via-[#d6a88d] to-[#ecd8c1]',
  },
  {
    id: 'category-innovation',
    name: 'Innovation & Sustainability',
    description:
      'Prizes for circular design, natural dyes and responsible systems that rethink how clothing is made.',
    count: archiveCount(['Innovation']),
    href: '/design-passport',
    ctaLabel: 'Explore Design Passports',
    mark: 'IS',
    tone: 'from-[#59664f] via-[#8f9a74] to-[#d5c9a3]',
  },
  {
    id: 'category-styleathon',
    name: 'Styleathon Competitions',
    description:
      'Honours awarded through live Adorzia creative challenges judged by the community and industry panel.',
    count: archiveCount(['Competition']),
    href: '/styleathon/challenges',
    ctaLabel: 'Explore Challenges',
    mark: 'SC',
    tone: 'from-[#7a5563] via-[#b78f9d] to-[#ead9df]',
  },
  {
    id: 'category-editorial',
    name: 'Editorial Recognition',
    description:
      'Selections and citations from the Adorzia editorial desk and partner publications.',
    count: archiveCount(['Editorial']),
    href: '/editorial',
    ctaLabel: 'Read the Journal',
    mark: 'ER',
    tone: 'from-[#4c5a52] via-[#88998c] to-[#d6d3bf]',
  },
];

/* -------------------------------------------------------------------------- */
/* 03: Award Recipients                                                      */
/* -------------------------------------------------------------------------- */

export interface AwardRecipient {
  id: string;
  award: string;
  organisation: string;
  year: string;
  category: string;
  work: string;
  citation: string;
  designer: DirectoryDesigner;
  profileHref: string;
}

function awardRecipient(
  id: string,
  designerSlug: string,
  details: {
    award: string;
    organisation: string;
    year: string;
    category: string;
    work: string;
    citation: string;
  },
): AwardRecipient {
  const designer = requireDesigner(designerSlug);
  return {
    id,
    award: details.award,
    organisation: details.organisation,
    year: details.year,
    category: details.category,
    work: details.work,
    citation: details.citation,
    designer,
    profileHref: `/designers/${designer.slug}`,
  };
}

export const AWARD_RECIPIENTS: readonly AwardRecipient[] = [
  awardRecipient('recipient-ifc-citation', 'amara-okafor', {
    award: 'Emerging Designer Citation',
    organisation: 'International Fashion Council',
    year: '2026',
    category: 'Industry Award',
    work: 'Velvet Noir',
    citation: requireRecognition('recognition-ifc-citation').description,
  }),
  awardRecipient('recipient-tfl-circular', 'thabo-nkosi', {
    award: 'Circular Innovation Prize',
    organisation: 'Textile Futures Lab',
    year: '2026',
    category: 'Innovation',
    work: 'Indigo Lines',
    citation: requireRecognition('recognition-tfl-circular').description,
  }),
  awardRecipient('recipient-tcj-studio-watch', 'maison-lumiere', {
    award: 'Studio to Watch',
    organisation: 'The Craft Journal',
    year: '2026',
    category: 'Editorial',
    work: 'Atelier No. 9',
    citation: requireRecognition('recognition-craft-journal').description,
  }),
  awardRecipient('recipient-fcwa-fellowship', 'nia-adeyemi', {
    award: 'Heritage Craft Fellowship',
    organisation: 'Fashion Council of West Africa',
    year: '2025',
    category: 'Fellowship',
    work: 'Heritage, Rewoven',
    citation: requireRecognition('recognition-fcwa-fellowship').description,
  }),
  awardRecipient('recipient-mina-park', 'mina-park', {
    award: 'Future Craft Brief · Winner',
    organisation: 'Adorzia Styleathon',
    year: '2026',
    category: 'Competition',
    work: requireWinner('winner-mina-park').projectTitle,
    citation: requireWinner('winner-mina-park').description,
  }),
  awardRecipient('recipient-hana-kobayashi', 'hana-kobayashi', {
    award: 'The Unfinished Silhouette · Winner',
    organisation: 'Adorzia Styleathon',
    year: '2025',
    category: 'Competition',
    work: requireWinner('winner-hana-kobayashi').projectTitle,
    citation: requireWinner('winner-hana-kobayashi').description,
  }),
];

/* -------------------------------------------------------------------------- */
/* 04: Recognized Collections                                                */
/* -------------------------------------------------------------------------- */

export interface RecognizedCollection {
  slug: string;
  name: string;
  house: string;
  houseHref: string;
  category: string;
  season: string;
  year: number;
  description: string;
  lookCount: number;
  mark: string;
  tone: string;
  verified: boolean;
  honour: string;
  award: string;
  citation: string;
  href: string;
}

function recognizedCollection(
  slug: string,
  honour: string,
  award: string,
  citation: string,
): RecognizedCollection {
  const collection = requireCollection(slug);
  return {
    slug: collection.slug,
    name: collection.name,
    house: formatCollectionHouse(collection),
    houseHref: collectionHouseHref(collection),
    category: collection.category,
    season: collection.season,
    year: collection.year,
    description: collection.description,
    lookCount: collection.lookCount,
    mark: collection.mark,
    tone: collection.tone,
    verified: collection.verified,
    honour,
    award,
    citation,
    href: `/collections/${collection.slug}`,
  };
}

export const RECOGNIZED_COLLECTIONS: readonly RecognizedCollection[] = [
  recognizedCollection(
    'velvet-noir',
    'Defining Collection of the Season',
    'Adorzia Editorial Honour',
    'A study in shadow and sheen: twelve hand-finished evening silhouettes that show couture restraint at its most confident.',
  ),
  recognizedCollection(
    'atelier-no-9',
    'Studio to Watch',
    'The Craft Journal',
    'Maison Lumière’s light-filled couture chapter, where crinoline and silk are handled with sculptural precision.',
  ),
  recognizedCollection(
    'heritage-rewoven',
    'Craft Honour',
    'Heritage Craft Fellowship',
    'Hand-loomed textiles and natural dyes reimagined for a contemporary resort wardrobe, made with Oja Collective.',
  ),
  recognizedCollection(
    'indigo-lines',
    'Circular Design Award',
    'Circular Innovation Prize',
    'Circular design and natural dyeing in indigo and undyed cotton, built for repair and made to be kept season after season.',
  ),
  recognizedCollection(
    'the-quiet-form',
    'Reader Favourite',
    'Adorzia Editorial',
    'Vela Studio’s quiet tailoring softened with washed silks: an architectural wardrobe with nothing left to prove.',
  ),
  recognizedCollection(
    'modern-heirlooms',
    'Bridal Craft Citation',
    'India Fashion Council',
    'Hand-embroidered bridal heirlooms that carry the craft and stories of generations into the present.',
  ),
];

/* -------------------------------------------------------------------------- */
/* 05: Recognized Designers                                                  */
/* -------------------------------------------------------------------------- */

export interface RecognizedDesigner {
  designer: DirectoryDesigner;
  profileHref: string;
  headline: string;
  citation: string;
  honours: readonly { year: string; title: string; organisation: string }[];
  awardCount: number;
  publishedCollections: number;
  collectionName: string;
  collectionHref: string;
}

function recognizedDesigner(
  slug: string,
  collectionSlug: string,
  headline: string,
  citation: string,
): RecognizedDesigner {
  const designer = requireDesigner(slug);
  const profile = requireProfile(slug);
  const collection = requireCollection(collectionSlug);
  return {
    designer,
    profileHref: `/designers/${designer.slug}`,
    headline,
    citation,
    honours: profile.awards,
    awardCount: profile.awards.length,
    publishedCollections: designer.collections,
    collectionName: collection.name,
    collectionHref: `/collections/${collection.slug}`,
  };
}

export const RECOGNIZED_DESIGNERS: readonly RecognizedDesigner[] = [
  recognizedDesigner(
    'amara-okafor',
    'velvet-noir',
    'Designer of the Month · March 2026',
    'For a material-led couture practice and the Velvet Noir collection, recognised across Adorzia and the International Fashion Council.',
  ),
  recognizedDesigner(
    'maison-lumiere',
    'atelier-no-9',
    'Studio to Watch · 2026',
    'For a couture chapter built on light and movement, named Studio to Watch and honoured for Atelier No. 9.',
  ),
  recognizedDesigner(
    'thabo-nkosi',
    'indigo-lines',
    'Circular Innovation Prize · 2026',
    'For natural-dye systems and repair-first construction that put circular design into daily practice.',
  ),
  recognizedDesigner(
    'nia-adeyemi',
    'heritage-weave',
    'Heritage Craft Fellowship · 2025',
    'For carrying handloom traditions into contemporary wardrobes through responsible, community-rooted making.',
  ),
  recognizedDesigner(
    'hana-kobayashi',
    'city-studies',
    'The Unfinished Silhouette · Winner · 2025',
    'For precise everyday tailoring and The Unfinished Silhouette, a study in visible construction and restraint.',
  ),
  recognizedDesigner(
    'kofi-mensah',
    'midnight-tailoring',
    'Menswear Craft Award · 2025',
    'For modern menswear tailoring that moves with ease between heritage and the everyday.',
  ),
];
