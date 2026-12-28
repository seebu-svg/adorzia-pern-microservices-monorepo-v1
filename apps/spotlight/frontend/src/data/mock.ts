export interface SpotlightMetaField {
  label: string;
  value: string;
}

/** Drawer-ready projection of any Spotlight record (entries, judges, event). */
export interface SpotlightDrawerRecord {
  title: string;
  subtitle?: string;
  description?: string;
  meta: readonly SpotlightMetaField[];
  tags?: readonly string[];
  footerHref?: string;
  footerLabel?: string;
}

export const COMPETITION_STAGES = [
  'applications',
  'shortlisting',
  'judging',
  'finalists',
  'results',
] as const;

export type CompetitionStage = (typeof COMPETITION_STAGES)[number];

export const COMPETITION_STAGE_LABELS: Record<CompetitionStage, string> = {
  applications: 'Applications',
  shortlisting: 'Shortlisting',
  judging: 'Judging',
  finalists: 'Finalists',
  results: 'Results',
};

export const COMPETITION_STAGE_DESCRIPTIONS: Record<CompetitionStage, string> = {
  applications: 'Incoming designer entries awaiting eligibility review.',
  shortlisting: 'Entries being screened and shortlisted against the brief.',
  judging: 'Shortlisted work under review by the judging panel.',
  finalists: 'Finalist collections preparing for the showcase.',
  results: 'Awarded and published competition outcomes.',
};

export const COMPETITION_STAGE_LINKS: Record<CompetitionStage, string> = {
  applications: '/stages/applications',
  shortlisting: '/stages/shortlisting',
  judging: '/stages/judging',
  finalists: '/stages/finalists',
  results: '/stages/results',
};

export type EventWindowState = 'complete' | 'current' | 'upcoming';

export interface EventStageWindow {
  id: string;
  label: string;
  date: string;
  state: EventWindowState;
}

export interface SpotlightEvent {
  id: string;
  name: string;
  season: string;
  theme: string;
  statusLabel: string;
  description: string;
  opensOn: string;
  closesOn: string;
  judgingWindow: string;
  ceremonyDate: string;
  prize: string;
  entriesCount: number;
  shortlistedCount: number;
  finalistCount: number;
  regions: readonly string[];
  stages: readonly EventStageWindow[];
}

export const SPOTLIGHT_EVENT: SpotlightEvent = {
  id: 'event-spotlight-2027',
  name: 'Adorzia Spotlight Awards 2027',
  season: 'Season 05',
  theme: 'The Future of Craft',
  statusLabel: 'Judging open',
  description:
    'The flagship Adorzia competition celebrating independent designers shaping the next chapter of craft, material and responsible production.',
  opensOn: '04 Jan',
  closesOn: '28 Feb',
  judgingWindow: '02 Feb – 16 Feb',
  ceremonyDate: '12 Mar',
  prize: '€25,000 + editorial feature',
  entriesCount: 14,
  shortlistedCount: 10,
  finalistCount: 5,
  regions: ['West Africa', 'Europe', 'East Asia', 'North America'],
  stages: [
    {
      id: 'applications',
      label: 'Applications',
      date: '04 Jan – 28 Jan',
      state: 'complete',
    },
    {
      id: 'shortlisting',
      label: 'Shortlisting',
      date: '29 Jan – 01 Feb',
      state: 'complete',
    },
    {
      id: 'judging',
      label: 'Judging',
      date: '02 Feb – 16 Feb',
      state: 'current',
    },
    {
      id: 'finalists',
      label: 'Finalists',
      date: '17 Feb – 28 Feb',
      state: 'upcoming',
    },
    {
      id: 'results',
      label: 'Results',
      date: '12 Mar ceremony',
      state: 'upcoming',
    },
  ],
};

export interface SpotlightEntry {
  id: string;
  title: string;
  designer: string;
  studio: string;
  category: string;
  region: string;
  stage: CompetitionStage;
  submittedAt: string;
  score?: number;
  notes: string;
}

