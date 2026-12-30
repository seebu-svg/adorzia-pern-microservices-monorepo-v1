import type { DashboardTone } from '@adorzia/ui';

import type { StudioBadgeVariant } from './studioModules';

/* --------------------------------------------------------------------------
 * Categories and difficulty levels
 * ------------------------------------------------------------------------ */

export const STYLEBOX_CATEGORIES = [
  'Fashion Design',
  'Textile Design',
  'Jewelry Design',
] as const;

export type StyleBoxCategory = (typeof STYLEBOX_CATEGORIES)[number];

export const STYLEBOX_CATEGORY_TONE: Record<StyleBoxCategory, DashboardTone> = {
  'Fashion Design': 'accent',
  'Textile Design': 'info',
  'Jewelry Design': 'success',
};

export type StyleBoxDifficulty = 'Easy' | 'Medium' | 'Hard' | 'Insane';

export const STYLEBOX_DIFFICULTY_ORDER: readonly StyleBoxDifficulty[] = [
  'Easy',
  'Medium',
  'Hard',
  'Insane',
];

export const STYLEBOX_PASSING_SCORES: Record<StyleBoxDifficulty, number> = {
  Easy: 60,
  Medium: 65,
  Hard: 75,
  Insane: 85,
};

export const STYLEBOX_AVERAGE_SC: Record<StyleBoxDifficulty, number> = {
  Easy: 15,
  Medium: 25,
  Hard: 40,
  Insane: 85,
};

export interface StyleBoxDifficultyLevel {
  level: StyleBoxDifficulty;
  credits: string;
  passingScore: number;
  description: string;
  tone: DashboardTone;
}

export const STYLEBOX_DIFFICULTY_LEVELS: readonly StyleBoxDifficultyLevel[] = [
  {
    level: 'Easy',
    credits: '10–20 SC',
    passingScore: STYLEBOX_PASSING_SCORES.Easy,
    description:
      'Short warm-up briefs with a tight scope and a single deliverable.',
    tone: 'success',
  },
  {
    level: 'Medium',
    credits: '20–30 SC',
    passingScore: STYLEBOX_PASSING_SCORES.Medium,
    description:
      'Multi-part briefs that test concept, craft and presentation together.',
    tone: 'info',
  },
  {
    level: 'Hard',
    credits: '30–50 SC',
    passingScore: STYLEBOX_PASSING_SCORES.Hard,
    description:
      'Collection-level direction with research, iteration and production detail.',
    tone: 'warning',
  },
  {
    level: 'Insane',
    credits: '50–100 SC',
    passingScore: STYLEBOX_PASSING_SCORES.Insane,
    description:
      'Flagship briefs judged by creative directors and brand partners.',
    tone: 'danger',
  },
];

export const STYLEBOX_DIFFICULTY_BADGE: Record<
  StyleBoxDifficulty,
  StudioBadgeVariant
> = {
  Easy: 'success',
  Medium: 'info',
  Hard: 'warning',
  Insane: 'danger',
};

export const STYLEBOX_DIFFICULTY_CREDITS: Record<StyleBoxDifficulty, string> = {
  Easy: '10–20 SC',
  Medium: '20–30 SC',
  Hard: '30–50 SC',
  Insane: '50–100 SC',
};

/* --------------------------------------------------------------------------
 * Subpages
 * ------------------------------------------------------------------------ */

export type StyleBoxSubpageId =
  | 'explore'
  | 'recommended'
  | 'commercial'
  | 'my'
  | 'saved'
  | 'active'
  | 'completed'
  | 'results';

export interface StyleBoxSubpage {
  id: StyleBoxSubpageId;
  label: string;
  description: string;
}

