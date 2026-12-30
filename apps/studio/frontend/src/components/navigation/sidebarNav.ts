import {
  Bell,
  BookOpen,
  Boxes,
  BriefcaseBusiness,
  CircleUserRound,
  Compass,
  FolderKanban,
  IdCard,
  LayoutDashboard,
  Library,
  LifeBuoy,
  Palette,
  Settings,
  Trophy,
  UsersRound,
  Wallet,
} from 'lucide-react';
import type { AppIdentity, AppNavigation } from '@adorzia/ui';

import { useUnreadNotificationCount } from '../../stores/useNotificationsStore';
import { DESIGNER, UNREAD_NOTIFICATION_COUNT } from './data';

/** Browser-storage key for the persisted Studio sidebar collapse preference. */
export const STUDIO_SIDEBAR_STORAGE_KEY = 'adorzia.studio.sidebar';

/** Studio creative workspace identity rendered in the shared app shell. */
export const STUDIO_IDENTITY: AppIdentity = {
  brand: 'ADORZIA',
  appName: 'Studio',
  workspaceLabel: 'Workspace',
  workspaceName: DESIGNER.studio,
  homePath: '/dashboard',
};

/** Studio sidebar hierarchy: the twelve main workspace modules. */
export const STUDIO_NAVIGATION: AppNavigation = {
  defaultPath: '/dashboard',
  sections: [
    {
      id: 'workspace',
      title: 'Workspace',
      variant: 'list',
      items: [
        {
          id: 'dashboard',
          label: 'Dashboard',
          to: '/dashboard',
          icon: LayoutDashboard,
          description: 'Personal workspace overview',
        },
        {
          id: 'me',
          label: 'Me',
          to: '/me',
          icon: CircleUserRound,
          description: 'Private personal workspace: tasks, projects and notes',
        },
        {
          id: 'profile',
          label: 'Profile',
          to: '/profile',
          icon: IdCard,
          description: 'Public-facing professional identity',
        },
        {
          id: 'portfolio',
          label: 'Portfolio',
          to: '/portfolio',
          icon: Palette,
          description: 'Creative work showcase and visibility controls',
          children: [
            {
              id: 'portfolio-designs',
              label: 'All Designs',
              to: '/portfolio/designs',
              description: 'Every design, sketch and draft',
            },
            {
              id: 'portfolio-collections',
              label: 'Collections',
              to: '/portfolio/collections',
              description: 'Collections, moodboards and concepts',
            },
            {
              id: 'portfolio-insights',
              label: 'Portfolio Insights',
              to: '/portfolio/insights',
              description: 'Performance, reach and creative breakdown',
            },
          ],
        },
        {
          id: 'team',
          label: 'Team',
          to: '/team',
          icon: UsersRound,
          description: 'Creative teams and collaboration',
        },
      ],
    },
    {
      id: 'creative',
      title: 'Creative',
      variant: 'list',
      items: [
        {
          id: 'styleboxes',
          label: 'StyleBoxes',
          to: '/creative/styleboxes',
          icon: Boxes,
          badge: 3,
          description: 'Standardized design briefs',
        },
        {
          id: 'publications',
          label: 'Publications',
          to: '/publications',
          icon: BookOpen,
          description: 'Design publication and approval',
        },
        {
          id: 'projects',
          label: 'Projects',
          to: '/creative/projects',
          icon: FolderKanban,
          description: 'Brand collaborations and production milestones',
        },
        {
          id: 'design-library',
          label: 'Design Library',
          to: '/creative/design-library',
          icon: Library,
          description: 'Sketches, fabric swatches and collection assets',
        },
      ],
    },
    {
      id: 'career',
      title: 'Career',
      variant: 'list',
      items: [
        {
          id: 'opportunities',
          label: 'Opportunities',
          to: '/opportunities',
          icon: Compass,
          description: 'Commercial creative opportunities',
        },
        {
          id: 'job-portal',
          label: 'Job Portal',
          to: '/jobs',
          icon: BriefcaseBusiness,
          description: 'Fashion industry employment',
        },
        {
          id: 'earnings',
          label: 'Earnings',
          to: '/earnings',
          icon: Wallet,
          description: 'Financial performance',
        },
        {
          id: 'rankings',
          label: 'Rankings',
          to: '/rankings',
          icon: Trophy,
          description: 'Designer progression and recognition',
        },
      ],
    },
    {
      id: 'account',
      title: 'Account',
      variant: 'list',
      items: [
        {
          id: 'notifications',
          label: 'Notifications',
          to: '/notifications',
          icon: Bell,
          badge: UNREAD_NOTIFICATION_COUNT,
          description: 'Platform and activity updates',
        },
        {
          id: 'settings',
          label: 'Settings',
          to: '/settings',
          icon: Settings,
          description: 'Account and workspace management',
        },
      ],
    },
  ],
  footer: {
    title: 'Preferences',
    items: [
      {
        id: 'help-support',
        label: 'Help & Support',
        to: '/help-support',
        icon: LifeBuoy,
      },
    ],
  },
};

/**
 * Studio navigation with live badge counts sourced from workspace stores.
 * The static `STUDIO_NAVIGATION` above keeps seeded defaults for SSR tests and
 * configuration consumers.
 */
export function useStudioNavigation(): AppNavigation {
  const unreadCount = useUnreadNotificationCount();
  return {
    ...STUDIO_NAVIGATION,
    sections: STUDIO_NAVIGATION.sections.map((section) => ({
      ...section,
      items: section.items.map((item) =>
        item.id === 'notifications' ? { ...item, badge: unreadCount } : item,
      ),
    })),
  };
}
