import {
  Bell,
  BookOpen,
  Bookmark,
  Boxes,
  BriefcaseBusiness,
  Building2,
  CalendarClock,
  CircleUserRound,
  Compass,
  FolderKanban,
  Globe,
  Heart,
  IdCard,
  Keyboard,
  Layers,
  LayoutDashboard,
  Library,
  LifeBuoy,
  Palette,
  Plus,
  Search,
  Settings,
  Shirt,
  Trophy,
  Upload,
  UserPlus,
  UsersRound,
  Wallet,
  type LucideIcon,
} from 'lucide-react';

import { CURRENT_DESIGNER_LEVEL } from '../../data/rankings';
import { STUDIO_SEARCH_INDEX } from './searchIndex';

export type AvailabilityStatus = 'available' | 'busy' | 'away';

export interface DesignerProfile {
  name: string;
  role: string;
  studio: string;
  handle: string;
  location: string;
  initials: string;
  availability: AvailabilityStatus;
  availabilityLabel: string;
  openSlots: number;
  verification: {
    label: string;
    detail: string;
  };
  level: {
    title: string;
    tier: string;
    points: number;
    nextLevel: string;
    nextLevelPoints: number;
    progress: number;
  };
}

export const DESIGNER: DesignerProfile = {
  name: 'Amara Okafor',
  role: 'Senior Fashion Designer',
  studio: 'Maison Okafor',
  handle: 'amaraokafor',
  location: 'Lagos, Nigeria',
  initials: 'AO',
  availability: 'available',
  availabilityLabel: 'Available for commissions',
  openSlots: 2,
  verification: {
    label: 'Verified designer',
    detail: 'Identity and studio verified',
  },
  level: CURRENT_DESIGNER_LEVEL,
};

export interface MessagePreview {
  id: string;
  sender: string;
  initials: string;
  role: string;
  preview: string;
  time: string;
  unread: boolean;
}

export const MOCK_MESSAGES: MessagePreview[] = [
  {
    id: 'message-1',
    sender: 'Lena Fischer',
    initials: 'LF',
    role: 'Brand Director · Maison Lumière',
    preview:
      'The silk drape on Look 04 is stunning. Could we refine the hem before Friday?',
    time: '2m',
    unread: true,
  },
  {
    id: 'message-2',
    sender: 'Marcus Chen',
    initials: 'MC',
    role: 'Production Lead · Atelier Nord',
    preview:
      'Fabric samples for the SS27 capsule arrived. Ready for your review.',
    time: '18m',
    unread: true,
  },
  {
    id: 'message-3',
    sender: 'Sofia Rossi',
    initials: 'SR',
    role: 'Fashion Editor · Vogue Italia',
    preview:
      'Would love to feature Velvet Noir in our emerging designers edit.',
    time: '1h',
    unread: false,
  },
  {
    id: 'message-4',
    sender: 'Malik Johnson',
    initials: 'MJ',
    role: 'Editorial Photographer',
    preview:
      'Moodboard for the lookbook shoot is uploaded. Let me know your thoughts.',
    time: '3h',
    unread: false,
  },
];

export const UNREAD_MESSAGE_COUNT = MOCK_MESSAGES.filter(
  (message) => message.unread,
).length;

export type NotificationKind =
  | 'review'
  | 'collaboration'
  | 'verification'
  | 'payout';

export interface StudioNotification {
  id: string;
  kind: NotificationKind;
  title: string;
  description: string;
  time: string;
  unread: boolean;
}

export const MOCK_NOTIFICATIONS: StudioNotification[] = [
  {
    id: 'notification-1',
    kind: 'review',
    title: 'Collection review scheduled',
    description: 'Atelier Noir · SS27 lookbook review tomorrow at 10:00.',
    time: '10m',
    unread: true,
  },
  {
    id: 'notification-2',
    kind: 'collaboration',
    title: 'New brand collaboration request',
    description: 'Maison Lumière invited you to co-create a resort capsule.',
    time: '1h',
    unread: true,
  },
  {
    id: 'notification-3',
    kind: 'verification',
    title: 'Verification complete',
    description: 'Your identity and studio documents have been approved.',
    time: 'Yesterday',
    unread: false,
  },
  {
    id: 'notification-4',
    kind: 'payout',
    title: 'Payout processed',
    description: '€4,250.00 transferred to your studio account.',
    time: '2d',
    unread: false,
  },
];

export const UNREAD_NOTIFICATION_COUNT = MOCK_NOTIFICATIONS.filter(
  (notification) => notification.unread,
).length;

export interface HelpLink {
  id: string;
  label: string;
  description: string;
  href: string;
  icon: LucideIcon;
}

