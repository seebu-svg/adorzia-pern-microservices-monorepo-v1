import {
  Boxes,
  Briefcase,
  ChartLine,
  CircleUserRound,
  Compass,
  FolderKanban,
  LayoutDashboard,
  LifeBuoy,
  Settings,
  UsersRound,
  Wallet,
} from 'lucide-react';
import type { AppIdentity, AppNavigation } from '@adorzia/ui';

import { DESIGNER } from './data';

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

/** Studio sidebar hierarchy — designer-centric workspace navigation. */
export const STUDIO_NAVIGATION: AppNavigation = {
  defaultPath: '/dashboard',
  sections: [
    {
      id: 'overview',
      title: 'Overview',
      variant: 'list',
      items: [
        {
          id: 'dashboard',
          label: 'Dashboard',
          to: '/dashboard',
          icon: LayoutDashboard,
          description: 'Creative workspace overview',
        },
      ],
    },
    {
      id: 'create',
      title: 'Create',
      variant: 'list',
      items: [
        {
          id: 'styleboxes',
          label: 'StyleBoxes',
          to: '/creative/styleboxes',
          icon: Boxes,
          description: 'Collection storyboards',
        },
        {
          id: 'projects',
          label: 'Projects',
          to: '/creative/projects',
          icon: FolderKanban,
          description: 'Brand collaborations in flight',
        },
        {
          id: 'publications',
          label: 'Portfolio',
          to: '/me/portfolio',
          icon: Briefcase,
          description: 'Published portfolio pieces and collections',
        },
      ],
    },
    {
      id: 'connect',
      title: 'Connect',
      variant: 'list',
      items: [
        {
          id: 'opportunities',
          label: 'Opportunities',
          to: '/opportunities',
          icon: Compass,
          description: 'Open calls and commissions',
        },
        {
          id: 'team',
          label: 'Team',
          to: '/team',
          icon: UsersRound,
          description: 'Collaborators and studio partners',
        },
      ],
    },
    {
      id: 'grow',
      title: 'Grow',
      variant: 'list',
      items: [
        {
          id: 'me',
          label: 'Me',
          to: '/me',
          icon: CircleUserRound,
          description: 'Your creative identity and career record',
        },
        {
          id: 'progression',
          label: 'Progression',
          to: '/insights',
          icon: ChartLine,
          description: 'Career growth and performance insights',
        },
        {
          id: 'earnings',
          label: 'Earnings',
          to: '/earnings',
          icon: Wallet,
          description: 'Payouts and balances',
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