export const STYLEBOX_SUBPAGES: readonly StyleBoxSubpage[] = [
  {
    id: 'explore',
    label: 'Explore StyleBoxes',
    description: 'Browse every open brief across fashion, textile and jewelry.',
  },
  {
    id: 'recommended',
    label: 'Recommended StyleBoxes',
    description: 'Briefs matched to your portfolio, rank and recent work.',
  },
  {
    id: 'commercial',
    label: 'Commercial StyleBoxes',
    description: 'Brand-backed briefs with live production or retail outcomes.',
  },
  {
    id: 'my',
    label: 'My StyleBoxes',
    description: 'Briefs you created, drafted or are leading as curator.',
  },
  {
    id: 'saved',
    label: 'Saved StyleBoxes',
    description: 'Bookmarked briefs you plan to enter later.',
  },
  {
    id: 'active',
    label: 'Active submissions',
    description: 'Work in progress and entries waiting on review.',
  },
  {
    id: 'completed',
    label: 'Completed submissions',
    description: 'Every brief you have finished and submitted.',
  },
  {
    id: 'results',
    label: 'Results and feedback',
    description: 'Scores, placements and jury notes from completed briefs.',
  },
];

/* --------------------------------------------------------------------------
 * StyleBoxes
 * ------------------------------------------------------------------------ */

export type StyleBoxStatus = 'Open' | 'Closing soon' | 'Draft';

export interface StyleBoxReferenceMaterial {
  label: string;
  kind: string;
}

export interface StyleBoxEvaluationCriterion {
  label: string;
  weight: string;
}

export interface StyleBoxFeedbackEntry {
  reviewer: string;
  role: string;
  date: string;
  note: string;
  rating: string;
}

export interface StudioStyleBox {
  id: string;
  title: string;
  category: StyleBoxCategory;
  difficulty: StyleBoxDifficulty;
  credits: string;
  status: StyleBoxStatus;
  deadline: string;
  brief: string;
  archetype: string;
  mutation: string;
  restrictions: readonly string[];
  manifestation: string;
  referenceMaterials: readonly StyleBoxReferenceMaterial[];
  deliverables: readonly string[];
  evaluationCriteria: readonly StyleBoxEvaluationCriterion[];
  feedback: readonly StyleBoxFeedbackEntry[];
  tags: readonly string[];
  isRecommended: boolean;
  isCommercial: boolean;
  isMine: boolean;
  isSaved: boolean;
}

export const STYLEBOX_STATUS_BADGE: Record<StyleBoxStatus, StudioBadgeVariant> =
  {
    Open: 'success',
    'Closing soon': 'warning',
    Draft: 'muted',
  };

const ATELIER_NOIR_FEEDBACK: readonly StyleBoxFeedbackEntry[] = [
  {
    reviewer: 'Lena Fischer',
    role: 'Creative Director, Maison Lumière',
    date: '22 Dec 2026',
    note: 'Strong silhouette language. Push the corsetry seam into the final flats.',
    rating: 'Advanced',
  },
  {
    reviewer: 'Malik Johnson',
    role: 'Atelier Pattern Lead',
    date: '19 Dec 2026',
    note: 'Drape study shows confident volume; confirm internal structure for look 08.',
    rating: 'Strong',
  },
];