export const SPOTLIGHT_ENTRIES: readonly SpotlightEntry[] = [
  {
    id: 'entry-okafo-resort',
    title: 'Salt & Silk Resort Study',
    designer: 'Amara Okafor',
    studio: 'Maison Okafor',
    category: 'Resortwear',
    region: 'West Africa',
    stage: 'judging',
    submittedAt: '12 Jan',
    score: 92,
    notes:
      'Six-look resort story exploring hand-dyed silks and architectural draping.',
  },
  {
    id: 'entry-adeyemi-bridal',
    title: 'Kora Vow',
    designer: 'Tolu Adeyemi',
    studio: 'Kora Atelier',
    category: 'Bridal',
    region: 'West Africa',
    stage: 'judging',
    submittedAt: '15 Jan',
    score: 88,
    notes:
      'Modular bridal separates with hand-embroidered ceremonial panels.',
  },
  {
    id: 'entry-marchetti-knit',
    title: 'Soft Architecture',
    designer: 'Sofia Marchetti',
    studio: 'Studio Marchetti',
    category: 'Knitwear',
    region: 'Europe',
    stage: 'judging',
    submittedAt: '09 Jan',
    score: 85,
    notes:
      'Sculptural knitwear capsule combining reclaimed yarns and seamless shaping.',
  },
  {
    id: 'entry-tanaka-weave',
    title: 'Indigo Iterations',
    designer: 'Mei Tanaka',
    studio: 'Tanaka Textiles',
    category: 'Textiles',
    region: 'East Asia',
    stage: 'shortlisting',
    submittedAt: '18 Jan',
    notes: 'Hand-woven indigo textile series exploring natural resist dyeing.',
  },
  {
    id: 'entry-bennett-suit',
    title: 'The Sculpted Shoulder',
    designer: 'Noah Bennett',
    studio: 'Bennett & Co',
    category: 'Tailoring',
    region: 'Europe',
    stage: 'shortlisting',
    submittedAt: '20 Jan',
    notes: 'Savile Row trained tailoring with a softened architectural line.',
  },
  {
    id: 'entry-mensah-print',
    title: 'Kente Futures',
    designer: 'Kwame Mensah',
    studio: 'Mensah Studio',
    category: 'Print',
    region: 'West Africa',
    stage: 'shortlisting',
    submittedAt: '21 Jan',
    notes: 'Contemporary print collection built from revisited loom traditions.',
  },
  {
    id: 'entry-rossi-lace',
    title: 'Venezia Re-lace',
    designer: 'Giulia Rossi',
    studio: 'Atelier Rossi',
    category: 'Eveningwear',
    region: 'Europe',
    stage: 'finalists',
    submittedAt: '11 Jan',
    score: 94,
    notes: 'Finalist collectie using archive lace restored with plant dyes.',
  },
  {
    id: 'entry-park-hanbok',
    title: 'Hanbok Modern',
    designer: 'Jiwon Park',
    studio: 'Studio Jiwon',
    category: 'Couture',
    region: 'East Asia',
    stage: 'finalists',
    submittedAt: '13 Jan',
    score: 93,
    notes: 'Finalist collection reinterpreting hanbok silhouettes for movement.',
  },
  {
    id: 'entry-lindqvist-denim',
    title: 'Nordic Denim Study',
    designer: 'Erik Lindqvist',
    studio: 'Lindqvist Workwear',
    category: 'Menswear',
    region: 'Europe',
    stage: 'results',
    submittedAt: '08 Jan',
    score: 96,
    notes: 'Awarded: circular denim collection with traceable mill partnerships.',
  },
  {
    id: 'entry-silva-paper',
    title: 'Paper Pleats',
    designer: 'Ana Silva',
    studio: 'Silva Objetos',
    category: 'Experimental',
    region: 'Europe',
    stage: 'results',
    submittedAt: '07 Jan',
    score: 91,
    notes: 'Awarded runner-up: pleated non-woven garments exploring memory.',
  },
  {
    id: 'entry-ibrahim-leather',
    title: 'Tanned by Time',
    designer: 'Yusuf Ibrahim',
    studio: 'Ibrahim Atelier',
    category: 'Accessories',
    region: 'West Africa',
    stage: 'applications',
    submittedAt: '25 Jan',
    notes: 'Vegetable-tanned leather goods assembled with hand-carved hardware.',
  },
  {
    id: 'entry-chen-felt',
    title: 'Felt Weather',
    designer: 'Lina Chen',
    studio: 'Chen Studio',
    category: 'Textiles',
    region: 'East Asia',
    stage: 'applications',
    submittedAt: '26 Jan',
    notes: 'Weather-responsive felt outerwear with naturally dyed layers.',
  },
  {
    id: 'entry-dupont-linen',
    title: 'Maison Linen Edit',
    designer: 'Camille Dupont',
    studio: 'Maison Dupont',
    category: 'Resortwear',
    region: 'Europe',
    stage: 'applications',
    submittedAt: '27 Jan',
    notes: 'A flax-to-form linen edit grown and woven within a single region.',
  },
  {
    id: 'entry-ndlovu-bead',
    title: 'Beadwork Geometry',
    designer: 'Naledi Ndlovu',
    studio: 'Ndlovu Studio',
    category: 'Accessories',
    region: 'West Africa',
    stage: 'applications',
    submittedAt: '28 Jan',
    notes: 'Beaded statement pieces built from geometric archive patterns.',
  },
];

