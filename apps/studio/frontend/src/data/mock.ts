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

export const STUDIO_PROFILE: readonly StudioCardItem[] = [
  {
    id: 'profile-role',
    title: 'Senior Fashion Designer',
    subtitle: 'Maison Okafor · Lagos, Nigeria',
    description:
      'Designer profile covering discipline, studio affiliation and public handle.',
    meta: [
      { label: 'Handle', value: '@amaraokafor' },
      { label: 'Location', value: 'Lagos, Nigeria' },
    ],
    tags: ['Designer'],
    span: 'md',
  },
  {
    id: 'profile-verification',
    title: 'Verified designer',
    subtitle: 'Identity and studio verified',
    description:
      'Verification status shown on the public profile and brand briefs.',
    meta: [
      { label: 'Status', value: 'Verified' },
      { label: 'Detail', value: 'Identity and studio verified' },
    ],
    tags: ['Verification'],
    span: 'sm',
  },
  {
    id: 'profile-level',
    title: 'Atelier Gold',
    subtitle: 'Level 4 · 2,480 points',
    description:
      'Designer recognition tier progressing toward Platinum at 3,000 points.',
    meta: [
      { label: 'Tier', value: 'Level 4' },
      { label: 'Next level', value: 'Platinum' },
    ],
    tags: ['Recognition'],
    span: 'sm',
  },
  {
    id: 'profile-availability',
    title: 'Available for commissions',
    subtitle: '2 open commission slots',
    description:
      'Availability shown to brands browsing talent for upcoming briefs.',
    meta: [
      { label: 'Status', value: 'Available' },
      { label: 'Open slots', value: '2' },
    ],
    tags: ['Availability'],
    span: 'md',
  },
];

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

export const STUDIO_TEAM: readonly StudioCardItem[] = [
  {
    id: 'team-lena-fischer',
    title: 'Lena Fischer',
    subtitle: 'Brand Director · Maison Lumière',
    description:
      'Brand-side lead for the resort capsule collaboration and review sign-off.',
    meta: [
      { label: 'Role', value: 'Brand Director' },
      { label: 'Access', value: 'Project reviews' },
    ],
    tags: ['Collaborator'],
    span: 'sm',
  },
  {
    id: 'team-marcus-chen',
    title: 'Marcus Chen',
    subtitle: 'Production Lead · Atelier Nord',
    description:
      'Production partner coordinating fabric sourcing and sample delivery.',
    meta: [
      { label: 'Role', value: 'Production Lead' },
      { label: 'Access', value: 'Sampling' },
    ],
    tags: ['Atelier'],
    span: 'sm',
  },
  {
    id: 'team-malik-johnson',
    title: 'Malik Johnson',
    subtitle: 'Editorial Photographer',
    description:
      'Photographer booked for the Atelier Noir SS27 lookbook campaign.',
    meta: [
      { label: 'Role', value: 'Photographer' },
      { label: 'Access', value: 'Lookbook assets' },
    ],
    tags: ['Editorial'],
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

export const STUDIO_EARNINGS: readonly StudioCardItem[] = [
  {
    id: 'earnings-balance',
    title: 'Available balance',
    subtitle: '€4,250.00',
    description: 'Cleared funds ready to withdraw to the studio account.',
    meta: [
      { label: 'Currency', value: 'EUR' },
      { label: 'Status', value: 'Available' },
    ],
    tags: ['Payouts'],
    span: 'sm',
  },
  {
    id: 'earnings-pending',
    title: 'Pending payouts',
    subtitle: '€2,800.00',
    description: 'Milestone payments pending brand approval.',
    meta: [
      { label: 'Currency', value: 'EUR' },
      { label: 'Status', value: 'Pending' },
    ],
    tags: ['Payouts'],
    span: 'sm',
  },
  {
    id: 'earnings-last-payout',
    title: 'Recent payout',
    subtitle: '€4,250.00 · Processed 2 days ago',
    description:
      'Completed transfer for the Atelier Noir runway edits milestone.',
    meta: [
      { label: 'Method', value: 'Bank transfer' },
      { label: 'Reference', value: 'PAY-2048' },
    ],
    tags: ['Completed'],
    span: 'sm',
  },
];

export const STUDIO_INSIGHTS: readonly StudioCardItem[] = [
  {
    id: 'insights-profile-views',
    title: 'Profile views',
    subtitle: '3,420 · +18% this month',
    description: 'Brand and curator visits to the public designer profile.',
    meta: [
      { label: 'Period', value: 'Last 30 days' },
      { label: 'Trend', value: '+18%' },
    ],
    tags: ['Discovery'],
    span: 'sm',
  },
  {
    id: 'insights-portfolio-saves',
    title: 'Portfolio saves',
    subtitle: '864 · +9% this month',
    description: 'Times portfolio pieces were saved by brands and scouts.',
    meta: [
      { label: 'Period', value: 'Last 30 days' },
      { label: 'Trend', value: '+9%' },
    ],
    tags: ['Engagement'],
    span: 'sm',
  },
  {
    id: 'insights-response-rate',
    title: 'Response rate',
    subtitle: '96% · within 2 hours',
    description:
      'Median response time to incoming brand collaboration requests.',
    meta: [
      { label: 'Period', value: 'Last 30 days' },
      { label: 'Median', value: '2 hours' },
    ],
    tags: ['Responsiveness'],
    span: 'sm',
  },
];

export const STUDIO_SETTINGS: readonly StudioCardItem[] = [
  {
    id: 'settings-account',
    title: 'Account & security',
    subtitle: 'Profile, sign-in and connected accounts',
    description:
      'Manage designer account details, verification documents and sessions.',
    meta: [
      { label: 'Scope', value: 'Designer account' },
      { label: 'Status', value: 'Verified' },
    ],
    tags: ['Account'],
    span: 'sm',
  },
  {
    id: 'settings-workspace',
    title: 'Workspace preferences',
    subtitle: 'Navigation, density and appearance',
    description:
      'Sidebar preference persists per app in browser storage. Appearance follows the shared theme provider.',
    meta: [
      { label: 'Sidebar', value: 'Persisted' },
      { label: 'Theme', value: 'Light / dark / system' },
    ],
    tags: ['Layout'],
    span: 'sm',
  },
  {
    id: 'settings-notifications',
    title: 'Notifications',
    subtitle: 'Reviews, collaborations and payouts',
    description:
      'Choose which Studio activity triggers in-app and email alerts.',
    meta: [
      { label: 'Channels', value: 'In-app, email' },
      { label: 'Digest', value: 'Daily' },
    ],
    tags: ['Alerts'],
    span: 'sm',
  },
  {
    id: 'settings-billing',
    title: 'Billing & payouts',
    subtitle: 'Bank account and commission terms',
    description:
      'Payout schedule, tax details and studio commission agreements.',
    meta: [
      { label: 'Schedule', value: 'Monthly' },
      { label: 'Currency', value: 'EUR' },
    ],
    tags: ['Finance'],
    span: 'sm',
  },
];
