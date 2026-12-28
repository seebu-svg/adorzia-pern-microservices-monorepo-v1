import {
  Bookmark,
  Building2,
  CalendarClock,
  Compass,
  Globe,
  Heart,
  Keyboard,
  Layers,
  LifeBuoy,
  Palette,
  Plus,
  Search,
  Shirt,
  Sparkles,
  Upload,
  UserPlus,
  type LucideIcon,
} from 'lucide-react';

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
  level: {
    title: 'Atelier Gold',
    tier: 'Level 4',
    points: 2480,
    nextLevel: 'Platinum',
    nextLevelPoints: 3000,
    progress: 83,
  },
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
      'The silk drape on Look 04 is stunning — could we refine the hem before Friday?',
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
      'Moodboard for the lookbook shoot is uploaded — let me know your thoughts.',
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
    href: '#help-center',
    icon: LifeBuoy,
  },
  {
    id: 'guided-tours',
    label: 'Guided tours',
    description: 'Replay the Studio workspace walkthrough',
    href: '#guided-tours',
    icon: Compass,
  },
  {
    id: 'keyboard-shortcuts',
    label: 'Keyboard shortcuts',
    description: 'Work faster with Studio hotkeys',
    href: '#keyboard-shortcuts',
    icon: Keyboard,
  },
  {
    id: 'contact-support',
    label: 'Contact support',
    description: 'Reach the Adorzia designer support team',
    href: '#contact-support',
    icon: Heart,
  },
];

export type CommandGroup =
  | 'Quick actions'
  | 'Recent designs'
  | 'Collections'
  | 'Brands';

export const COMMAND_GROUPS: CommandGroup[] = [
  'Quick actions',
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

export const COMMAND_ITEMS: CommandItem[] = [
  {
    id: 'new-design',
    group: 'Quick actions',
    label: 'New design draft',
    description: 'Start a fresh garment concept in the studio',
    icon: Plus,
    href: '#new-design',
  },
  {
    id: 'upload-lookbook',
    group: 'Quick actions',
    label: 'Upload lookbook',
    description: 'Add sketches, fabric notes or campaign imagery',
    icon: Upload,
    href: '#upload-lookbook',
  },
  {
    id: 'invite-collaborator',
    group: 'Quick actions',
    label: 'Invite a collaborator',
    description: 'Bring a pattern maker or stylist into a project',
    icon: UserPlus,
    href: '#invite-collaborator',
  },
  {
    id: 'schedule-review',
    group: 'Quick actions',
    label: 'Schedule a review',
    description: 'Book a collection review with a brand partner',
    icon: CalendarClock,
    href: '#schedule-review',
  },
  {
    id: 'search-studio',
    group: 'Quick actions',
    label: 'Search the workspace',
    description: 'Find designs, assets, brands and team members',
    icon: Search,
    href: '#search-studio',
  },
  {
    id: 'design-velvet-noir',
    group: 'Recent designs',
    label: 'Velvet Noir — Look 04',
    description: 'Evening gown · Edited 2 hours ago',
    icon: Shirt,
    href: '#design-velvet-noir',
  },
  {
    id: 'design-ivory-silk',
    group: 'Recent designs',
    label: 'Ivory Silk Gown',
    description: 'Bridal capsule · Edited yesterday',
    icon: Shirt,
    href: '#design-ivory-silk',
  },
  {
    id: 'design-tailored-blazer',
    group: 'Recent designs',
    label: 'Sculpted Tailored Blazer',
    description: 'Resort tailoring · Edited 3 days ago',
    icon: Palette,
    href: '#design-tailored-blazer',
  },
  {
    id: 'collection-atelier-noir',
    group: 'Collections',
    label: 'Atelier Noir — SS27',
    description: '12 looks · In review',
    icon: Layers,
    href: '#collection-atelier-noir',
  },
  {
    id: 'collection-capsule',
    group: 'Collections',
    label: 'Atelier Capsule 04',
    description: '6 looks · Draft',
    icon: Sparkles,
    href: '#collection-capsule',
  },
  {
    id: 'collection-bridal',
    group: 'Collections',
    label: 'Bridal Lookbook 26',
    description: '8 looks · Published',
    icon: Bookmark,
    href: '#collection-bridal',
  },
  {
    id: 'brand-maison-lumiere',
    group: 'Brands',
    label: 'Maison Lumière',
    description: 'Paris · Active collaboration',
    icon: Building2,
    href: '#brand-maison-lumiere',
  },
  {
    id: 'brand-studio-marchetti',
    group: 'Brands',
    label: 'Studio Marchetti',
    description: 'Milan · Verified partner',
    icon: Building2,
    href: '#brand-studio-marchetti',
  },
  {
    id: 'brand-kora-atelier',
    group: 'Brands',
    label: 'Kora Atelier',
    description: 'Lagos · New connection',
    icon: Globe,
    href: '#brand-kora-atelier',
  },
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
