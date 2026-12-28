import {
  ClipboardList,
  Contact,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  LifeBuoy,
  Settings,
  SquareKanban,
  UsersRound,
} from 'lucide-react';
import type { AppIdentity, AppNavigation } from '@adorzia/ui';

/** Browser-storage key for the persisted Brands sidebar collapse preference. */
export const BRANDS_SIDEBAR_STORAGE_KEY = 'adorzia.brands.sidebar';

/** Brands business workspace identity rendered in the shared app shell. */
export const BRANDS_IDENTITY: AppIdentity = {
  brand: 'ADORZIA',
  appName: 'Brands',
  workspaceLabel: 'Brand workspace',
  workspaceName: 'Maison Lumière',
  homePath: '/overview',
};

/** Brands sidebar hierarchy — project management, talent and recruitment. */
export const BRANDS_NAVIGATION: AppNavigation = {
  defaultPath: '/overview',
  sections: [
    {
      id: 'overview',
      title: 'Overview',
      variant: 'list',
      items: [
        {
          id: 'overview',
          label: 'Overview',
          to: '/overview',
          icon: LayoutDashboard,
          description: 'Business workspace summary',
        },
      ],
    },
    {
      id: 'projects',
      title: 'Projects',
      variant: 'list',
      items: [
        {
          id: 'projects',
          label: 'All projects',
          to: '/projects',
          icon: FolderKanban,
          description: 'Project data table',
        },
        {
          id: 'project-board',
          label: 'Project board',
          to: '/projects/board',
          icon: SquareKanban,
          description: 'Kanban project pipeline',
        },
      ],
    },
    {
      id: 'talent',
      title: 'Talent',
      variant: 'list',
      items: [
        {
          id: 'talent-pool',
          label: 'Talent pool',
          to: '/talent',
          icon: UsersRound,
          description: 'Searchable designer table',
        },
        {
          id: 'designer-profiles',
          label: 'Designer profiles',
          to: '/talent/profiles',
          icon: Contact,
          description: 'Designer profile cards',
        },
      ],
    },
    {
      id: 'recruitment',
      title: 'Recruitment',
      variant: 'list',
      items: [
        {
          id: 'briefs',
          label: 'Briefs',
          to: '/recruitment/briefs',
          icon: ClipboardList,
          description: 'Open recruitment briefs',
        },
        {
          id: 'applications',
          label: 'Applications',
          to: '/recruitment/applications',
          icon: Inbox,
          description: 'Incoming designer applications',
        },
      ],
    },
  ],
  footer: {
    title: 'Preferences',
    items: [
      { id: 'settings', label: 'Settings', to: '/settings', icon: Settings },
      {
        id: 'help-support',
        label: 'Help & Support',
        to: '/help-support',
        icon: LifeBuoy,
      },
    ],
  },
};