export const STUDIO_STYLEBOXES_LIBRARY: readonly StudioStyleBox[] = [
  {
    id: 'stylebox-atelier-noir',
    title: 'Atelier Noir · SS27',
    category: 'Fashion Design',
    difficulty: 'Hard',
    credits: '30–50 SC',
    status: 'Closing soon',
    deadline: '09 Jan',
    brief:
      'Design a twelve-look eveningwear storyboard that balances sculptural tailoring with fluid drape. The board should read as a single collection while giving each look a distinct character.',
    archetype: 'The Noir Tailor',
    mutation:
      'Exposed corsetry seams migrate into asymmetric lapels and split tailoring.',
    restrictions: [
      'Monochrome palette only',
      'No animal leather or fur',
      'Maximum one dramatic sleeve per look',
    ],
    manifestation:
      'A finished runway look with technical flats, fabric story and a concise production note.',
    referenceMaterials: [
      { label: 'Maison Lumière archive, 1994 to 2001', kind: 'Archive' },
      { label: 'Noir draping study, studio shoot', kind: 'Image set' },
      { label: 'Silk dupion and wool crepe swatches', kind: 'Swatch pack' },
    ],
    deliverables: [
      'Front and back look illustration',
      'Two technical flats with callouts',
      'Fabric and trim board',
      'One-page production note',
    ],
    evaluationCriteria: [
      { label: 'Concept clarity', weight: '30%' },
      { label: 'Silhouette and proportion', weight: '30%' },
      { label: 'Technical accuracy', weight: '25%' },
      { label: 'Presentation quality', weight: '15%' },
    ],
    feedback: ATELIER_NOIR_FEEDBACK,
    tags: ['Eveningwear', 'Runway', 'Maison Lumière'],
    isRecommended: true,
    isCommercial: false,
    isMine: true,
    isSaved: true,
  },
  {
    id: 'stylebox-indigo-print-lab',
    title: 'Indigo Heritage Print Lab',
    category: 'Textile Design',
    difficulty: 'Medium',
    credits: '20–30 SC',
    status: 'Open',
    deadline: '16 Jan',
    brief:
      'Develop a two-colour indigo print repeat inspired by West African resist dyeing. Show the repeat in repeat, on cloth, and scaled to two garment shapes.',
    archetype: 'The Heritage Pattern Keeper',
    mutation:
      'Traditional resist motifs break into a modular grid that shifts scale mid-repeat.',
    restrictions: [
      'Two colours plus base cloth',
      'No digital-only textures without a hand process note',
      'Repeat must work at 60 cm width',
    ],
    manifestation:
      'A print repeat sheet, two colourways and one styled garment mockup.',
    referenceMaterials: [
      { label: 'Adire resist dye reference board', kind: 'Reference board' },
      { label: 'Indigo vat process notes', kind: 'Process guide' },
      { label: 'Cotton poplin and linen swatches', kind: 'Swatch pack' },
    ],
    deliverables: [
      'Seamless repeat in two colourways',
      'Hand process note',
      'Two garment shape mockups',
      'Colour separation sheet',
    ],
    evaluationCriteria: [
      { label: 'Originality of repeat', weight: '30%' },
      { label: 'Colour and scale balance', weight: '25%' },
      { label: 'Craft narrative', weight: '25%' },
      { label: 'Application to garment', weight: '20%' },
    ],
    feedback: [
      {
        reviewer: 'Ari Khan',
        role: 'Textile Director, Indus Print Studio',
        date: '15 Dec 2026',
        note: 'The best repeats keep the resist rhythm visible at production scale.',
        rating: 'Strong',
      },
    ],
    tags: ['Print', 'Heritage', 'Commercial'],
    isRecommended: true,
    isCommercial: true,
    isMine: false,
    isSaved: false,
  },
  {
    id: 'stylebox-aurum-cuff',
    title: 'Aurum Signature Cuff',
    category: 'Jewelry Design',
    difficulty: 'Medium',
    credits: '20–30 SC',
    status: 'Open',
    deadline: '19 Jan',
    brief:
      'Create a signature cuff that translates a couture seam detail into a wearable metal object. Balance sculptural presence with everyday comfort.',
    archetype: 'The Metal Couturier',
    mutation:
      'A tailoring seam becomes a brushed brass ridge that wraps the wrist.',
    restrictions: [
      'Brass or recycled silver only',
      'No stones above 2 mm',
      'Must fit three wrist sizes',
    ],
    manifestation:
      'Orthographic drawings, one hero render and a short wearability note.',
    referenceMaterials: [
      { label: 'Couture seam detail photographs', kind: 'Image set' },
      { label: 'Brass and recycled silver samples', kind: 'Material pack' },
      { label: 'Wrist sizing chart', kind: 'Spec sheet' },
    ],
    deliverables: [
      'Three-view technical drawing',
      'One hero render on hand',
      'Wearability and sizing note',
      'Material finish swatch',
    ],
    evaluationCriteria: [
      { label: 'Sculptural originality', weight: '35%' },
      { label: 'Wearability', weight: '25%' },
      { label: 'Drawing clarity', weight: '20%' },
      { label: 'Finish direction', weight: '20%' },
    ],
    feedback: [
      {
        reviewer: 'Nadia Osei',
        role: 'Jewelry Curator, Adorzia',
        date: '11 Dec 2026',
        note: 'Avoid over-building the ridge; let one seam line carry the story.',
        rating: 'Developing',
      },
    ],
    tags: ['Brass', 'Cuff', 'Brand commission'],
    isRecommended: true,
    isCommercial: true,
    isMine: false,
    isSaved: true,
  },
  {
    id: 'stylebox-neo-knit',
    title: 'Neo-Artisan Knitwear',
    category: 'Fashion Design',
    difficulty: 'Easy',
    credits: '10–20 SC',
    status: 'Open',
    deadline: '21 Jan',
    brief:
      'Sketch one knitwear look that celebrates hand repair as a design language. Keep the silhouette simple so the stitch story leads.',
    archetype: 'The Mending Artisan',
    mutation:
      'Visible darning stitches become an intentional graphic panel across the shoulder.',
    restrictions: [
      'Single knitwear look only',
      'Use at least one upcycled yarn story',
      'No printed graphics',
    ],
    manifestation: 'One colour sketch with stitch callouts and a yarn note.',
    referenceMaterials: [
      { label: 'Visible mending stitch library', kind: 'Stitch guide' },
      { label: 'Recycled wool and cotton yarns', kind: 'Yarn pack' },
      { label: 'Hand-knit gauge swatch', kind: 'Swatch' },
    ],
    deliverables: [
      'One colour look sketch',
      'Stitch and panel callouts',
      'Yarn story note',
    ],
    evaluationCriteria: [
      { label: 'Stitch concept', weight: '40%' },
      { label: 'Silhouette clarity', weight: '30%' },
      { label: 'Craft story', weight: '30%' },
    ],
    feedback: [
      {
        reviewer: 'Mina Rahman',
        role: 'Knitwear Lead, Maison Okafor',
        date: '08 Dec 2026',
        note: 'Simple briefs reward restraint. Let the darning panel occupy one clear zone.',
        rating: 'Strong',
      },
    ],
    tags: ['Knitwear', 'Upcycling'],
    isRecommended: true,
    isCommercial: false,
    isMine: false,
    isSaved: false,
  },
  {
    id: 'stylebox-celestial-signet',
    title: 'Celestial Signet Ring',
    category: 'Jewelry Design',
    difficulty: 'Insane',
    credits: '50–100 SC',
    status: 'Closing soon',
    deadline: '12 Jan',
    brief:
      'Design a signet ring that charts a personal constellation. The piece should feel like an heirloom ritual, built around one signature engraving technique.',
    archetype: 'The Constellation Cartographer',
    mutation:
      'Star maps collapse into a single rotating bezel engraved with three night skies.',
    restrictions: [
      'Recycled gold or platinum only',
      'Maximum three gemstones',
      'All engraving must be documented by hand',
    ],
    manifestation:
      'A complete jewel proposal with technical drawings, CAD views and a ritual packaging concept.',
    referenceMaterials: [
      { label: 'Antique star chart atlas', kind: 'Archive' },
      { label: 'Hand engraving study film', kind: 'Video' },
      { label: 'Recycled 18k gold samples', kind: 'Material pack' },
    ],
    deliverables: [
      'Technical ring drawings',
      'Three CAD views',
      'Engraving technique study',
      'Packaging and ritual concept',
    ],
    evaluationCriteria: [
      { label: 'Concept depth', weight: '30%' },
      { label: 'Jewelry craft', weight: '30%' },
      { label: 'Engraving innovation', weight: '25%' },
      { label: 'Storytelling and packaging', weight: '15%' },
    ],
    feedback: [
      {
        reviewer: 'Nadia Osei',
        role: 'Jewelry Curator, Adorzia',
        date: '20 Dec 2026',
        note: 'Flagship briefs expect a full world. Show how the ring is worn and gifted.',
        rating: 'Advanced',
      },
    ],
    tags: ['Gold', 'Engraving', 'Flagship'],
    isRecommended: false,
    isCommercial: true,
    isMine: false,
    isSaved: false,
  },
  {
    id: 'stylebox-draped-column',
    title: 'Zero-Waste Draped Column',
    category: 'Fashion Design',
    difficulty: 'Easy',
    credits: '10–20 SC',
    status: 'Open',
    deadline: '23 Jan',
    brief:
      'Drape a column dress from a single rectangular panel. Show how the pattern eliminates offcut waste without losing movement.',
    archetype: 'The Zero-Waste Draper',
    mutation:
      'A single bias fold becomes the neckline, arm opening and side seam.',
    restrictions: [
      'One rectangular panel only',
      'No zips or buttons',
      'Maximum five pattern pieces',
    ],
    manifestation:
      'A draping sequence, final flat and a short zero-waste note.',
    referenceMaterials: [
      { label: 'Rectangular panel draping diagrams', kind: 'Guide' },
      { label: 'Viscose crepe and tencel swatches', kind: 'Swatch pack' },
      { label: 'Zero-waste pattern examples', kind: 'Reference board' },
    ],
    deliverables: [
      'Four-step draping sequence',
      'Final technical flat',
      'Zero-waste pattern note',
    ],
    evaluationCriteria: [
      { label: 'Drape outcome', weight: '35%' },
      { label: 'Waste reduction', weight: '35%' },
      { label: 'Presentation', weight: '30%' },
    ],
    feedback: [
      {
        reviewer: 'Malik Johnson',
        role: 'Atelier Pattern Lead',
        date: '10 Dec 2026',
        note: 'Photograph each fold before pressing. The sequence is part of the answer.',
        rating: 'Strong',
      },
    ],
    tags: ['Draping', 'Sustainability'],
    isRecommended: false,
    isCommercial: false,
    isMine: true,
    isSaved: false,
  },
  {
    id: 'stylebox-jacquard-study',
    title: 'Jacquard Weave Study',
    category: 'Textile Design',
    difficulty: 'Hard',
    credits: '30–50 SC',
    status: 'Open',
    deadline: '26 Jan',
    brief:
      'Translate an architectural rhythm into a jacquard weave. The study must show both the weave draft and an applied interior or garment panel.',
    archetype: 'The Structure Weaver',
    mutation:
      'A repeating stair rhythm flips between matte and satin floats across the repeat.',
    restrictions: [
      'Four-shaft or eight-shaft draft',
      'Maximum three yarn colours',
      'Must include a physical or simulated weave draft',
    ],
    manifestation: 'A weave draft, yarn key and one applied panel render.',
    referenceMaterials: [
      { label: 'Architectural stair rhythm photographs', kind: 'Image set' },
      { label: 'Jacquard draft notation guide', kind: 'Guide' },
      { label: 'Matte and satin yarn samples', kind: 'Yarn pack' },
    ],
    deliverables: [
      'Weave draft on grid',
      'Yarn and colour key',
      'Applied panel render',
      'Weave structure note',
    ],
    evaluationCriteria: [
      { label: 'Weave structure accuracy', weight: '30%' },
      { label: 'Rhythm and repeat', weight: '30%' },
      { label: 'Material sensitivity', weight: '25%' },
      { label: 'Applied result', weight: '15%' },
    ],
    feedback: [
      {
        reviewer: 'Ari Khan',
        role: 'Textile Director, Indus Print Studio',
        date: '17 Dec 2026',
        note: 'Clear draft notation matters more than density. Keep the float direction readable.',
        rating: 'Advanced',
      },
    ],
    tags: ['Jacquard', 'Weave', 'Commercial'],
    isRecommended: false,
    isCommercial: true,
    isMine: true,
    isSaved: false,
  },
  {
    id: 'stylebox-micro-porcelain',
    title: 'Micro-Porcelain Ear Cuff',
    category: 'Jewelry Design',
    difficulty: 'Easy',
    credits: '10–20 SC',
    status: 'Open',
    deadline: '28 Jan',
    brief:
      'Create a small ear cuff that pairs porcelain with a minimal metal frame. Keep the form light and wearable.',
    archetype: 'The Porcelain Miniaturist',
    mutation:
      'A single porcelain bead becomes the hinge of a floating ear cuff.',
    restrictions: [
      'No ear piercing required',
      'Maximum two porcelain parts',
      'Recycled silver frame only',
    ],
    manifestation:
      'One technical sketch, one detail render and a durability note.',
    referenceMaterials: [
      { label: 'Porcelain bead glaze samples', kind: 'Material pack' },
      { label: 'Ear cuff sizing references', kind: 'Spec sheet' },
      { label: 'Recycled silver wire samples', kind: 'Swatch pack' },
    ],
    deliverables: [
      'Technical ear cuff sketch',
      'Detail render',
      'Durability and care note',
    ],
    evaluationCriteria: [
      { label: 'Form and scale', weight: '40%' },
      { label: 'Wearability', weight: '30%' },
      { label: 'Material pairing', weight: '30%' },
    ],
    feedback: [
      {
        reviewer: 'Nadia Osei',
        role: 'Jewelry Curator, Adorzia',
        date: '09 Dec 2026',
        note: 'Small pieces live or die on the hinge detail. Draw it at least three times larger.',
        rating: 'Developing',
      },
    ],
    tags: ['Porcelain', 'Ear cuff'],
    isRecommended: true,
    isCommercial: false,
    isMine: false,
    isSaved: false,
  },
];

