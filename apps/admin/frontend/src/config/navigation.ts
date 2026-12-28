import {
  Activity,
  BadgeCheck,
  Building2,
  ChartLine,
  FileText,
  Inbox,
  LayoutDashboard,
  LibraryBig,
  ListChecks,
  MonitorCog,
  ScrollText,
  Settings,
  ShieldAlert,
  Trophy,
  UserRoundSearch,
  UsersRound,
} from 'lucide-react';
import type { AppIdentity, AppNavigation } from '@adorzia/ui';

/** Browser-storage key for the persisted Admin sidebar collapse preference. */
export const ADMIN_SIDEBAR_STORAGE_KEY = 'adorzia.admin.sidebar';

/** Admin ecosystem control center identity rendered in the shared app shell. */
export const ADMIN_IDENTITY: AppIdentity = {
  brand: 'ADORZIA',
  appName: 'Admin',
  workspaceLabel: 'Ecosystem control center',
  workspaceName: 'Platform operations',
  homePath: '/overview',
};

/** Admin grouped, hierarchical sidebar — verification, moderation and ecosystem monitoring. */
export const ADMIN_NAVIGATION: AppNavigation = {
  defaultPath: '/overview',
  sections: [
    {
      id: 'control',
      title: 'Control center',
      variant: 'list',
      items: [
        {
          id: 'overview',
          label: 'Overview',
          to: '/overview',
          icon: LayoutDashboard,
          description: 'Ecosystem command summary',
        },
      ],
    },
    {
      id: 'governance',
      title: 'Governance',
      variant: 'tree',
      items: [
        {
          id: 'verification',
          label: 'Verification',
          to: '/governance/verification',
          icon: BadgeCheck,
          badge: '3',
          description: 'Designer and brand verification',
          defaultExpanded: true,
          children: [
            {
              id: 'verification-queue',
              label: 'Verification queue',
              to: '/governance/verification/queue',
              icon: Inbox,
              description: 'Pending verification requests',
            },
            {
              id: 'verification-designers',
              label: 'Designers',
              to: '/governance/verification/designers',
              icon: UserRoundSearch,
              description: 'Designer verification records',
            },
            {
              id: 'verification-brands',
              label: 'Brands',
              to: '/governance/verification/brands',
              icon: Building2,
              description: 'Brand verification records',
            },
          ],
        },
        {
          id: 'moderation',
          label: 'Moderation',
          to: '/governance/moderation',
          icon: ShieldAlert,
          badge: '4',
          description: 'Reports and content flags',
          defaultExpanded: true,
          children: [
            {
              id: 'moderation-reports',
              label: 'Reports',
              to: '/governance/moderation/reports',
              icon: FileText,
              description: 'Community and brand reports',
            },
            {
              id: 'moderation-flags',
              label: 'Content flags',
              to: '/governance/moderation/flags',
              icon: ListChecks,
              description: 'Automated content flags',
            },
          ],
        },
      ],
    },
    {
      id: 'ecosystem',
      title: 'Ecosystem',
      variant: 'tree',
      items: [
        {
          id: 'monitoring',
          label: 'Monitoring',
          to: '/ecosystem/monitoring',
          icon: Activity,
          description: 'Platform and growth monitoring',
          children: [
            {
              id: 'monitoring-platform',
              label: 'Platform health',
              to: '/ecosystem/monitoring/platform',
              icon: MonitorCog,
              description: 'Service health and latency',
            },
            {
              id: 'monitoring-growth',
              label: 'Growth signals',
              to: '/ecosystem/monitoring/growth',
              icon: ChartLine,
              description: 'Adoption and retention trends',
            },
          ],
        },
        {
          id: 'directory',
          label: 'Directory',
          to: '/ecosystem/directory',
          icon: LibraryBig,
          description: 'Ecosystem directory records',
          children: [
            {
              id: 'directory-designers',
              label: 'Designers',
              to: '/ecosystem/directory/designers',
              icon: UsersRound,
              description: 'Designer directory',
            },
            {
              id: 'directory-brands',
              label: 'Brands',
              to: '/ecosystem/directory/brands',
              icon: Building2,
              description: 'Brand directory',
            },
            {
              id: 'directory-spotlights',
              label: 'Spotlights',
              to: '/ecosystem/directory/spotlights',
              icon: Trophy,
              description: 'Spotlight programme directory',
            },
          ],
        },
      ],
    },
  ],
  footer: {
    title: 'Administration',
    items: [
      { id: 'settings', label: 'Settings', to: '/settings', icon: Settings },
      {
        id: 'audit-logs',
        label: 'Audit Logs',
        to: '/audit-logs',
        icon: ScrollText,
      },
    ],
  },
};
