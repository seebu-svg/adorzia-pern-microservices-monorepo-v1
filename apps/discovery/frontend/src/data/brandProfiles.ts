import {
  BRAND_COLLABORATIONS,
  BRAND_COLLECTIONS,
  BRAND_DIRECTORY,
  type BrandCategory,
  type DirectoryBrand,
} from './brands';
import { DESIGNER_DIRECTORY, type DirectoryDesigner } from './designers';
import { EXTRA_TALENT_DESIGNERS } from './emergingTalent';

export interface BrandVerification {
  status: string;
  verifiedSince: string;
  lastReviewed: string;
  checks: string[];
}

export interface BrandPillar {
  label: string;
  value: string;
}

export interface BrandDirector {
  name: string;
  slug: string;
  role: string;
  since: string;
  bio: string;
  mark: string;
  tone: string;
  verified: boolean;
  specialisation: string;
}

export interface TeamMember {
  name: string;
  slug: string;
  role: string;
  focus: string;
  mark: string;
  tone: string;
  since: string;
  verified: boolean;
}

export interface PreviousDesigner {
  name: string;
  slug: string;
  role: string;
  period: string;
  contribution: string;
  credit: string;
  passportId: string;
}

export interface BrandCollectionRecord {
  name: string;
  slug: string;
  season: string;
  category: BrandCategory;
  description: string;
  lookCount: number;
  tone: string;
}

export interface BrandArchiveEntry {
  name: string;
  slug: string;
  season: string;
  year: number;
  description: string;
  lookCount: number;
  tone: string;
}

export interface BrandCollabRecord {
  title: string;
  slug: string;
  designer: string;
  designerSlug: string;
  year: string;
  description: string;
  tone: string;
}

export interface BrandContributor {
  name: string;
  role: string;
  craft: string;
  initials: string;
  tone: string;
}

export interface BrandPassportRecord {
  id: string;
  piece: string;
  collection: string;
  issued: string;
  status: string;
}

export interface BrandOpportunity {
  title: string;
  slug: string;
  type: string;
  description: string;
  location: string;
  commitment: string;
  brief: string;
}

export interface BrandEditorialEntry {
  type: string;
  title: string;
  description: string;
  slug: string;
  date: string;
}

export interface BrandFilmEntry {
  title: string;
  category: string;
  duration: string;
  description: string;
}

export interface BrandContact {
  email: string;
  pressEmail: string;
  phone: string;
  headquarters: string;
  hours: string;
}

export interface BrandSocialLink {
  label: string;
  handle: string;
  href: string;
}

export interface BrandProfile extends DirectoryBrand {
  overview: string[];
  verification: BrandVerification;
  story: string[];
  philosophyQuote: string;
  pillars: BrandPillar[];
  creativeDirector: BrandDirector;
  team: TeamMember[];
  previousDesigners: PreviousDesigner[];
  latestCollections: BrandCollectionRecord[];
  archive: BrandArchiveEntry[];
  collaborations: BrandCollabRecord[];
  contributors: BrandContributor[];
  passports: BrandPassportRecord[];
  opportunities: BrandOpportunity[];
  editorial: BrandEditorialEntry[];
  films: BrandFilmEntry[];
  contact: BrandContact;
  socials: BrandSocialLink[];
  website: string;
  followers: number;
}

interface BrandVoice {
  silhouettes: string;
  materials: string;
  palette: string;
  philosophy: string;
  story: readonly [string, string];
  collectionNames: readonly [string, string, string];
  archiveNames: readonly [string, string, string, string];
  pieces: readonly [string, string, string];
}

