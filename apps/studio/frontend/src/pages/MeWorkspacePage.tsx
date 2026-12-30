import { DashboardGrid, PageShell } from '@adorzia/ui';

import {
  DraftDesignsPanel,
  MeActivityHeatmapPanel,
  MeActivityPanel,
  MeMetricsRow,
  MeNotesPanel,
  MeWorkspaceHeaderPanel,
  MyCalendarPanel,
  MyProjectsPanel,
  MyTasksPanel,
  PersonalGoalsPanel,
  SavedResourcesPanel,
} from '../features/me/components/MeWorkspacePanels';

/**
 * Me: private personal creative workspace laid out as a responsive 12-column
 * Bento Grid with daily tasks, calendar, project progress, goals, drafts,
 * notes, activity heatmap, saved resources and recent activity.
 */
export function MeWorkspacePage() {
  return (
    <PageShell title="Me" layout="wide" hideHeader>
      <DashboardGrid>
        <MeWorkspaceHeaderPanel />
        <MeMetricsRow />
        <MyTasksPanel />
        <MyCalendarPanel />
        <MyProjectsPanel />
        <PersonalGoalsPanel />
        <DraftDesignsPanel />
        <MeNotesPanel />
        <MeActivityHeatmapPanel />
        <SavedResourcesPanel />
        <MeActivityPanel />
      </DashboardGrid>
    </PageShell>
  );
}
