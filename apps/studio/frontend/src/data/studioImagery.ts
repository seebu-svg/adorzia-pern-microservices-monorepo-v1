import emptyLibrary from '../assets/illustrations/illustration-empty-library.svg';
import emptyMessages from '../assets/illustrations/illustration-empty-messages.svg';
import emptyNotifications from '../assets/illustrations/illustration-empty-notifications.svg';
import emptyPortfolio from '../assets/illustrations/illustration-empty-portfolio.svg';
import emptyStylebox from '../assets/illustrations/illustration-empty-stylebox.svg';
import errorThread from '../assets/illustrations/illustration-error-thread.svg';
import achievementLaurel from '../assets/illustrations/illustration-achievement-laurel.svg';
import helpGuide from '../assets/illustrations/illustration-help-guide.svg';
import teamEmblem from '../assets/illustrations/illustration-team-emblem.svg';

import type { PortfolioCategoryId } from '../features/portfolio/model/portfolio';

export interface ImageryAsset {
  readonly src: string;
  readonly alt: string;
}

const asset = (src: string, alt: string): ImageryAsset => ({ src, alt });

const IMAGE_BASE = '/images/studio';

/** Editorial hero photography served from /images/studio. */
export const STUDIO_HEROES = {
  dashboard: asset(
    `${IMAGE_BASE}/hero-dashboard-atelier.jpg`,
    'Designer worktable with pattern paper, burgundy fabric swatches and gold tailoring tools',
  ),
  me: asset(
    `${IMAGE_BASE}/hero-me-workspace.jpg`,
    'Personal studio corner with a moodboard wall and sketchbook in morning light',
  ),
  profile: asset(
    `${IMAGE_BASE}/hero-profile-editorial.jpg`,
    'Atelier profile moodboard with burgundy silk, swatches and editorial clippings',
  ),
  portfolio: asset(
    `${IMAGE_BASE}/hero-portfolio-runway.jpg`,
    'Sculptural burgundy velvet and ivory chiffon draped on a dress form',
  ),
  styleboxes: asset(
    `${IMAGE_BASE}/hero-styleboxes-brief.jpg`,
    'Flat-lay design brief board with croquis sketches, swatch cards and colour chips',
  ),
  projects: asset(
    `${IMAGE_BASE}/hero-projects-production.jpg`,
    'Atelier workroom garment rail with finished pieces in burgundy and ivory',
  ),
  library: asset(
    `${IMAGE_BASE}/hero-library-swatches.jpg`,
    'Fabric swatch wall with hanging burgundy velvet, ivory silk and charcoal linen',
  ),
  publications: asset(
    `${IMAGE_BASE}/hero-publications-press.jpg`,
    'Open luxury fashion lookbook with gold foil page edges on a charcoal table',
  ),
  opportunities: asset(
    `${IMAGE_BASE}/hero-opportunities-collab.jpg`,
    'Designers reviewing burgundy and ivory fabric swatches over a worktable',
  ),
  jobs: asset(
    `${IMAGE_BASE}/hero-jobs-career.jpg`,
    'Elegant atelier corridor with a garment rail and worktable in warm light',
  ),
  team: asset(
    `${IMAGE_BASE}/hero-team-collaboration.jpg`,
    'Hands pinning editorial photographs and fabric swatches onto a moodboard',
  ),
  rankings: asset(
    `${IMAGE_BASE}/hero-rankings-recognition.jpg`,
    'Champagne gold embroidery on deep burgundy silk with a laurel-like motif',
  ),
  earnings: asset(
    `${IMAGE_BASE}/hero-earnings-studio.jpg`,
    'Minimal designer desk with a linen notebook, fountain pen and folded textile',
  ),
  help: asset(
    `${IMAGE_BASE}/hero-help-studio.jpg`,
    'Neatly folded ivory silk, burgundy velvet and charcoal linen on a dark surface',
  ),
  settings: asset(
    `${IMAGE_BASE}/hero-settings-material.jpg`,
    'Fine ivory linen weave with champagne gold thread and charcoal shadow folds',
  ),
} as const;

/** Category and work cover imagery (portrait 4:5 crops). */
export const STUDIO_COVERS = {
  fashionDesign: asset(
    `${IMAGE_BASE}/cover-fashion-design.jpg`,
    'Structured burgundy wool tailoring detail with a gold button',
  ),
  textileDesign: asset(
    `${IMAGE_BASE}/cover-textile-design.jpg`,
    'Hand-woven abstract botanical textile in burgundy and ivory',
  ),
  jewelryDesign: asset(
    `${IMAGE_BASE}/cover-jewelry-design.jpg`,
    'Champagne gold jewellery with a burgundy stone and ivory pearl on charcoal silk',
  ),
  runwayLook: asset(
    `${IMAGE_BASE}/cover-runway-look.jpg`,
    'Burgundy evening gown in flowing movement against a dark studio backdrop',
  ),
  sketchAtelier: asset(
    `${IMAGE_BASE}/cover-sketch-atelier.jpg`,
    'Open sketchbook with a fashion croquis, brass pen and oxblood swatch',
  ),
  lookbookIvory: asset(
    `${IMAGE_BASE}/cover-lookbook-ivory.jpg`,
    'Ivory silk lookbook gown with subtle champagne gold detailing',
  ),
  resortLight: asset(
    `${IMAGE_BASE}/cover-resort-light.jpg`,
    'Airy ivory linen and champagne gold drape in warm afternoon light',
  ),
  eveningwearVelvet: asset(
    `${IMAGE_BASE}/cover-eveningwear-velvet.jpg`,
    'Deep burgundy velvet drape with sculptural folds in dramatic light',
  ),
} as const;