export const HELP_LINKS: HelpLink[] = [
  {
    id: 'help-center',
    label: 'Help center',
    description: 'Guides for collections, reviews and payouts',
    href: '/help-support',
    icon: LifeBuoy,
  },
  {
    id: 'guided-tours',
    label: 'Guided tours',
    description: 'Replay the Studio workspace walkthrough',
    href: '/help-support',
    icon: Compass,
  },
  {
    id: 'keyboard-shortcuts',
    label: 'Keyboard shortcuts',
    description: 'Work faster with Studio hotkeys',
    href: '/help-support',
    icon: Keyboard,
  },
  {
    id: 'contact-support',
    label: 'Contact support',
    description: 'Reach the Adorzia designer support team',
    href: '/help-support',
    icon: Heart,
  },
];

export type CommandGroup =
  | 'Quick actions'
  | 'Workspace'
  | 'Workspace records'
  | 'Recent designs'
  | 'Collections'
  | 'Brands';

export const COMMAND_GROUPS: CommandGroup[] = [
  'Quick actions',
  'Workspace',
  'Workspace records',
  'Recent designs',
  'Collections',
  'Brands',
];

export interface CommandItem {
  id: string;
  group: CommandGroup;
  label: string;
  description: string;
  icon: LucideIcon;
  href: string;
}

