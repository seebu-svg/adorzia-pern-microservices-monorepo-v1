import {
  Award,
  CalendarDays,
  ClipboardList,
  Gavel,
  LayoutDashboard,
  LifeBuoy,
  ListChecks,
  Settings,
  Trophy,
} from 'lucide-react';
import type { AppIdentity, AppNavigation } from '@adorzia/ui';

/** Browser-storage key for the persisted Spotlight sidebar collapse preference. */
export const SPOTLIGHT_SIDEBAR_STORAGE_KEY = 'adorzia.spotlight.sidebar';

/** Spotlight event workspace identity rendered in the shared app shell. */
export const SPOTLIGHT_IDENTITY: AppIdentity = {
  brand: 'ADORZIA',
  appName: 'Spotlight',
  workspaceLabel: 'Event workspace',
  workspaceName: 'Spotlight Awards 2027',
  homePath: '/overview',
};

/** Spotlight sidebar hierarchy — event-centric, organised around competition stages. */
export const SPOTLIGHT_NAVIGATION: AppNavigation = {
  defaultPath: '/overview',
  sections: [
    {
      id: 'event',
      title: 'Event',
      variant: 'list',
      items: [
        {
          id: 'overview',
          label: 'Overview',
          to: '/overview',
          icon: LayoutDashboard,
          description: 'Event command centre',
        },
        {
          id: 'event-profile',
          label: 'Event profile',
          to: '/event',
          icon: CalendarDays,
          description: 'Theme, dates and ceremony',
        },
      ],
    },
    {
      id: 'stages',
      title: 'Competition stages',
      variant: 'list',
      items: [
        {
          id: 'stage-applications',
          label: 'Applications',
          to: '/stages/applications',
          icon: ClipboardList,
          description: 'Incoming designer entries',
        },
        {
          id: 'stage-shortlisting',
          label: 'Shortlisting',
          to: '/stages/shortlisting',
          icon: ListChecks,
          description: 'Screen and shortlist entries',
        },
        {
          id: 'stage-judging',
          label: 'Judging',
          to: '/stages/judging',
          icon: Gavel,
          description: 'Panel review and scoring',
        },
        {
          id: 'stage-finalists',
          label: 'Finalists',
          to: '/stages/finalists',
          icon: Trophy,
          description: 'Finalist showcase cohort',
        },
        {
          id: 'stage-results',
          label: 'Results',
          to: '/stages/results',
          icon: Award,
          description: 'Awarded and published outcomes',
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
