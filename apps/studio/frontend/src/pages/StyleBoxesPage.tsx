import { Award, Bookmark, Boxes, ClipboardList, Plus } from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';
import {
  Badge,
  Button,
  DashboardGrid,
  MetricCard,
  PageShell,
} from '@adorzia/ui';

import {
  EditorialSectionHeader,
  StudioPageBanner,
  TextureSurface,
} from '../components/editorial';
import { evaluateDesignerRanking } from '../features/rankings/model/ranking';
import { STUDIO_HEROES, getBrandImagery } from '../data/studioImagery';
import { useStudioDetailDrawer } from '../hooks/useStudioDetailDrawer';
import { usePersistedState } from '../hooks/usePersistedState';
import type { StudioCardItem } from '../data/mock';
import {
  STYLEBOX_ACTIVE_SUBMISSIONS,
  STYLEBOX_CATEGORIES,
  STYLEBOX_COMPLETED_SUBMISSIONS,
  STYLEBOX_DIFFICULTY_CREDITS,
  STYLEBOX_DIFFICULTY_LEVELS,
  STYLEBOX_SUBPAGES,
  STUDIO_STYLEBOXES_LIBRARY,
  type StudioStyleBox,
  type StyleBoxCategory,
  type StyleBoxDifficulty,
  type StyleBoxSubpageId,
} from '../data/styleBoxes';
import {
  ActiveSubmissionsPanel,
  ArchetypePanel,
  CATEGORY_SWATCHES,
  CategoryFilterPanel,
  CompletedSubmissionsPanel,
  DeliverablesPanel,
  DesignBriefPanel,
  DifficultyLevelsPanel,
  EvaluationCriteriaPanel,
  ManifestationPanel,
  MutationPanel,
  ProfessionalFeedbackPanel,
  ReferenceMaterialsPanel,
  RestrictionsPanel,
  ResultsFeedbackPanel,
  StyleBoxBrowserPanel,
  StyleBoxPerformancePanel,
  StyleBoxMoodboardPanel,
  StyleBoxSubpagesPanel,
  StyleCreditRewardsPanel,
  SubmissionWorkspacePanel,
} from '../features/styleboxes/components/StyleBoxPanels';

const INPUT_CLASS =
  'h-9 w-full rounded-button border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

function toDrawerItem(box: StudioStyleBox): StudioCardItem {
  return {
    id: box.id,
    title: box.title,
    subtitle: `${box.category} · ${box.difficulty} · ${box.credits}`,
    description: box.brief,
    meta: [
      { label: 'Category', value: box.category },
      { label: 'Difficulty', value: box.difficulty },
      { label: 'Style Credit rewards', value: box.credits },
      { label: 'Deadline', value: box.deadline },
    ],
    tags: box.tags,
  };
}

/**
 * StyleBoxes: discovery, recommended and commercial briefs, personal briefs,
 * submissions, results, categories, difficulty tiers and the full StyleBox
 * feature set (brief, archetype, mutation, restrictions, manifestation,
 * references, deliverables, workspace, criteria, feedback and rewards).
 */