export type JudgeStatus = 'invited' | 'active' | 'completed';

export const JUDGE_STATUS_LABELS: Record<JudgeStatus, string> = {
  invited: 'Invited',
  active: 'Active',
  completed: 'Completed',
};

export interface SpotlightJudge {
  id: string;
  name: string;
  role: string;
  initials: string;
  status: JudgeStatus;
  entriesAssigned: number;
  entriesScored: number;
  focus: readonly string[];
}

export const SPOTLIGHT_JUDGES: readonly SpotlightJudge[] = [
  {
    id: 'judge-maren-lund',
    name: 'Dr. Maren Lund',
    role: 'Head of Judging · Material Innovation',
    initials: 'ML',
    status: 'active',
    entriesAssigned: 6,
    entriesScored: 4,
    focus: ['Materials', 'Circularity'],
  },
  {
    id: 'judge-adebayo',
    name: 'Tobi Adebayo',
    role: 'Editor-at-Large · Craft & Culture',
    initials: 'TA',
    status: 'active',
    entriesAssigned: 6,
    entriesScored: 5,
    focus: ['Narrative', 'Craft'],
  },
  {
    id: 'judge-hana-sato',
    name: 'Hana Sato',
    role: 'Creative Director · Atelier Sato',
    initials: 'HS',
    status: 'completed',
    entriesAssigned: 6,
    entriesScored: 6,
    focus: ['Silhouette', 'Construction'],
  },
  {
    id: 'judge-lucia-moreno',
    name: 'Lucía Moreno',
    role: 'Sustainability Lead · Textile Futures',
    initials: 'LM',
    status: 'invited',
    entriesAssigned: 6,
    entriesScored: 0,
    focus: ['Traceability', 'Impact'],
  },
];

export interface SpotlightInfoCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  meta: readonly SpotlightMetaField[];
  tags?: readonly string[];
}

export const SPOTLIGHT_SETTINGS: readonly SpotlightInfoCard[] = [
  {
    id: 'settings-event',
    title: 'Event profile',
    subtitle: `${SPOTLIGHT_EVENT.name} · ${SPOTLIGHT_EVENT.theme}`,
    description:
      'Public event identity, competition brief and programme contacts.',
    meta: [
      { label: 'Season', value: SPOTLIGHT_EVENT.season },
      { label: 'Status', value: SPOTLIGHT_EVENT.statusLabel },
    ],
    tags: ['Event'],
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
  },
  {
    id: 'settings-rubric',
    title: 'Judging rubric',
    subtitle: 'Craft, originality, responsibility and narrative',
    description:
      'Weightings used by the judging panel when scoring shortlisted entries.',
    meta: [
      { label: 'Criteria', value: '4 weighted areas' },
      { label: 'Scale', value: '0 – 100' },
    ],
    tags: ['Judging'],
  },
  {
    id: 'settings-notifications',
    title: 'Notifications',
    subtitle: 'Applications, scoring deadlines and ceremony updates',
    description:
      'Choose which competition events trigger in-app and email alerts for the event team.',
    meta: [
      { label: 'Channels', value: 'In-app, email' },
      { label: 'Digest', value: 'Daily' },
    ],
    tags: ['Alerts'],
  },
];

