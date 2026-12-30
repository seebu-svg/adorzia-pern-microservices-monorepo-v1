import type { BentoCardSpan } from '../components/bento/BentoGrid';

export interface StudioMetaField {
  label: string;
  value: string;
}

/** Typed mock record rendered by Studio Bento modules and the contextual drawer. */
export interface StudioCardItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  meta: readonly StudioMetaField[];
  tags?: readonly string[];
  span?: BentoCardSpan;
}

export const STUDIO_PORTFOLIO: readonly StudioCardItem[] = [
  {
    id: 'portfolio-velvet-noir',
    title: 'Velvet Noir',
    subtitle: 'Eveningwear capsule · 12 looks',
    description:
      'Signature eveningwear capsule pairing sculpted velvet with liquid satin finishing.',
    meta: [
      { label: 'Visibility', value: 'Public' },
      { label: 'Updated', value: '2 hours ago' },
    ],
    tags: ['Eveningwear', 'Couture'],
    span: 'md',
  },
  {
    id: 'portfolio-ivory-silk',
    title: 'Ivory Silk Gown',
    subtitle: 'Bridal capsule',
    description: 'Hand-finished bridal gown with a silk duchesse train.',
    meta: [
      { label: 'Visibility', value: 'Public' },
      { label: 'Updated', value: 'Yesterday' },
    ],
    tags: ['Bridal'],
    span: 'sm',
  },
  {
    id: 'portfolio-blazer',
    title: 'Sculpted Tailored Blazer',
    subtitle: 'Resort tailoring',
    description: 'Structured resort blazer with a soft shoulder line.',
    meta: [
      { label: 'Visibility', value: 'Public' },
      { label: 'Updated', value: '3 days ago' },
    ],
    tags: ['Tailoring'],
    span: 'sm',
  },
];

export const STUDIO_STYLEBOXES: readonly StudioCardItem[] = [
  {
    id: 'stylebox-atelier-noir',
    title: 'Atelier Noir · SS27',
    subtitle: '12 looks · In review',
    description:
      'Runway collection storyboard with fabric direction, silhouettes and review notes.',
    meta: [
      { label: 'Season', value: 'SS27' },
      { label: 'Status', value: 'In review' },
    ],
    tags: ['Eveningwear', 'Runway'],
    span: 'md',
  },
  {
    id: 'stylebox-capsule-04',
    title: 'Atelier Capsule 04',
    subtitle: '6 looks · Draft',
    description: 'Exploratory capsule of interchange pieces for resort.',
    meta: [
      { label: 'Season', value: 'Resort 27' },
      { label: 'Status', value: 'Draft' },
    ],
    tags: ['Resort'],
    span: 'sm',
  },
  {
    id: 'stylebox-bridal-26',
    title: 'Bridal Lookbook 26',
    subtitle: '8 looks · Published',
    description: 'Published bridal lookbook with campaign imagery and credits.',
    meta: [
      { label: 'Season', value: 'Bridal 26' },
      { label: 'Status', value: 'Published' },
    ],
    tags: ['Bridal'],
    span: 'sm',
  },
  {
    id: 'stylebox-resort-27',
    title: 'Resort Tailoring 27',
    subtitle: '9 looks · Approved',
    description:
      'Approved tailoring storyboard prepared for the Maison Lumière capsule.',
    meta: [
      { label: 'Season', value: 'Resort 27' },
      { label: 'Status', value: 'Approved' },
    ],
    tags: ['Tailoring', 'Collaboration'],
    span: 'md',
  },
];

export const STUDIO_LIBRARY_ASSETS: readonly StudioCardItem[] = [
  {
    id: 'asset-velvet-look-04',
    title: 'Velvet Noir · Look 04',
    subtitle: 'Evening gown · Sketch',
    description: 'Draped evening gown sketch with silk hem refinement notes.',
    meta: [
      { label: 'Type', value: 'Sketch' },
      { label: 'Edited', value: '2 hours ago' },
    ],
    tags: ['Sketch'],
    span: 'sm',
  },
  {
    id: 'asset-ivory-swatch',
    title: 'Fabric swatch · Ivory silk',
    subtitle: 'Material · Swatch',
    description: 'Duchesse silk swatch card with supplier reference.',
    meta: [
      { label: 'Type', value: 'Swatch' },
      { label: 'Edited', value: 'Yesterday' },
    ],
    tags: ['Material'],
    span: 'sm',
  },
  {
    id: 'asset-silhouette-board',
    title: 'SS27 silhouette board',
    subtitle: 'Collection board · Moodboard',
    description: 'Silhouette direction board shared with the brand partner.',
    meta: [
      { label: 'Type', value: 'Moodboard' },
      { label: 'Edited', value: '3 days ago' },
    ],
    tags: ['Collection'],
    span: 'sm',
  },
];

export const STUDIO_PROJECTS: readonly StudioCardItem[] = [
  {
    id: 'project-maison-lumiere',
    title: 'Maison Lumière Resort Capsule',
    subtitle: 'In progress · 64% complete',
    description:
      'Co-created resort capsule with Maison Lumière across six interchange looks.',
    meta: [
      { label: 'Stage', value: 'Pattern making' },
      { label: 'Due', value: '18 Jan' },
    ],
    tags: ['Resort', 'Collaboration'],
    span: 'md',
  },
  {
    id: 'project-runway-edits',
    title: 'Atelier Noir Runway Edits',
    subtitle: 'Review · 80% complete',
    description: 'Final runway edits awaiting brand review sign-off.',
    meta: [
      { label: 'Stage', value: 'Brand review' },
      { label: 'Due', value: '09 Jan' },
    ],
    tags: ['Runway'],
    span: 'sm',
  },
  {
    id: 'project-kora-bridal',
    title: 'Kora Atelier Bridal Capsule',
    subtitle: 'Brief · 20% complete',
    description: 'Early brief exploring hand-embroidered bridal separates.',
    meta: [
      { label: 'Stage', value: 'Brief' },
      { label: 'Due', value: '02 Feb' },
    ],
    tags: ['Bridal'],
    span: 'sm',
  },
];

export const STUDIO_OPPORTUNITIES: readonly StudioCardItem[] = [
  {
    id: 'opportunity-resort-capsules',
    title: 'Resort capsules 2027',
    subtitle: 'Maison Lumière · Paris',
    description:
      'Open call for a six-look resort capsule with pattern and sampling support.',
    meta: [
      { label: 'Budget', value: '€6,000–€9,000' },
      { label: 'Deadline', value: '12 Jan' },
    ],
    tags: ['Open call', 'Resort'],
    span: 'md',
  },
  {
    id: 'opportunity-editorial',
    title: 'Emerging designer editorial',
    subtitle: 'Vogue Italia · Milan',
    description:
      'Editorial feature for an emerging designer with two looks published.',
    meta: [
      { label: 'Budget', value: '€2,500' },
      { label: 'Deadline', value: '20 Jan' },
    ],
    tags: ['Editorial'],
    span: 'sm',
  },
  {
    id: 'opportunity-embroidery',
    title: 'Couture embroidery collaboration',
    subtitle: 'Studio Marchetti · Milan',
    description:
      'Paid collaboration exploring hand-embroidered eveningwear finishes.',
    meta: [
      { label: 'Budget', value: '€4,000' },
      { label: 'Deadline', value: '28 Jan' },
    ],
    tags: ['Couture'],
    span: 'sm',
  },
];