export function StyleBoxesPage() {
  const openStudioDetail = useStudioDetailDrawer();
  const [library, setLibrary] = usePersistedState<readonly StudioStyleBox[]>(
    'adorzia.studio.styleboxes',
    STUDIO_STYLEBOXES_LIBRARY,
  );
  const [activeSubpage, setActiveSubpage] =
    useState<StyleBoxSubpageId>('explore');
  const [category, setCategory] = useState<StyleBoxCategory | 'all'>('all');
  const [selectedBoxId, setSelectedBoxId] = useState(
    STUDIO_STYLEBOXES_LIBRARY[0]?.id ?? '',
  );
  const [createOpen, setCreateOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] =
    useState<StyleBoxCategory>('Fashion Design');
  const [newDifficulty, setNewDifficulty] =
    useState<StyleBoxDifficulty>('Easy');

  const subpageCounts = useMemo<Record<StyleBoxSubpageId, number>>(
    () => ({
      explore: library.length,
      recommended: library.filter((box) => box.isRecommended).length,
      commercial: library.filter((box) => box.isCommercial).length,
      my: library.filter((box) => box.isMine).length,
      saved: library.filter((box) => box.isSaved).length,
      active: STYLEBOX_ACTIVE_SUBMISSIONS.length,
      completed: STYLEBOX_COMPLETED_SUBMISSIONS.length,
      results: STYLEBOX_COMPLETED_SUBMISSIONS.length,
    }),
    [library],
  );

  const categoryCounts = useMemo<Record<StyleBoxCategory, number>>(
    () => ({
      'Fashion Design': library.filter(
        (box) => box.category === 'Fashion Design',
      ).length,
      'Textile Design': library.filter(
        (box) => box.category === 'Textile Design',
      ).length,
      'Jewelry Design': library.filter(
        (box) => box.category === 'Jewelry Design',
      ).length,
    }),
    [library],
  );

  const activeSubpageDefinition =
    STYLEBOX_SUBPAGES.find((subpage) => subpage.id === activeSubpage) ??
    STYLEBOX_SUBPAGES[0]!;

  const subpageBoxes = useMemo(() => {
    switch (activeSubpage) {
      case 'recommended':
        return library.filter((box) => box.isRecommended);
      case 'commercial':
        return library.filter((box) => box.isCommercial);
      case 'my':
        return library.filter((box) => box.isMine);
      case 'saved':
        return library.filter((box) => box.isSaved);
      case 'explore':
        return library;
      default:
        return [];
    }
  }, [activeSubpage, library]);

  const filteredBoxes = useMemo(
    () =>
      category === 'all'
        ? subpageBoxes
        : subpageBoxes.filter((box) => box.category === category),
    [category, subpageBoxes],
  );

  const filteredActiveSubmissions = useMemo(
    () =>
      category === 'all'
        ? STYLEBOX_ACTIVE_SUBMISSIONS
        : STYLEBOX_ACTIVE_SUBMISSIONS.filter(
            (submission) => submission.category === category,
          ),
    [category],
  );

  const filteredCompletedSubmissions = useMemo(
    () =>
      category === 'all'
        ? STYLEBOX_COMPLETED_SUBMISSIONS
        : STYLEBOX_COMPLETED_SUBMISSIONS.filter(
            (result) => result.category === category,
          ),
    [category],
  );

  const selectedBox =
    library.find((box) => box.id === selectedBoxId) ??
    library[0] ??
    STUDIO_STYLEBOXES_LIBRARY[0]!;

  const styleBoxSummary = useMemo(
    () => evaluateDesignerRanking(STYLEBOX_COMPLETED_SUBMISSIONS).summary,
    [],
  );
  const creditsEarned = styleBoxSummary.totalSc;
  const failedAttemptLabel = `${styleBoxSummary.failedAttempts} failed attempt${styleBoxSummary.failedAttempts === 1 ? '' : 's'}`;

  function handleToggleSave(boxId: string) {
    setLibrary((current) =>
      current.map((box) =>
        box.id === boxId ? { ...box, isSaved: !box.isSaved } : box,
      ),
    );
  }

  function handleOpenDetails(box: StudioStyleBox) {
    setSelectedBoxId(box.id);
    openStudioDetail(toDrawerItem(box), {
      href: '/creative/styleboxes',
      footerLabel: 'Open StyleBoxes',
      coverImage: getBrandImagery(box.id),
      swatches: CATEGORY_SWATCHES[box.category],
    });
  }

  function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = newTitle.trim();
    if (!title) return;
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    const newBox: StudioStyleBox = {
      id: `stylebox-${slug || 'draft'}-${library.length + 1}`,
      title,
      category: newCategory,
      difficulty: newDifficulty,
      credits: STYLEBOX_DIFFICULTY_CREDITS[newDifficulty],
      status: 'Draft',
      deadline: 'To schedule',
      brief:
        'New StyleBox brief. Add the design brief, archetype, mutation, restrictions and deliverables before publishing.',
      archetype: 'Unassigned archetype',
      mutation: 'Define the single twist that shapes this brief.',
      restrictions: ['Add at least one restriction'],
      manifestation: 'Describe how the final submission should manifest.',
      referenceMaterials: [],
      deliverables: ['Design board'],
      evaluationCriteria: [{ label: 'Concept clarity', weight: '100%' }],
      feedback: [],
      tags: [newCategory],
      isRecommended: false,
      isCommercial: false,
      isMine: true,
      isSaved: false,
    };
    setLibrary((current) => [newBox, ...current]);
    setSelectedBoxId(newBox.id);
    setActiveSubpage('my');
    setCategory('all');
    setNewTitle('');
    setNewCategory('Fashion Design');
    setNewDifficulty('Easy');
    setCreateOpen(false);
  }

  return (
    <PageShell title="StyleBoxes" layout="wide" hideHeader>
      <div className="flex flex-col gap-5">
        <StudioPageBanner
          image={STUDIO_HEROES.styleboxes.src}
          imageAlt={STUDIO_HEROES.styleboxes.alt}
          breadcrumbs={[{ label: 'Creative' }, { label: 'StyleBoxes' }]}
          eyebrow="Creative practice · Design briefs"
          title="StyleBoxes"
          description="Standardized design briefs with archetypes, mutations, submissions, jury feedback and Style Credit rewards."
          meta={<Badge variant="gold">{library.length} briefs</Badge>}
          actions={
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={() => setCreateOpen((open) => !open)}
              aria-expanded={createOpen}
            >
              <Plus aria-hidden="true" className="size-3.5" />
              New StyleBox
            </Button>
          }
        />

        <DashboardGrid>
          <MetricCard
            className="sm:col-span-1 lg:col-span-3"
            label="Explore StyleBoxes"
            value={library.length}
            icon={<Boxes aria-hidden="true" className="size-4" />}
            tone="primary"
            context="Across fashion, textile and jewelry"
          />
          <MetricCard
            className="sm:col-span-1 lg:col-span-3"
            label="Saved StyleBoxes"
            value={subpageCounts.saved}
            icon={<Bookmark aria-hidden="true" className="size-4" />}
            tone="accent"
            context="Bookmarked to enter later"
          />
          <MetricCard
            className="sm:col-span-1 lg:col-span-3"
            label="Active submissions"
            value={STYLEBOX_ACTIVE_SUBMISSIONS.length}
            icon={<ClipboardList aria-hidden="true" className="size-4" />}
            tone="warning"
            context="Drafts and jury reviews"
          />
          <MetricCard
            className="sm:col-span-1 lg:col-span-3"
            label="Style Credits earned"
            value={`${creditsEarned} SC`}
            icon={<Award aria-hidden="true" className="size-4" />}
            tone="success"
            context={`${styleBoxSummary.approvedStyleBoxes} approved StyleBoxes · ${failedAttemptLabel}`}
          />

          {createOpen ? (
            <TextureSurface
              texture="paper"
              className="p-5 sm:col-span-2 lg:col-span-12"
            >
              <div className="flex flex-col gap-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-text">
                    New brief
                  </p>
                  <h3 className="mt-0.5 font-display text-lg font-semibold text-foreground">
                    Create a StyleBox
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Set the title, category and difficulty tier for your new
                    brief.
                  </p>
                </div>
                <form
                  onSubmit={handleCreate}
                  className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:items-end"
                >
                  <label className="flex flex-col gap-1 text-xs">
                    <span className="font-medium text-muted-foreground">
                      Title
                    </span>
                    <input
                      type="text"
                      required
                      value={newTitle}
                      onChange={(event) => setNewTitle(event.target.value)}
                      placeholder="e.g. Summer Tailoring 28"
                      className={INPUT_CLASS}
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-xs">
                    <span className="font-medium text-muted-foreground">
                      Category
                    </span>
                    <select
                      value={newCategory}
                      onChange={(event) =>
                        setNewCategory(event.target.value as StyleBoxCategory)
                      }
                      className={INPUT_CLASS}
                    >
                      {STYLEBOX_CATEGORIES.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex flex-col gap-1 text-xs">
                    <span className="font-medium text-muted-foreground">
                      Difficulty
                    </span>
                    <select
                      value={newDifficulty}
                      onChange={(event) =>
                        setNewDifficulty(
                          event.target.value as StyleBoxDifficulty,
                        )
                      }
                      className={INPUT_CLASS}
                    >
                      {STYLEBOX_DIFFICULTY_LEVELS.map((level) => (
                        <option key={level.level} value={level.level}>
                          {level.level} · {level.credits}
                        </option>
                      ))}
                    </select>
                  </label>
                  <div className="flex items-center gap-2">
                    <Button type="submit" variant="primary" size="sm">
                      Create StyleBox
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setCreateOpen(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </div>
            </TextureSurface>
          ) : null}

          <StyleBoxSubpagesPanel
            activeSubpage={activeSubpage}
            counts={subpageCounts}
            onSelectSubpage={setActiveSubpage}
          />

          <StyleBoxBrowserPanel
            subpage={activeSubpageDefinition}
            boxes={filteredBoxes}
            activeSubmissions={filteredActiveSubmissions}
            completedSubmissions={filteredCompletedSubmissions}
            selectedBoxId={selectedBox.id}
            onSelectBox={setSelectedBoxId}
            onToggleSave={handleToggleSave}
            onOpenDetails={handleOpenDetails}
          />
          <CategoryFilterPanel
            category={category}
            counts={categoryCounts}
            onCategoryChange={setCategory}
          />

          <DifficultyLevelsPanel />
          <ActiveSubmissionsPanel submissions={STYLEBOX_ACTIVE_SUBMISSIONS} />
          <CompletedSubmissionsPanel
            submissions={STYLEBOX_COMPLETED_SUBMISSIONS}
          />
          <StyleBoxPerformancePanel />

          <div className="sm:col-span-2 lg:col-span-12">
            <EditorialSectionHeader
              title="StyleBox features"
              description="Every brief is built from the same editorial structure: brief, archetype, mutation, restrictions, manifestation, references, deliverables, workspace and feedback."
              action={<Badge variant="muted">Brief toolkit</Badge>}
            />
          </div>
          <StyleBoxMoodboardPanel />

          <DesignBriefPanel box={selectedBox} />
          <StyleCreditRewardsPanel box={selectedBox} />

          <ArchetypePanel box={selectedBox} />
          <MutationPanel box={selectedBox} />
          <RestrictionsPanel box={selectedBox} />

          <ManifestationPanel box={selectedBox} />
          <ReferenceMaterialsPanel box={selectedBox} />

          <DeliverablesPanel box={selectedBox} />
          <EvaluationCriteriaPanel box={selectedBox} />

          <SubmissionWorkspacePanel
            key={selectedBox.id}
            box={selectedBox}
            onSubmitted={setSelectedBoxId}
          />
          <ProfessionalFeedbackPanel box={selectedBox} />

          <ResultsFeedbackPanel results={STYLEBOX_COMPLETED_SUBMISSIONS} />
        </DashboardGrid>
      </div>
    </PageShell>
  );
}
