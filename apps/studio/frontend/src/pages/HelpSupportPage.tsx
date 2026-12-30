import { useMemo, useState } from 'react';
import {
  DashboardCard,
  DashboardGrid,
  DashboardLoadingLayout,
  DataStateBoundary,
  PageShell,
  SelectField,
  Button,
  Badge,
  type DashboardDataState,
} from '@adorzia/ui';

import { EditorialEmpty, StudioPageBanner } from '../components/editorial';
import { STUDIO_HEROES, STUDIO_ILLUSTRATIONS } from '../data/studioImagery';
import {
  HelpFaqPanel,
  HelpGuidesPanel,
  HelpSummaryCards,
  KeyboardShortcutsPanel,
  SupportRequestPanel,
} from '../features/help-support/components/HelpSupportPanels';
import { STUDIO_HELP_CONTENT } from '../features/help-support/data/help';
import { useSupportStore } from '../features/help-support/store/useSupportStore';
import { useHelpRepository } from '../services/repositories/helpRepository';

const STATE_OPTIONS: readonly { value: DashboardDataState; label: string }[] = [
  { value: 'ready', label: 'Ready' },
  { value: 'loading', label: 'Loading' },
  { value: 'empty', label: 'Empty' },
  { value: 'error', label: 'Error' },
];

const HELP_SKELETON_SPANS = [3, 3, 3, 3, 12, 6, 6, 12] as const;

/**
 * Help & Support: Studio guides, keyboard shortcuts reference, FAQ and a
 * persisted support request form with submitted state.
 */
export function HelpSupportPage() {
  const helpQuery = useHelpRepository();
  const help = helpQuery.data ?? STUDIO_HELP_CONTENT;
  const requests = useSupportStore((state) => state.requests);
  const submitRequest = useSupportStore((state) => state.submitRequest);
  const [dataState, setDataState] = useState<DashboardDataState>('ready');

  const resolvedState = useMemo<DashboardDataState>(() => {
    if (dataState !== 'ready') return dataState;
    if (helpQuery.isError) return 'error';
    return 'ready';
  }, [dataState, helpQuery.isError]);

  return (
    <PageShell title="Help & Support" layout="centered" hideHeader>
      <div className="flex flex-col gap-5">
        <StudioPageBanner
          image={STUDIO_HEROES.help.src}
          imageAlt={STUDIO_HEROES.help.alt}
          eyebrow="Designer support"
          title="Help & Support"
          description="Guides, shortcuts and direct support for the Studio workspace."
          breadcrumbs={[{ label: 'Support' }, { label: 'Help & Support' }]}
          height="compact"
          meta={<Badge variant="gold">Designer support</Badge>}
          actions={
            <SelectField
              label="Help state"
              hideLabel
              ariaLabel="Preview help state"
              value={dataState}
              onChange={(value) => setDataState(value as DashboardDataState)}
              options={STATE_OPTIONS}
            />
          }
        />
        <DataStateBoundary
          state={resolvedState}
          loading={
            <DashboardLoadingLayout
              spans={HELP_SKELETON_SPANS}
              label="Loading Help & Support"
            />
          }
          error={
            <div className="rounded-card border border-border bg-card p-4">
              <EditorialEmpty
                tone="error"
                illustration={STUDIO_ILLUSTRATIONS.errorThread}
                title="Help centre unavailable"
                description="We could not load the support guides. Retry to restore the help centre."
                action={
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => setDataState('ready')}
                  >
                    Retry
                  </Button>
                }
              />
            </div>
          }
          empty={
            <div className="rounded-card border border-border bg-card p-4">
              <DashboardCard span={12}>
                <EditorialEmpty
                  illustration={STUDIO_ILLUSTRATIONS.helpGuide}
                  title="No help resources available"
                  description="Guides and shortcuts will appear here once they are published."
                  action={
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => setDataState('ready')}
                    >
                      Restore help content
                    </Button>
                  }
                />
              </DashboardCard>
            </div>
          }
        >
          <div className="flex flex-col gap-4">
            <HelpSummaryCards
              guideCount={help.guides.length}
              shortcutCount={help.shortcuts.length}
              faqCount={help.faq.length}
              requestCount={requests.length}
            />
            <DashboardGrid>
              <HelpGuidesPanel guides={help.guides} />
              <KeyboardShortcutsPanel shortcuts={help.shortcuts} />
              <HelpFaqPanel entries={help.faq} />
              <SupportRequestPanel
                requests={requests}
                onSubmit={submitRequest}
              />
            </DashboardGrid>
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-card border border-border bg-card px-4 py-3">
              <p className="text-xs text-muted-foreground">
                Still need a hand? Open the command palette with Ctrl / ⌘ K to
                jump to any Studio page.
              </p>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                Back to top
              </Button>
            </div>
          </div>
        </DataStateBoundary>
      </div>
    </PageShell>
  );
}