/* --------------------------------------------------------------------------
 * Submissions, results and feedback
 * ------------------------------------------------------------------------ */

export type StyleBoxSubmissionStatus =
  | 'Draft'
  | 'In progress'
  | 'Submitted'
  | 'Under review'
  | 'Completed';

export const STYLEBOX_SUBMISSION_STATUS_BADGE: Record<
  StyleBoxSubmissionStatus,
  StudioBadgeVariant
> = {
  Draft: 'muted',
  'In progress': 'info',
  Submitted: 'warning',
  'Under review': 'warning',
  Completed: 'success',
};

export type StyleBoxResultPlacement =
  | 'Winner'
  | 'Finalist'
  | 'Shortlisted'
  | 'Not placed';

export const STYLEBOX_RESULT_BADGE: Record<
  StyleBoxResultPlacement,
  StudioBadgeVariant
> = {
  Winner: 'gold',
  Finalist: 'success',
  Shortlisted: 'info',
  'Not placed': 'muted',
};

export interface StyleBoxSubmission {
  id: string;
  styleBoxId: string;
  title: string;
  category: StyleBoxCategory;
  difficulty: StyleBoxDifficulty;
  credits: string;
  deadline: string;
  submitted: string;
  progress: number;
  status: StyleBoxSubmissionStatus;
  mentor: string;
  nextStep: string;
}

