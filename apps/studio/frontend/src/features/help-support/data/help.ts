export type HelpGuideCategory =
  | 'Getting started'
  | 'Collections'
  | 'Career'
  | 'Account';

export interface HelpGuide {
  id: string;
  title: string;
  description: string;
  category: HelpGuideCategory;
  readTime: string;
  highlights: readonly string[];
}

export interface KeyboardShortcut {
  id: string;
  keys: readonly string[];
  label: string;
  scope: string;
}

export interface HelpFaqEntry {
  id: string;
  question: string;
  answer: string;
  category: HelpGuideCategory;
}

export const SUPPORT_TOPICS = [
  'Account & access',
  'Projects & collaborations',
  'StyleBoxes & submissions',
  'Publications & reviews',
  'Payouts & billing',
  'Technical issue',
] as const;

export type SupportTopic = (typeof SUPPORT_TOPICS)[number];

export type SupportRequestStatus = 'Submitted' | 'In review' | 'Resolved';

export interface SupportRequest {
  id: string;
  reference: string;
  topic: SupportTopic;
  subject: string;
  message: string;
  status: SupportRequestStatus;
  createdAt: string;
}

export interface NewSupportRequestDraft {
  topic: SupportTopic;
  subject: string;
  message: string;
}

export const STUDIO_HELP_GUIDES: readonly HelpGuide[] = [
  {
    id: 'guide-getting-started',
    title: 'Your first week in Studio',
    description:
      'Set up your studio identity, publish a portfolio project and understand how the workspace fits together.',
    category: 'Getting started',
    readTime: '4 min read',
    highlights: [
      'Complete your designer profile and availability',
      'Publish your first portfolio project',
      'Bookmark recommended opportunities',
    ],
  },
  {
    id: 'guide-styleboxes',
    title: 'Entering a StyleBox',
    description:
      'From the design brief and archetype to deliverables, submission workspace and jury feedback.',
    category: 'Collections',
    readTime: '6 min read',
    highlights: [
      'Read the brief, mutation and restrictions',
      'Upload deliverables in the submission workspace',
      'Review evaluation criteria before submitting',
    ],
  },
  {
    id: 'guide-publications',
    title: 'Publishing a collection or lookbook',
    description:
      'Prepare a publication submission, respond to revision requests and track approval to public release.',
    category: 'Collections',
    readTime: '5 min read',
    highlights: [
      'Submit for approval with full credits',
      'Resolve reviewer feedback and resubmit',
      'Track published designs and editorial features',
    ],
  },
  {
    id: 'guide-projects-library',
    title: 'Organising projects and the Design Library',
    description:
      'Track brand collaborations with milestones and tasks, and keep sketches, swatches and lookbooks linked to projects.',
    category: 'Collections',
    readTime: '5 min read',
    highlights: [
      'Create a project brief and share milestones',
      'Upload assets and link them to a project',
      'Use status tabs to spot work awaiting review',
    ],
  },
  {
    id: 'guide-payouts',
    title: 'Getting paid for collaborations',
    description:
      'Understand cleared balances, pending milestones, payout requests and the history of transfers.',
    category: 'Career',
    readTime: '3 min read',
    highlights: [
      'Request a payout once funds are cleared',
      'Track pending milestone approvals',
      'Review payout history and references',
    ],
  },
  {
    id: 'guide-account',
    title: 'Account, notifications and workspace settings',
    description:
      'Manage your availability, notification preferences, appearance and the notifications you have already read.',
    category: 'Account',
    readTime: '3 min read',
    highlights: [
      'Update availability from your Profile',
      'Mark notifications as read across the workspace',
      'Tune alerts and appearance in Settings',
    ],
  },
];

export const STUDIO_KEYBOARD_SHORTCUTS: readonly KeyboardShortcut[] = [
  {
    id: 'shortcut-palette',
    keys: ['Ctrl / ⌘', 'K'],
    label: 'Open the command palette (search pages, designs and records)',
    scope: 'Global',
  },
  {
    id: 'shortcut-palette-nav',
    keys: ['↑', '↓'],
    label: 'Move between command palette results',
    scope: 'Command palette',
  },
  {
    id: 'shortcut-palette-select',
    keys: ['↵'],
    label: 'Open the highlighted command palette result',
    scope: 'Command palette',
  },
  {
    id: 'shortcut-close',
    keys: ['Esc'],
    label: 'Close dialogs, drawers, menus and the command palette',
    scope: 'Global',
  },
  {
    id: 'shortcut-focus',
    keys: ['Tab', 'Shift + Tab'],
    label: 'Move focus forward and backward through controls',
    scope: 'Global',
  },
];

export const STUDIO_HELP_FAQ: readonly HelpFaqEntry[] = [
  {
    id: 'faq-profile-vs-portfolio-vs-projects',
    question: 'What is the difference between Profile, Portfolio and Projects?',
    answer:
      'Profile is your public-facing professional identity — bio, skills, experience, availability, achievements and Digital Design Passport. Portfolio is your creative work — designs, sketches, collections and insights with public or private visibility controls. Projects tracks the milestones, tasks and deliverables of brand collaborations in flight. Me is your private designer-only workspace for tasks, drafts and notes.',
    category: 'Collections',
  },
  {
    id: 'faq-library-linking',
    question: 'How do Design Library assets connect to projects?',
    answer:
      'Open any asset preview and choose a project from the Linked project selector. The asset and project then show the connection across both modules.',
    category: 'Collections',
  },
  {
    id: 'faq-notification-read-state',
    question: 'Does marking a notification as read persist?',
    answer:
      'Yes. Read state is stored in your browser workspace storage, so the sidebar badge and top navigation menu stay in sync after a reload.',
    category: 'Account',
  },
  {
    id: 'faq-payout-request',
    question: 'When can I request a payout?',
    answer:
      'Request a payout from Earnings once funds are cleared. Requesting a payout marks the request as submitted until the transfer is processed.',
    category: 'Career',
  },
  {
    id: 'faq-support-response',
    question: 'What happens after I submit a support request?',
    answer:
      'Your request appears in the submitted list on this page with a reference number and status. The designer support team responds in Studio notifications.',
    category: 'Getting started',
  },
];

export interface StudioHelpContent {
  guides: readonly HelpGuide[];
  shortcuts: readonly KeyboardShortcut[];
  faq: readonly HelpFaqEntry[];
  topics: readonly SupportTopic[];
}

export const STUDIO_HELP_CONTENT: StudioHelpContent = {
  guides: STUDIO_HELP_GUIDES,
  shortcuts: STUDIO_KEYBOARD_SHORTCUTS,
  faq: STUDIO_HELP_FAQ,
  topics: SUPPORT_TOPICS,
};

/** Builds a submitted support request from the contact form. */
export function buildSupportRequest(
  draft: NewSupportRequestDraft,
  existing: readonly SupportRequest[],
): SupportRequest {
  const sequence = existing.length + 1;
  return {
    id: `support-${Date.now()}-${sequence}`,
    reference: `SUP-${String(2400 + sequence).padStart(4, '0')}`,
    topic: draft.topic,
    subject: draft.subject,
    message: draft.message,
    status: 'Submitted',
    createdAt: 'Just now',
  };
}