export const SPOTLIGHT_HELP: readonly SpotlightInfoCard[] = [
  {
    id: 'help-stages',
    title: 'Running competition stages',
    subtitle: 'Event guide',
    description:
      'Move entries from applications through shortlisting, judging, finalists and results.',
    meta: [
      { label: 'Audience', value: 'Event team' },
      { label: 'Format', value: 'Guide' },
    ],
    tags: ['Guide'],
  },
  {
    id: 'help-judging',
    title: 'Assigning the judging panel',
    subtitle: 'Judging guide',
    description:
      'Invite judges, balance entry assignments and track scoring progress.',
    meta: [
      { label: 'Audience', value: 'Judging coordinators' },
      { label: 'Format', value: 'Walkthrough' },
    ],
    tags: ['Judging'],
  },
  {
    id: 'help-results',
    title: 'Publishing results',
    subtitle: 'Ceremony guide',
    description:
      'Finalise awarded entries and prepare the public results announcement.',
    meta: [
      { label: 'Audience', value: 'Event leads' },
      { label: 'Format', value: 'Checklist' },
    ],
    tags: ['Results'],
  },
  {
    id: 'help-support',
    title: 'Contact event support',
    subtitle: 'Adorzia Spotlight operations team',
    description:
      'Reach the Adorzia Spotlight operations team for competition assistance.',
    meta: [
      { label: 'Response', value: 'Within 1 business day' },
      { label: 'Channel', value: 'Email, in-app' },
    ],
    tags: ['Support'],
  },
];

export function eventDrawerRecord(
  event: SpotlightEvent = SPOTLIGHT_EVENT,
): SpotlightDrawerRecord {
  return {
    title: event.name,
    subtitle: `${event.season} · ${event.theme}`,
    description: event.description,
    meta: [
      { label: 'Status', value: event.statusLabel },
      { label: 'Applications', value: `${event.opensOn} – ${event.closesOn}` },
      { label: 'Judging window', value: event.judgingWindow },
      { label: 'Ceremony', value: event.ceremonyDate },
      { label: 'Prize', value: event.prize },
      { label: 'Entries', value: String(event.entriesCount) },
    ],
    tags: event.regions,
    footerHref: '/event',
    footerLabel: 'Open event profile',
  };
}

export function entryDrawerRecord(
  entry: SpotlightEntry,
): SpotlightDrawerRecord {
  return {
    title: entry.title,
    subtitle: `${entry.designer} · ${entry.studio}`,
    description: entry.notes,
    meta: [
      { label: 'Stage', value: COMPETITION_STAGE_LABELS[entry.stage] },
      { label: 'Category', value: entry.category },
      { label: 'Region', value: entry.region },
      { label: 'Submitted', value: entry.submittedAt },
      {
        label: 'Score',
        value: entry.score !== undefined ? `${entry.score} / 100` : 'Pending',
      },
      { label: 'Designer', value: entry.designer },
    ],
    tags: [entry.category, COMPETITION_STAGE_LABELS[entry.stage]],
    footerHref: COMPETITION_STAGE_LINKS[entry.stage],
    footerLabel: `Open ${COMPETITION_STAGE_LABELS[entry.stage]}`,
  };
}

export function judgeDrawerRecord(
  judge: SpotlightJudge,
): SpotlightDrawerRecord {
  return {
    title: judge.name,
    subtitle: judge.role,
    description: `${judge.name} is reviewing Spotlight entries with a focus on ${judge.focus.join(' and ')}.`,
    meta: [
      { label: 'Status', value: JUDGE_STATUS_LABELS[judge.status] },
      { label: 'Assigned', value: String(judge.entriesAssigned) },
      { label: 'Scored', value: String(judge.entriesScored) },
      {
        label: 'Progress',
        value: `${Math.round((judge.entriesScored / judge.entriesAssigned) * 100)}%`,
      },
    ],
    tags: judge.focus,
    footerHref: '/stages/judging',
    footerLabel: 'Open judging',
  };
}