export const STYLEBOX_ACTIVE_SUBMISSIONS: readonly StyleBoxSubmission[] = [
  {
    id: 'submission-atelier-noir',
    styleBoxId: 'stylebox-atelier-noir',
    title: 'Atelier Noir · SS27',
    category: 'Fashion Design',
    difficulty: 'Hard',
    credits: '30–50 SC',
    deadline: '09 Jan',
    submitted: 'Not submitted',
    progress: 65,
    status: 'In progress',
    mentor: 'Lena Fischer',
    nextStep: 'Add look 08 flats and the production note.',
  },
  {
    id: 'submission-indigo-print-lab',
    styleBoxId: 'stylebox-indigo-print-lab',
    title: 'Indigo Heritage Print Lab',
    category: 'Textile Design',
    difficulty: 'Medium',
    credits: '20–30 SC',
    deadline: '16 Jan',
    submitted: 'Not submitted',
    progress: 40,
    status: 'Draft',
    mentor: 'Ari Khan',
    nextStep: 'Complete the second colourway repeat.',
  },
  {
    id: 'submission-aurum-cuff',
    styleBoxId: 'stylebox-aurum-cuff',
    title: 'Aurum Signature Cuff',
    category: 'Jewelry Design',
    difficulty: 'Medium',
    credits: '20–30 SC',
    deadline: '19 Jan',
    submitted: '27 Dec 2026',
    progress: 90,
    status: 'Under review',
    mentor: 'Nadia Osei',
    nextStep: 'Jury review closes on 05 Jan.',
  },
];