const BRAND_VOICES: Record<BrandCategory, BrandVoice> = {
  'Ready-to-Wear': {
    silhouettes:
      'Relaxed tailoring, considered proportions and quietly architectural layers.',
    materials: 'Washed cotton, summer wool and recycled silk blends.',
    palette: 'Stone, ink and muted olive.',
    philosophy:
      'Good design belongs in real life — clothes made to be worn often and remembered for how they feel.',
    story: [
      'The house began with a simple question: what does a modern wardrobe actually need? Every collection starts from the pieces people reach for first and works outward — refining cut, weight and finish until nothing is left to remove.',
      'Each season is developed slowly in the studio, with fabric studies and fittings guiding the final silhouette. The result is a wardrobe of quiet, enduring pieces designed to live beyond a single season.',
    ],
    collectionNames: ['Quiet Hours', 'The Long Table', 'Soft Utility'],
    archiveNames: [
      'First Fittings',
      'Everyday Studies',
      'Line & Form',
      'Linen Season',
    ],
    pieces: [
      'The Everyday Coat',
      'Washed Silk Shirt',
      'Soft Structure Trouser',
    ],
  },
  'Couture & Bridal': {
    silhouettes:
      'Sculpted columns, sweeping trains and hand-finished ceremonial forms.',
    materials:
      'Hand-finished silks, structured crinoline and heirloom embroidery.',
    palette: 'Ivory, oxblood and warm antique gold.',
    philosophy:
      'A couture piece should feel like a kept promise — precise, personal and made to outlast the moment.',
    story: [
      'Every piece begins with the person who will wear it — a conversation, a set of measurements and a sketch that slowly becomes real.',
      'The atelier works in hand-finished silks, structured crinoline and heirloom embroidery, with fittings that honour the body and the occasion. Each garment passes through several pairs of hands before it is signed off.',
    ],
    collectionNames: [
      'Letters to the Bride',
      'Ceremony Notes',
      'The Golden Hour',
    ],
    archiveNames: [
      'First Lace',
      'Hand-Finished Studies',
      'The Veil Series',
      'Atelier Reserve',
    ],
    pieces: ['First Light Gown', 'Oxblood Column', 'Heirloom Veil'],
  },
  Menswear: {
    silhouettes:
      'Modern tailoring, eased shoulders and confident, clean lines.',
    materials: 'Wool suiting, textured linen and hand-finished leather.',
    palette: 'Charcoal, sand and deep forest green.',
    philosophy:
      'Tailoring is a conversation between structure and ease — confidence without noise.',
    story: [
      'The house was built around a tailoring bench, a roll of chalk and a belief that a jacket should move with the person wearing it.',
      'Patterns are developed in-house and tested through fittings, balancing traditional construction with a lighter, more contemporary ease. Every season revisits the same core shapes with fresh cloth and a sharper hand.',
    ],
    collectionNames: ['Modern Ease', 'Architecture Notes', 'Quiet Tailoring'],
    archiveNames: [
      'First Cut',
      'Bench Studies',
      'The Jacket Series',
      'Winter Cloth',
    ],
    pieces: ['The Unstructured Jacket', 'Linen Ease Suit', 'Midnight Overcoat'],
  },
  'Luxury Pret': {
    silhouettes:
      'Floor-skimming kaftans, refined separates and richly detailed silhouettes.',
    materials: 'Hand-loomed silk, zardozi embroidery and fluid georgette.',
    palette: 'Emerald, deep burgundy and muted gold.',
    philosophy:
      'Everyday luxury should feel effortless — craftsmanship embedded into pieces you reach for again and again.',
    story: [
      'The house brings together regional craft and a modern sense of occasion, creating pieces that move easily between festive evenings and everyday elegance.',
      'Embroidery is developed by hand with artisan partners, while silhouettes are kept light and fluid so the work feels effortless to wear. Each drop is produced in limited runs.',
    ],
    collectionNames: ['Festive Edit', 'Modern Heirlooms', 'Noor Nights'],
    archiveNames: [
      'First Zardozi',
      'Drape Studies',
      'The Kaftan Series',
      'Atelier Festive',
    ],
    pieces: ['Gold Thread Kaftan', 'Emerald Drape', 'Festive Noor'],
  },
  'Heritage Craft': {
    silhouettes:
      'Hand-woven drapes, tactile layers and sculptural proportions.',
    materials: 'Indigo-dyed cotton, natural fibres and hand-loomed textiles.',
    palette: 'Indigo, terracotta and raw unbleached cream.',
    philosophy:
      'Every thread carries a story — design should honour the hands and traditions behind the cloth.',
    story: [
      'The house works directly with weavers, dyers and artisans, translating living traditions into a contemporary wardrobe without losing the hand behind the cloth.',
      'Each drop is small and intentional, made with natural dyes and hand-loomed fabric so that the story of the maker stays woven into the piece. Artisans are credited by name across every release.',
    ],
    collectionNames: ['Woven Lines', 'Natural Selvedge', 'Threads & Hands'],
    archiveNames: [
      'First Loom',
      'Indigo Studies',
      'The Weaver Series',
      'Earth & Fibre',
    ],
    pieces: ['Loom-Stitched Tunic', 'Indigo Drape', 'Raw Selvedge Wrap'],
  },
  'Sustainable Fashion': {
    silhouettes:
      'Timeless classics, reworked surplus and considered multi-wear layers.',
    materials: 'Deadstock fabric, regenerative fibres and plant-based dyes.',
    palette: 'Moss, clay and undyed ecru.',
    philosophy:
      'The most sustainable garment is the one you keep wearing — beauty with responsibility built in.',
    story: [
      'The house sees every decision as an opportunity to lighten the footprint of getting dressed: traceable fibres, plant-based dyes and patterns cut to waste less.',
      'Collections are released slowly and designed to layer across seasons, encouraging a wardrobe that stays useful and loved for years. Materials are documented from source to finished piece.',
    ],
    collectionNames: ['Made to Be Kept', 'Root & Stem', 'Circular Wardrobe'],
    archiveNames: [
      'First Fibre',
      'Plant Dye Studies',
      'The Reuse Series',
      'Slow Season',
    ],
    pieces: ['Circular Coat', 'Regenerative Linen Dress', 'Garden Dyed Shirt'],
  },
  Accessories: {
    silhouettes:
      'Sculptural bags, bold jewellery and considered finishing touches.',
    materials:
      'Vegetable-tanned leather, recycled brass and hand-turned resin.',
    palette: 'Onyx, pearl white and burnished bronze.',
    philosophy:
      'Accessories are the punctuation of a look — small objects that carry immense character.',
    story: [
      'The house approaches accessories as small architecture: forms are carved, cast and refined until they feel both expressive and effortless to live with.',
      'Each piece is made in small runs with recycled brass, vegetable-tanned leather and hand-turned resin, finished by hand and numbered for its edition.',
    ],
    collectionNames: ['Form & Silence', 'Modern Artefacts', 'Small Monuments'],
    archiveNames: [
      'First Cast',
      'Form Studies',
      'The Brass Series',
      'Resin & Stone',
    ],
    pieces: ['Sculpted Bag 01', 'Bronze Cuff', 'Ear Study'],
  },
};

