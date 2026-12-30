import {
  BookOpen,
  Compass,
  FolderKanban,
  IdCard,
  Layers,
  LifeBuoy,
  UsersRound,
} from 'lucide-react';

import { PUBLICATIONS_LIBRARY } from '../../data/publications';
import {
  STUDIO_OPPORTUNITY_LISTINGS,
  STUDIO_TEAM_MEMBERS,
} from '../../data/studioModules';
import { INITIAL_LIBRARY_ASSETS } from '../../features/design-library/data/library';
import { STUDIO_HELP_GUIDES } from '../../features/help-support/data/help';
import { INITIAL_PORTFOLIO_PROJECTS } from '../../features/portfolio/data/mockPortfolio';
import { STUDIO_PROJECT_RECORDS } from '../../features/projects/data/projects';
import type { CommandItem } from './data';

/**
 * Universal search index derived from existing Studio datasets: portfolio
 * projects, collaborations, library assets, publications, opportunities, team
 * members and help resources. Selecting a result navigates to its module.
 */
export const STUDIO_SEARCH_INDEX: readonly CommandItem[] = [
  ...INITIAL_PORTFOLIO_PROJECTS.map((project) => {
    const disciplineLabel = project.discipline
      ? `${project.discipline.charAt(0).toUpperCase()}${project.discipline.slice(1)}`
      : 'Fashion';
    return {
      id: `record-portfolio-${project.id}`,
      group: 'Workspace records' as const,
      label: project.title,
      description: `Portfolio project · ${disciplineLabel} · ${project.tagline}`,
      icon: IdCard,
      href: `/portfolio/designs/${project.id}`,
    };
  }),
  ...STUDIO_PROJECT_RECORDS.map((project) => ({
    id: `record-project-${project.id}`,
    group: 'Workspace records' as const,
    label: project.title,
    description: `Project · ${project.brand} · ${project.status}`,
    icon: FolderKanban,
    href: '/creative/projects',
  })),
  ...INITIAL_LIBRARY_ASSETS.map((asset) => ({
    id: `record-asset-${asset.id}`,
    group: 'Workspace records' as const,
    label: asset.title,
    description: `Library ${asset.type.toLowerCase()} · ${asset.collection}`,
    icon: Layers,
    href: '/creative/design-library',
  })),
  ...PUBLICATIONS_LIBRARY.map((publication) => ({
    id: `record-publication-${publication.id}`,
    group: 'Workspace records' as const,
    label: publication.title,
    description: `Publication · ${publication.kind} · ${publication.status}`,
    icon: BookOpen,
    href: '/publications',
  })),
  ...STUDIO_OPPORTUNITY_LISTINGS.map((opportunity) => ({
    id: `record-opportunity-${opportunity.id}`,
    group: 'Workspace records' as const,
    label: opportunity.title,
    description: `Opportunity · ${opportunity.brand} · ${opportunity.location}`,
    icon: Compass,
    href: '/opportunities',
  })),
  ...STUDIO_TEAM_MEMBERS.map((member) => ({
    id: `record-team-${member.id}`,
    group: 'Workspace records' as const,
    label: member.name,
    description: `Team · ${member.role} · ${member.affiliation}`,
    icon: UsersRound,
    href: '/team',
  })),
  ...STUDIO_HELP_GUIDES.map((guide) => ({
    id: `record-help-${guide.id}`,
    group: 'Workspace records' as const,
    label: guide.title,
    description: `Help guide · ${guide.category}`,
    icon: LifeBuoy,
    href: '/help-support',
  })),
];