export const STATIC_COMMAND_ITEMS: CommandItem[] = [
  {
    id: 'new-design',
    group: 'Quick actions',
    label: 'New design draft',
    description: 'Start a fresh garment concept in the studio',
    icon: Plus,
    href: '/portfolio/designs/new',
  },
  {
    id: 'upload-lookbook',
    group: 'Quick actions',
    label: 'Upload lookbook',
    description: 'Add sketches, fabric notes or campaign imagery',
    icon: Upload,
    href: '/creative/design-library',
  },
  {
    id: 'invite-collaborator',
    group: 'Quick actions',
    label: 'Invite a collaborator',
    description: 'Bring a pattern maker or stylist into a project',
    icon: UserPlus,
    href: '/team',
  },
  {
    id: 'schedule-review',
    group: 'Quick actions',
    label: 'Schedule a review',
    description: 'Book a collection review with a brand partner',
    icon: CalendarClock,
    href: '/creative/projects',
  },
  {
    id: 'search-studio',
    group: 'Quick actions',
    label: 'Search the workspace',
    description:
      'Open the dashboard and search designs, assets, brands and team',
    icon: Search,
    href: '/dashboard',
  },
  {
    id: 'page-dashboard',
    group: 'Workspace',
    label: 'Dashboard',
    description: 'Personal workspace overview',
    icon: LayoutDashboard,
    href: '/dashboard',
  },
  {
    id: 'page-me',
    group: 'Workspace',
    label: 'Me',
    description: 'Personal creative workspace',
    icon: CircleUserRound,
    href: '/me',
  },
  {
    id: 'page-profile',
    group: 'Workspace',
    label: 'Profile',
    description: 'Public-facing professional identity, skills and availability',
    icon: IdCard,
    href: '/profile',
  },
  {
    id: 'page-portfolio',
    group: 'Workspace',
    label: 'Portfolio',
    description: 'Creative showcase of designs, sketches and collections',
    icon: Layers,
    href: '/portfolio/designs',
  },
  {
    id: 'page-portfolio-designs',
    group: 'Workspace',
    label: 'All Designs',
    description: 'Portfolio project catalogue, featured work and visibility',
    icon: Shirt,
    href: '/portfolio/designs',
  },
  {
    id: 'page-portfolio-collections',
    group: 'Workspace',
    label: 'Collections',
    description: 'Published collections, moodboards and concepts',
    icon: Bookmark,
    href: '/portfolio/collections',
  },
  {
    id: 'page-portfolio-insights',
    group: 'Workspace',
    label: 'Portfolio Insights',
    description: 'Portfolio performance, top designs and discipline mix',
    icon: Trophy,
    href: '/portfolio/insights',
  },
  {
    id: 'page-profile-credits',
    group: 'Workspace',
    label: 'Design Credits',
    description: 'Verified creative contributions and career record',
    icon: BookOpen,
    href: '/profile/credits',
  },
  {
    id: 'page-team',
    group: 'Workspace',
    label: 'Team',
    description: 'Creative teams, members and collaboration',
    icon: UsersRound,
    href: '/team',
  },
  {
    id: 'page-styleboxes',
    group: 'Workspace',
    label: 'StyleBoxes',
    description: 'Standardized design briefs, submissions and results',
    icon: Boxes,
    href: '/creative/styleboxes',
  },
  {
    id: 'page-publications',
    group: 'Workspace',
    label: 'Publications',
    description: 'Design publication and approval',
    icon: BookOpen,
    href: '/publications',
  },
  {
    id: 'page-projects',
    group: 'Workspace',
    label: 'Projects',
    description: 'Brand collaborations and production milestones',
    icon: FolderKanban,
    href: '/creative/projects',
  },
  {
    id: 'page-design-library',
    group: 'Workspace',
    label: 'Design Library',
    description: 'Sketches, fabric swatches, references and lookbooks',
    icon: Library,
    href: '/creative/design-library',
  },
  {
    id: 'page-opportunities',
    group: 'Workspace',
    label: 'Opportunities',
    description: 'Commercial creative opportunities',
    icon: Compass,
    href: '/opportunities',
  },
  {
    id: 'page-job-portal',
    group: 'Workspace',
    label: 'Job Portal',
    description: 'Fashion industry employment',
    icon: BriefcaseBusiness,
    href: '/jobs',
  },
  {
    id: 'page-earnings',
    group: 'Workspace',
    label: 'Earnings',
    description: 'Financial performance, payouts and history',
    icon: Wallet,
    href: '/earnings',
  },
  {
    id: 'page-rankings',
    group: 'Workspace',
    label: 'Rankings',
    description: 'Designer progression and recognition',
    icon: Trophy,
    href: '/rankings',
  },
  {
    id: 'page-notifications',
    group: 'Workspace',
    label: 'Notifications',
    description: 'Platform and activity updates',
    icon: Bell,
    href: '/notifications',
  },
  {
    id: 'page-settings',
    group: 'Workspace',
    label: 'Settings',
    description: 'Account and workspace management',
    icon: Settings,
    href: '/settings',
  },
  {
    id: 'page-help-support',
    group: 'Workspace',
    label: 'Help & Support',
    description: 'Guides, shortcuts, FAQ and support requests',
    icon: LifeBuoy,
    href: '/help-support',
  },
  {
    id: 'design-velvet-noir',
    group: 'Recent designs',
    label: 'Velvet Noir · Look 04',
    description: 'Evening gown · Edited 2 hours ago',
    icon: Shirt,
    href: '/portfolio/designs/portfolio-velvet-noir',
  },
  {
    id: 'design-ivory-silk',
    group: 'Recent designs',
    label: 'Ivory Silk Gown',
    description: 'Bridal capsule · Edited yesterday',
    icon: Shirt,
    href: '/portfolio/designs/portfolio-ivory-silk-gown',
  },
  {
    id: 'design-tailored-blazer',
    group: 'Recent designs',
    label: 'Sculpted Tailored Blazer',
    description: 'Resort tailoring · Edited 3 days ago',
    icon: Palette,
    href: '/portfolio/designs/portfolio-sculpted-tailored-blazer',
  },
  {
    id: 'collection-atelier-noir',
    group: 'Collections',
    label: 'Atelier Noir · SS27',
    description: '12 looks · In review',
    icon: Layers,
    href: '/creative/styleboxes',
  },
  {
    id: 'collection-capsule',
    group: 'Collections',
    label: 'Atelier Capsule 04',
    description: '6 looks · Draft',
    icon: Shirt,
    href: '/creative/styleboxes',
  },
  {
    id: 'collection-bridal',
    group: 'Collections',
    label: 'Bridal Lookbook 26',
    description: '8 looks · Published',
    icon: Bookmark,
    href: '/publications',
  },
  {
    id: 'brand-maison-lumiere',
    group: 'Brands',
    label: 'Maison Lumière',
    description: 'Paris · Active collaboration',
    icon: Building2,
    href: '/creative/projects',
  },
  {
    id: 'brand-studio-marchetti',
    group: 'Brands',
    label: 'Studio Marchetti',
    description: 'Milan · Verified partner',
    icon: Building2,
    href: '/creative/projects',
  },
  {
    id: 'brand-kora-atelier',
    group: 'Brands',
    label: 'Kora Atelier',
    description: 'Lagos · New connection',
    icon: Globe,
    href: '/opportunities',
  },
];

/** Command palette index: workspace pages, quick actions and derived records. */
export const COMMAND_ITEMS: CommandItem[] = [
  ...STATIC_COMMAND_ITEMS,
  ...STUDIO_SEARCH_INDEX,
];

export function filterCommands(query: string): CommandItem[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return COMMAND_ITEMS;
  return COMMAND_ITEMS.filter((item) =>
    `${item.label} ${item.description} ${item.group}`
      .toLowerCase()
      .includes(needle),
  );
}