const STUDIO_TONES = [
  'from-[#987367] via-[#d6b7a2] to-[#e6d6c7]',
  'from-[#3b514c] via-[#769187] to-[#d2d3bd]',
  'from-[#6e5d69] via-[#ad98a1] to-[#e5d9d0]',
  'from-[#9d6b63] via-[#d3a48f] to-[#f0dcc4]',
  'from-[#59664f] via-[#8f9a74] to-[#d5c9a3]',
  'from-[#3f4652] via-[#7a8494] to-[#d3d5d2]',
] as const;

const LATEST_SEASONS = [
  'Spring / Summer 2026',
  'Couture 2026',
  'Resort 2026',
] as const;

const ARCHIVE_SEASONS = [
  'Autumn / Winter 2025',
  'Spring / Summer 2025',
  'Resort 2025',
  'Festive 2024',
] as const;

const PASSPORT_ISSUED = ['12 Jan 2026', '04 Sep 2025', '21 May 2025'] as const;

const TEAM_ROLES = [
  'Head of Design',
  'Senior Designer',
  'Atelier Manager',
  'Textile Developer',
] as const;

const PREVIOUS_ROLES = [
  'Former Head of Design',
  'Guest Designer',
  'Founding Pattern Cutter',
] as const;

const CONTRIBUTOR_NAMES = [
  'Ifeoma Nwosu',
  'Matteo Ricci',
  'Leila Haddad',
  'Jonas Berg',
  'Yuki Tanaka',
  'Sofia Alvarez',
  'Noor Rahman',
  'Dario Conti',
] as const;