export interface StyleBoxResult {
  id: string;
  styleBoxId: string;
  title: string;
  category: StyleBoxCategory;
  difficulty: StyleBoxDifficulty;
  placement: StyleBoxResultPlacement;
  score: number;
  creditsAwarded: number;
  attempt: number;
  submitted: string;
  reviewer: string;
  reviewerRole: string;
  feedback: string;
  date: string;
}

export const STYLEBOX_COMPLETED_SUBMISSIONS: readonly StyleBoxResult[] = [
  {
    id: 'result-bridal-lookbook',
    styleBoxId: 'stylebox-bridal-26',
    title: 'Bridal Lookbook 26',
    category: 'Fashion Design',
    difficulty: 'Medium',
    placement: 'Winner',
    score: 92,
    creditsAwarded: 28,
    attempt: 1,
    submitted: '04 Dec 2026',
    reviewer: 'Adorzia Editorial',
    reviewerRole: 'Bridal jury panel',
    feedback:
      'A complete bridal world. The veil study and hand-finished hem note made the collection feel saleable and deeply personal.',
    date: '18 Dec 2026',
  },
  {
    id: 'result-monochrome-textile',
    styleBoxId: 'stylebox-monochrome-textile',
    title: 'Monochrome Textile Capsule',
    category: 'Textile Design',
    difficulty: 'Hard',
    placement: 'Finalist',
    score: 86,
    creditsAwarded: 36,
    attempt: 1,
    submitted: '29 Nov 2026',
    reviewer: 'Ari Khan',
    reviewerRole: 'Textile Director, Indus Print Studio',
    feedback:
      'Confident tonal range and a strong repeat rhythm. The production notes could go deeper on yarn shrinkage.',
    date: '12 Dec 2026',
  },
  {
    id: 'result-heirloom-brooch',
    styleBoxId: 'stylebox-heirloom-brooch',
    title: 'Heirloom Brooch Series',
    category: 'Jewelry Design',
    difficulty: 'Easy',
    placement: 'Shortlisted',
    score: 78,
    creditsAwarded: 15,
    attempt: 1,
    submitted: '21 Nov 2026',
    reviewer: 'Nadia Osei',
    reviewerRole: 'Jewelry Curator, Adorzia',
    feedback:
      'Charming storytelling and clear sketches. Push the clasp engineering and the series will feel ready for retail.',
    date: '02 Dec 2026',
  },
  {
    id: 'result-opera-coat-attempt-1',
    styleBoxId: 'stylebox-opera-coat',
    title: 'Opera Coat Study',
    category: 'Fashion Design',
    difficulty: 'Hard',
    placement: 'Not placed',
    score: 68,
    creditsAwarded: 0,
    attempt: 1,
    submitted: '18 Nov 2026',
    reviewer: 'Adorzia Editorial',
    reviewerRole: 'Outerwear jury panel',
    feedback:
      'The silhouette is promising but the construction notes fall short of the 75% passing score for Hard briefs. Strengthen the tailoring detail and resubmit.',
    date: '26 Nov 2026',
  },
  {
    id: 'result-opera-coat-attempt-2',
    styleBoxId: 'stylebox-opera-coat',
    title: 'Opera Coat Study',
    category: 'Fashion Design',
    difficulty: 'Hard',
    placement: 'Finalist',
    score: 79,
    creditsAwarded: 38,
    attempt: 2,
    submitted: '30 Nov 2026',
    reviewer: 'Adorzia Editorial',
    reviewerRole: 'Outerwear jury panel',
    feedback:
      'The revised tailoring notes and lining study clear the passing threshold. Credits are awarded once for this StyleBox.',
    date: '09 Dec 2026',
  },
];