/** Square moodboard tiles. */
export const STUDIO_MOODBOARD_TILES: readonly {
  readonly image: ImageryAsset;
  readonly label: string;
}[] = [
  {
    image: asset(
      `${IMAGE_BASE}/mood-01.jpg`,
      'Hanging fabric swatches in burgundy and ivory',
    ),
    label: 'Fabric study',
  },
  {
    image: asset(
      `${IMAGE_BASE}/mood-02.jpg`,
      'Fashion croquis sketch in pencil and burgundy wash',
    ),
    label: 'Croquis',
  },
  {
    image: asset(`${IMAGE_BASE}/mood-03.jpg`, 'Burgundy gown in motion'),
    label: 'Runway movement',
  },
  {
    image: asset(
      `${IMAGE_BASE}/mood-04.jpg`,
      'Gold embroidery thread on burgundy silk',
    ),
    label: 'Gold thread',
  },
  {
    image: asset(
      `${IMAGE_BASE}/mood-05.jpg`,
      'Gold jewellery with a burgundy stone',
    ),
    label: 'Hardware',
  },
  {
    image: asset(
      `${IMAGE_BASE}/mood-06.jpg`,
      'Botanical print textile in burgundy and ivory',
    ),
    label: 'Print & swatch',
  },
];

/** Custom line illustrations (burgundy and champagne gold strokes). */
export const STUDIO_ILLUSTRATIONS = {
  emptyPortfolio,
  emptyLibrary,
  emptyNotifications,
  emptyStylebox,
  emptyMessages,
  errorThread,
  helpGuide,
  achievementLaurel,
  teamEmblem,
} as const;

/** Deterministic string hash so seeded assets always map to the same image. */
export function stableHash(input: string): number {
  let hash = 0;
  for (let index = 0; index < input.length; index += 1) {
    hash = (hash * 31 + input.charCodeAt(index)) >>> 0;
  }
  return hash;
}

const PORTFOLIO_CATEGORY_POOLS: Record<
  PortfolioCategoryId,
  readonly ImageryAsset[]
> = {
  eveningwear: [STUDIO_COVERS.eveningwearVelvet, STUDIO_COVERS.runwayLook],
  bridal: [STUDIO_COVERS.lookbookIvory, STUDIO_COVERS.resortLight],
  tailoring: [STUDIO_COVERS.fashionDesign, STUDIO_COVERS.sketchAtelier],
  resort: [STUDIO_COVERS.resortLight, STUDIO_COVERS.lookbookIvory],
  couture: [STUDIO_COVERS.runwayLook, STUDIO_COVERS.eveningwearVelvet],
  accessories: [STUDIO_COVERS.jewelryDesign, STUDIO_COVERS.fashionDesign],
};

const SKETCH_POOL: readonly ImageryAsset[] = [
  STUDIO_COVERS.sketchAtelier,
  STUDIO_COVERS.fashionDesign,
];

const LIBRARY_TYPE_POOLS: Record<
  'Sketch' | 'Swatch' | 'Reference' | 'Lookbook',
  readonly ImageryAsset[]
> = {
  Sketch: SKETCH_POOL,
  Swatch: [STUDIO_COVERS.textileDesign, STUDIO_COVERS.resortLight],
  Reference: [
    STUDIO_MOODBOARD_TILES[0]!.image,
    STUDIO_MOODBOARD_TILES[3]!.image,
    STUDIO_MOODBOARD_TILES[5]!.image,
  ],
  Lookbook: [
    STUDIO_COVERS.lookbookIvory,
    STUDIO_COVERS.runwayLook,
    STUDIO_COVERS.eveningwearVelvet,
  ],
};

function pickFromPool(
  pool: readonly ImageryAsset[],
  seed: string,
): ImageryAsset {
  return pool[stableHash(seed) % pool.length]!;
}

/** Deterministic cover image for a portfolio category and optional media seed. */
export function getPortfolioImagery(
  categoryId: PortfolioCategoryId,
  seed?: string,
): ImageryAsset {
  return pickFromPool(PORTFOLIO_CATEGORY_POOLS[categoryId], seed ?? categoryId);
}

/** Deterministic sketch image used for sketch media and library sketches. */
export function getSketchImagery(seed: string): ImageryAsset {
  return pickFromPool(SKETCH_POOL, seed);
}

/** Deterministic thumbnail for a Design Library asset type and id. */
export function getLibraryAssetImagery(
  type: 'Sketch' | 'Swatch' | 'Reference' | 'Lookbook',
  seed: string,
): ImageryAsset {
  return pickFromPool(LIBRARY_TYPE_POOLS[type], seed);
}

/** Hero imagery for brands and opportunities seeded by a stable key. */
export function getBrandImagery(seed: string): ImageryAsset {
  const pool: readonly ImageryAsset[] = [
    STUDIO_COVERS.fashionDesign,
    STUDIO_COVERS.textileDesign,
    STUDIO_COVERS.runwayLook,
    STUDIO_COVERS.eveningwearVelvet,
    STUDIO_COVERS.jewelryDesign,
    STUDIO_COVERS.lookbookIvory,
  ];
  return pickFromPool(pool, seed);
}

/** Every static `/images/studio/*` path referenced by the manifest. */
export const STUDIO_IMAGE_PATHS: readonly string[] = [
  ...Object.values(STUDIO_HEROES).map((item) => item.src),
  ...Object.values(STUDIO_COVERS).map((item) => item.src),
  ...STUDIO_MOODBOARD_TILES.map((tile) => tile.image.src),
];