const CONTRIBUTOR_ROLES = [
  {
    role: 'Fashion Stylist',
    craft: 'Look styling and campaign direction',
  },
  {
    role: 'Campaign Photographer',
    craft: 'Editorial and lookbook photography',
  },
  {
    role: 'Makeup Artist',
    craft: 'Beauty direction and backstage artistry',
  },
  {
    role: 'Textile Artisan',
    craft: 'Hand finishing and surface embellishment',
  },
] as const;

const DESIGNER_POOL: readonly DirectoryDesigner[] = [
  ...DESIGNER_DIRECTORY,
  ...EXTRA_TALENT_DESIGNERS,
].filter(
  (designer) => !BRAND_DIRECTORY.some((brand) => brand.slug === designer.slug),
);

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function initialsOf(name: string) {
  return name
    .split(' ')
    .map((part) => part.charAt(0))
    .join('')
    .toUpperCase();
}

function poolDesigner(step: number): DirectoryDesigner {
  const size = DESIGNER_POOL.length;
  if (size === 0) return DESIGNER_DIRECTORY[0];
  const index = ((step % size) + size) % size;
  return DESIGNER_POOL[index] ?? DESIGNER_DIRECTORY[0];
}

function brandPassportId(brand: DirectoryBrand, offset: number) {
  const seed = 523 + brand.name.length * 37 + offset * 149;
  return `ADZ-${brand.foundedYear + 1}-${String(seed).padStart(4, '0')}`;
}

function buildBrandProfile(brand: DirectoryBrand, index: number): BrandProfile {
  const voice = BRAND_VOICES[brand.category];
  const offset = index * 7;
  const paletteLead = voice.palette.split(',')[0]?.toLowerCase() ?? 'signature';
  const materialLead =
    voice.materials.split(',')[0]?.toLowerCase() ?? 'considered materials';
  const silhouetteLead = voice.silhouettes.toLowerCase().replace(/\.$/, '');
  const handle = brand.slug.replaceAll('-', '');
  const website = `https://${handle}.com`;

  const directorDesigner = poolDesigner(offset);
  const directedSince = String(Math.min(brand.foundedYear + 1, 2025));
  const creativeDirector: BrandDirector = {
    name: directorDesigner.name,
    slug: directorDesigner.slug,
    role: 'Creative Director',
    since: directedSince,
    bio: `${directorDesigner.name} has led ${brand.name} as Creative Director since ${directedSince}, translating the house's ${paletteLead} world into collections shaped by ${materialLead}. Working between ${brand.city} and a practice rooted in ${directorDesigner.specialisation.toLowerCase()}, ${directorDesigner.name} keeps each release small, deliberate and closely credited.`,
    mark: directorDesigner.mark,
    tone: directorDesigner.tone,
    verified: directorDesigner.verified,
    specialisation: directorDesigner.specialisation,
  };

  const team: TeamMember[] = TEAM_ROLES.map((role, teamIndex) => {
    const designer = poolDesigner(offset + 1 + teamIndex);
    return {
      name: designer.name,
      slug: designer.slug,
      role,
      focus: `${designer.specialisation} · ${designer.city}`,
      mark: designer.mark,
      tone: designer.tone,
      since: String(Math.max(brand.foundedYear + 1, 2019) + (teamIndex % 3)),
      verified: designer.verified,
    };
  });

  const existingCollections = BRAND_COLLECTIONS.filter(
    (collection) => collection.brandSlug === brand.slug,
  );
  const latestCollections: BrandCollectionRecord[] = existingCollections.map(
    (collection) => ({
      name: collection.name,
      slug: collection.slug,
      season: collection.season,
      category: collection.category,
      description: collection.description,
      lookCount: collection.lookCount,
      tone: collection.tone,
    }),
  );
  let sequence = 0;
  for (const name of voice.collectionNames) {
    if (latestCollections.length >= 3) break;
    const slug = `${brand.slug}-${slugify(name)}`;
    if (latestCollections.some((collection) => collection.slug === slug)) {
      continue;
    }
    latestCollections.push({
      name,
      slug,
      season: LATEST_SEASONS[sequence % LATEST_SEASONS.length] ?? 'Resort 2026',
      category: brand.category,
      description: `A ${brand.category.toLowerCase()} collection shaped by ${materialLead} and a ${paletteLead} palette.`,
      lookCount: 10 + sequence * 3 + (brand.collections % 4),
      tone:
        sequence === 0
          ? brand.tone
          : (STUDIO_TONES[(index + sequence) % STUDIO_TONES.length] ??
            brand.tone),
    });
    sequence += 1;
  }

  const archive: BrandArchiveEntry[] = voice.archiveNames.map(
    (name, archiveIndex) => ({
      name,
      slug: `${brand.slug}-${slugify(name)}`,
      season:
        ARCHIVE_SEASONS[archiveIndex % ARCHIVE_SEASONS.length] ??
        'Archive release',
      year: Math.max(brand.foundedYear, 2025 - archiveIndex),
      description: `An earlier chapter from ${brand.name}, exploring ${materialLead} and the house's ${paletteLead} palette.`,
      lookCount: 8 + archiveIndex * 4 + (brand.collections % 3),
      tone:
        STUDIO_TONES[(index + archiveIndex + 2) % STUDIO_TONES.length] ??
        brand.tone,
    }),
  );

  const previousDesigners: PreviousDesigner[] = PREVIOUS_ROLES.map(
    (role, previousIndex) => {
      const designer = poolDesigner(offset + 5 + previousIndex);
      return {
        name: designer.name,
        slug: designer.slug,
        role,
        period: `${brand.foundedYear + 1 + previousIndex} — ${brand.foundedYear + 3 + previousIndex}`,
        contribution: `Contributed to early ${brand.category.toLowerCase()} collections and helped shape the house's ${paletteLead} palette.`,
        credit:
          latestCollections[previousIndex % latestCollections.length]?.name ??
          brand.name,
        passportId: brandPassportId(brand, 3 + previousIndex),
      };
    },
  );

  const existingCollaborations = BRAND_COLLABORATIONS.filter(
    (collaboration) => collaboration.brandSlug === brand.slug,
  );
  const collaborations: BrandCollabRecord[] = existingCollaborations
    .slice(0, 2)
    .map((collaboration) => ({
      title: collaboration.title,
      slug: collaboration.slug,
      designer: collaboration.designer,
      designerSlug: collaboration.designerSlug,
      year: collaboration.year,
      description: collaboration.description,
      tone: collaboration.tone,
    }));
  const usedDesigners = new Set(
    collaborations.map((collaboration) => collaboration.designerSlug),
  );
  let collabStep = 8;
  while (collaborations.length < 3) {
    const designer = poolDesigner(offset + collabStep);
    collabStep += 1;
    if (usedDesigners.has(designer.slug)) continue;
    usedDesigners.add(designer.slug);
    collaborations.push({
      title: `${brand.name} × ${designer.name}`,
      slug: `${brand.slug}-${designer.slug}`,
      designer: designer.name,
      designerSlug: designer.slug,
      year: collabStep % 2 === 0 ? '2026' : '2025',
      description: `A limited ${brand.category.toLowerCase()} collaboration pairing ${brand.name}'s house codes with ${designer.name}'s ${designer.specialisation.toLowerCase()} practice.`,
      tone: designer.tone,
    });
  }

  const contributors: BrandContributor[] = CONTRIBUTOR_ROLES.map(
    (entry, contributorIndex) => {
      const name =
        CONTRIBUTOR_NAMES[
          (index + contributorIndex) % CONTRIBUTOR_NAMES.length
        ] ?? CONTRIBUTOR_NAMES[0];
      return {
        name,
        role: entry.role,
        craft: entry.craft,
        initials: initialsOf(name),
        tone:
          STUDIO_TONES[(index + contributorIndex + 2) % STUDIO_TONES.length] ??
          STUDIO_TONES[0],
      };
    },
  );

  const passports: BrandPassportRecord[] = voice.pieces.map(
    (piece, passportIndex) => ({
      id: brandPassportId(brand, passportIndex),
      piece,
      collection:
        latestCollections[passportIndex % latestCollections.length]?.name ??
        piece,
      issued:
        PASSPORT_ISSUED[passportIndex % PASSPORT_ISSUED.length] ??
        '12 Jan 2026',
      status: brand.verified ? 'Verified' : 'In review',
    }),
  );

  const opportunityTemplates = [
    {
      title: `${brand.category} Capsule Collaboration`,
      type: 'Freelance Collaborations',
      description: `${brand.name} is looking for a designer to co-create a limited capsule that extends the house's ${paletteLead} world.`,
      commitment: '3-month project',
      brief: `Seeking ${brand.seekingFor || `${brand.category.toLowerCase()} design and pattern development`}.`,
      onSite: false,
    },
    {
      title: `Open Brief: ${brand.seekingFor || `${brand.category} Collection Development`}`,
      type: 'Design Commissions',
      description: `A focused commission to develop original work for an upcoming ${brand.name} release.`,
      commitment: 'Per project',
      brief:
        'Open to designers at any career stage with a strong material or silhouette point of view.',
      onSite: false,
    },
    {
      title: 'Design Studio Residency',
      type: brand.seekingDesigners
        ? 'Paid Design Projects'
        : 'Career Opportunities',
      description: `Join the ${brand.name} studio in ${brand.city} for a paid residency supporting an upcoming collection from concept to final look.`,
      commitment: '6-month residency',
      brief: `Work alongside the ${brand.name} design team on a seasonal collection.`,
      onSite: true,
    },
  ] as const;

  const opportunities: BrandOpportunity[] = opportunityTemplates.map(
    (template) => ({
      title: template.title,
      slug: `${brand.slug}-${slugify(template.title)}`,
      type: template.type,
      description: template.description,
      location: template.onSite
        ? `${brand.city} · On-site`
        : `${brand.city} · Hybrid`,
      commitment: template.commitment,
      brief: template.brief,
    }),
  );

  const editorial: BrandEditorialEntry[] = [
    {
      type: 'Brand story',
      title: `Inside ${brand.name}: the making of a house`,
      description: `How ${brand.name} turned ${brand.tagline.toLowerCase().replace(/\.$/, '')} into a working studio in ${brand.city}.`,
      slug: `${brand.slug}-story`,
      date: '14 Feb 2026',
    },
    {
      type: 'Interview',
      title: `A conversation with ${creativeDirector.name}`,
      description: `${creativeDirector.name} on leading ${brand.name}, building collections slowly and the ideas behind the latest season.`,
      slug: `${brand.slug}-interview`,
      date: '08 Jan 2026',
    },
    {
      type: 'Studio visit',
      title: `At home at ${brand.name}`,
      description: `A walk through the ${brand.city} atelier — pattern tables, cloth archives and the people behind the work.`,
      slug: `${brand.slug}-studio-visit`,
      date: '21 Nov 2025',
    },
  ];

  const films: BrandFilmEntry[] = [
    {
      title: `${brand.name} — ${latestCollections[0]?.season ?? 'New Season'} Campaign`,
      category: 'Campaign film',
      duration: '02:18',
      description: `The campaign film for ${latestCollections[0]?.name ?? 'the latest collection'}, shot on location in ${brand.city}.`,
    },
    {
      title: `Behind the Scenes at ${brand.name}`,
      category: 'Behind the scenes',
      duration: '06:04',
      description: `From first toile to final fitting — a quiet look inside the ${brand.city} atelier and the hands behind the house.`,
    },
  ];

  const socials: BrandSocialLink[] = [
    {
      label: 'Instagram',
      handle: `@${handle}`,
      href: `https://instagram.com/${handle}`,
    },
    {
      label: 'LinkedIn',
      handle: `linkedin.com/company/${brand.slug}`,
      href: `https://www.linkedin.com/company/${brand.slug}`,
    },
    {
      label: 'Pinterest',
      handle: `@${handle}`,
      href: `https://www.pinterest.com/${handle}`,
    },
    {
      label: 'YouTube',
      handle: `@${handle}`,
      href: `https://www.youtube.com/@${handle}`,
    },
    {
      label: 'Official Website',
      handle: `${handle}.com`,
      href: website,
    },
  ];

  const contact: BrandContact = {
    email: `hello@${handle}.com`,
    pressEmail: `press@${handle}.com`,
    phone: `+1 (555) 014-${String(2200 + index * 17)}`,
    headquarters: `${brand.city}, ${brand.country}`,
    hours: 'Mon–Fri · 09:00–18:00 local time',
  };

  const verification: BrandVerification = {
    status: brand.verified ? 'Verified by Adorzia' : 'Verification in progress',
    verifiedSince: brand.verified
      ? String(Math.min(brand.foundedYear + 2, 2025))
      : 'Pending review',
    lastReviewed: brand.verified ? '18 Feb 2026' : 'Awaiting review',
    checks: [
      'Business registration confirmed',
      `${brand.collections} published collections reviewed`,
      'Designer credits matched to Digital Design Passports',
      'Official website and contact details checked',
    ],
  };

  const overview: string[] = [
    `${brand.name} is a ${brand.category.toLowerCase()} brand based in ${brand.city}, ${brand.country}. ${brand.tagline}`,
    `Founded in ${brand.foundedYear}, the house works with ${voice.materials.toLowerCase()} Its collections favour ${silhouetteLead}, developed slowly through fabric studies and fittings.`,
    brand.emerging
      ? `As an emerging label, ${brand.name} is building a distinct point of view with ${brand.collections} collections and ${brand.collaborators} designer collaborations already credited on Adorzia.`
      : `${brand.name} has published ${brand.collections} collections on Adorzia, with ${brand.collaborators} credited designer collaborations and a growing archive of verified design passports.`,
  ];

  const story: string[] = [
    `${brand.name} was founded in ${brand.foundedYear} in ${brand.city}, ${brand.country}. ${voice.story[0]}`,
    `${voice.story[1]} The house is currently led by Creative Director ${creativeDirector.name}, working with a team of designers and artisans to shape each release.`,
  ];

  const pillars: BrandPillar[] = [
    { label: 'Signature silhouettes', value: voice.silhouettes },
    { label: 'Materials & craft', value: voice.materials },
    { label: 'House palette', value: voice.palette },
    { label: 'Creative philosophy', value: voice.philosophy },
  ];

  const followers =
    4200 +
    brand.collections * 860 +
    (brand.featured ? 3800 : 0) +
    brand.collaborators * 520;

  return {
    ...brand,
    overview,
    verification,
    story,
    philosophyQuote: voice.philosophy,
    pillars,
    creativeDirector,
    team,
    previousDesigners,
    latestCollections,
    archive,
    collaborations,
    contributors,
    passports,
    opportunities,
    editorial,
    films,
    contact,
    socials,
    website,
    followers,
  };
}

export function getBrandProfile(slug: string): BrandProfile | null {
  const index = BRAND_DIRECTORY.findIndex((brand) => brand.slug === slug);
  if (index === -1) return null;

  const brand = BRAND_DIRECTORY[index];
  if (!brand) return null;

  return buildBrandProfile(brand, index);
}

export function getSimilarBrands(
  profile: BrandProfile,
  limit = 3,
): DirectoryBrand[] {
  return [...BRAND_DIRECTORY]
    .filter((brand) => brand.slug !== profile.slug)
    .sort((a, b) => {
      const score = (brand: DirectoryBrand) =>
        Number(brand.category === profile.category) * 4 +
        Number(brand.city === profile.city) * 2 +
        Number(brand.verified === profile.verified);

      return (
        score(b) - score(a) ||
        Number(b.featured) - Number(a.featured) ||
        a.name.localeCompare(b.name)
      );
    })
    .slice(0, limit);
}
