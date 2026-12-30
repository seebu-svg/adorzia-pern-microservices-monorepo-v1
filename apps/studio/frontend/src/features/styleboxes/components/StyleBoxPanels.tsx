import {
  Award,
  Ban,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Boxes,
  CalendarDays,
  Check,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  Compass,
  Dna,
  Feather,
  FileText,
  Gem,
  Image,
  Layers,
  ListChecks,
  MessageSquare,
  PackageCheck,
  Palette,
  ScrollText,
  Shirt,
  Target,
  Trophy,
  type LucideIcon,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  Badge,
  Button,
  DashboardCard,
  ProgressIndicator,
  cn,
  type DashboardTone,
} from '@adorzia/ui';

import {
  BarChart,
  DateRangeFilter,
  RadarChart,
} from '../../../components/charts';
import {
  EditorialCard,
  EditorialEmpty,
  IconMedallion,
  Moodboard,
  SwatchRibbon,
  type MedallionTone,
} from '../../../components/editorial';
import {
  STYLEBOX_AVERAGE_SCORE,
  STYLEBOX_PERFORMANCE_FILTERS,
  getStyleBoxEvaluation,
  getStyleBoxPerformance,
  getStyleBoxWeightBreakdown,
} from '../../../data/studioAnalytics';
import {
  STUDIO_COVERS,
  STUDIO_ILLUSTRATIONS,
  STUDIO_MOODBOARD_TILES,
  getBrandImagery,
} from '../../../data/studioImagery';
import { isStyleBoxResultPassed } from '../../rankings/model/ranking';
import {
  STYLEBOX_CATEGORIES,
  STYLEBOX_DIFFICULTY_BADGE,
  STYLEBOX_DIFFICULTY_CREDITS,
  STYLEBOX_DIFFICULTY_LEVELS,
  STYLEBOX_PASSING_SCORES,
  STYLEBOX_RESULT_BADGE,
  STYLEBOX_STATUS_BADGE,
  STYLEBOX_SUBMISSION_STATUS_BADGE,
  STYLEBOX_SUBPAGES,
  type StudioStyleBox,
  type StyleBoxCategory,
  type StyleBoxResult,
  type StyleBoxSubpage,
  type StyleBoxSubpageId,
  type StyleBoxSubmission,
} from '../../../data/styleBoxes';

const CATEGORY_ICON: Record<StyleBoxCategory | 'all', LucideIcon> = {
  all: Layers,
  'Fashion Design': Shirt,
  'Textile Design': Palette,
  'Jewelry Design': Gem,
};

const MEDALLION_TONE: Record<DashboardTone, MedallionTone> = {
  primary: 'primary',
  accent: 'accent',
  info: 'info',
  success: 'success',
  warning: 'warning',
  danger: 'danger',
  muted: 'muted',
};

const CATEGORY_COVER: Record<
  StyleBoxCategory,
  (typeof STUDIO_COVERS)['fashionDesign']
> = {
  'Fashion Design': STUDIO_COVERS.fashionDesign,
  'Textile Design': STUDIO_COVERS.textileDesign,
  'Jewelry Design': STUDIO_COVERS.jewelryDesign,
};

export const CATEGORY_SWATCHES: Record<StyleBoxCategory, readonly string[]> = {
  'Fashion Design': ['#800020', '#c6a76d', '#1c1c1c', '#f4efe6'],
  'Textile Design': ['#6d1a2b', '#d8c3a5', '#2f3a34', '#efe7d9'],
  'Jewelry Design': ['#c6a76d', '#7a1c2b', '#1c1c1c', '#f7f2e8'],
};

const SUBPAGE_ICON: Record<StyleBoxSubpageId, LucideIcon> = {
  explore: Compass,
  recommended: Award,
  commercial: ClipboardCheck,
  my: Boxes,
  saved: Bookmark,
  active: ClipboardList,
  completed: CheckCircle2,
  results: MessageSquare,
};

export interface StyleBoxSubpagesPanelProps {
  activeSubpage: StyleBoxSubpageId;
  counts: Record<StyleBoxSubpageId, number>;
  onSelectSubpage: (subpage: StyleBoxSubpageId) => void;
}

/** StyleBoxes subpages: discovery, personal, submissions and results views. */
export function StyleBoxSubpagesPanel({
  activeSubpage,
  counts,
  onSelectSubpage,
}: StyleBoxSubpagesPanelProps) {
  return (
    <DashboardCard
      span={12}
      eyebrow="Subpages"
      title="StyleBoxes subpages"
      description="Move between discovery, your own briefs, submissions and results."
      actions={<Badge variant="muted">8 views</Badge>}
    >
      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {STYLEBOX_SUBPAGES.map((subpage) => {
          const Icon = SUBPAGE_ICON[subpage.id];
          const active = subpage.id === activeSubpage;
          return (
            <li key={subpage.id}>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => onSelectSubpage(subpage.id)}
                className={cn(
                  'flex h-full w-full flex-col gap-2 rounded-button border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  active
                    ? 'border-accent/60 bg-accent/10'
                    : 'border-border bg-background/60 hover:border-accent/40',
                )}
              >
                <span className="flex items-start justify-between gap-2">
                  <span className="inline-flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={cn(
                        'inline-flex size-7 items-center justify-center rounded-button',
                        active
                          ? 'bg-accent/20 text-gold-text'
                          : 'bg-primary/10 text-primary',
                      )}
                    >
                      <Icon className="size-3.5" />
                    </span>
                    <span className="text-sm font-medium text-foreground">
                      {subpage.label}
                    </span>
                  </span>
                  <Badge variant={active ? 'gold' : 'muted'}>
                    {counts[subpage.id]}
                  </Badge>
                </span>
                <span className="text-[11px] leading-relaxed text-muted-foreground">
                  {subpage.description}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </DashboardCard>
  );
}

export interface CategoryFilterPanelProps {
  category: StyleBoxCategory | 'all';
  counts: Record<StyleBoxCategory, number>;
  onCategoryChange: (category: StyleBoxCategory | 'all') => void;
}

/** Categories: filter StyleBoxes across fashion, textile and jewelry design. */
export function CategoryFilterPanel({
  category,
  counts,
  onCategoryChange,
}: CategoryFilterPanelProps) {
  const total = Object.values(counts).reduce((sum, value) => sum + value, 0);

  return (
    <DashboardCard
      span={4}
      eyebrow="Categories"
      title="Categories"
      description="Filter StyleBoxes by creative discipline."
      actions={<Badge variant="muted">{total} briefs</Badge>}
    >
      <div className="flex flex-col gap-3">
        <Button
          type="button"
          size="sm"
          variant={category === 'all' ? 'primary' : 'secondary'}
          aria-pressed={category === 'all'}
          onClick={() => onCategoryChange('all')}
          className="self-start"
        >
          <Layers aria-hidden="true" className="size-3.5" />
          All categories · {total}
        </Button>
        <div className="grid gap-3">
          {STYLEBOX_CATEGORIES.map((option, index) => {
            const active = option === category;
            const cover = CATEGORY_COVER[option];
            return (
              <EditorialCard
                key={option}
                image={cover.src}
                imageAlt={cover.alt}
                aspectClassName="aspect-[16/9]"
                title={option}
                revealDelay={index * 40}
                className={
                  active ? 'border-accent/60 ring-1 ring-accent/40' : undefined
                }
                bodyClassName="gap-1.5 p-3.5"
                badge={
                  <Badge variant={active ? 'gold' : 'muted'}>
                    {counts[option]} briefs
                  </Badge>
                }
                overlayCaption={
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white">
                    <IconMedallion
                      icon={CATEGORY_ICON[option]}
                      tone="accent"
                      size="sm"
                      className="border-white/30 bg-black/40 text-white"
                    />
                    {option}
                  </span>
                }
                footer={
                  <Button
                    type="button"
                    size="sm"
                    variant={active ? 'primary' : 'secondary'}
                    aria-pressed={active}
                    aria-label={`Filter StyleBoxes by ${option}`}
                    onClick={() => onCategoryChange(option)}
                    className="w-full"
                  >
                    {active ? 'Showing briefs' : 'Show briefs'}
                  </Button>
                }
              />
            );
          })}
        </div>
      </div>
    </DashboardCard>
  );
}

/** Difficulty levels: Style Credit reward bands for each brief difficulty. */
export function DifficultyLevelsPanel() {
  return (
    <DashboardCard
      span={12}
      eyebrow="Difficulty levels"
      title="Difficulty levels"
      description="Style Credit rewards scale with brief complexity."
      actions={<Badge variant="muted">SC tiers</Badge>}
      footer={
        <span className="text-[11px] text-muted-foreground">
          Failed submissions earn zero Style Credits. All difficulties are
          accessible from day one.
        </span>
      }
    >
      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {STYLEBOX_DIFFICULTY_LEVELS.map((level) => (
          <li
            key={level.level}
            className="flex items-start justify-between gap-3 rounded-button border border-border border-l-2 border-l-accent/60 bg-background/60 p-3"
          >
            <div className="flex min-w-0 items-start gap-2.5">
              <IconMedallion
                icon={Target}
                tone={MEDALLION_TONE[level.tone]}
                size="sm"
              />
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground">
                  {level.level}
                </p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
                  {level.description}
                </p>
                <p className="mt-1 text-[10px] font-medium text-muted-foreground">
                  Pass ≥ {level.passingScore}%
                </p>
              </div>
            </div>
            <Badge
              variant={STYLEBOX_DIFFICULTY_BADGE[level.level]}
              className="shrink-0"
            >
              {level.credits}
            </Badge>
          </li>
        ))}
      </ul>
    </DashboardCard>
  );
}

const STYLEBOX_MOOD_SWATCHES = [
  '#800020',
  '#c6a76d',
  '#1c1c1c',
  '#f4efe6',
  '#6d1a2b',
] as const;

/** Moodboard: atelier references and palette that anchor every StyleBox brief. */
export function StyleBoxMoodboardPanel() {
  return (
    <DashboardCard
      span={12}
      title="StyleBox features"
      description="Reference imagery and palette that anchor every brief across fashion, textile and jewellery design."
      actions={<Badge variant="muted">Atelier references</Badge>}
    >
      <div className="flex flex-col gap-4">
        <Moodboard
          variant="strip"
          tiles={STUDIO_MOODBOARD_TILES.map((tile) => ({
            image: tile.image.src,
            alt: tile.image.alt,
            label: tile.label,
          }))}
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-[11px] text-muted-foreground">
            Signature palette shared across StyleBox briefs
          </span>
          <SwatchRibbon colors={STYLEBOX_MOOD_SWATCHES} />
        </div>
      </div>
    </DashboardCard>
  );
}

export interface StyleBoxBrowserPanelProps {
  subpage: StyleBoxSubpage;
  boxes: readonly StudioStyleBox[];
  activeSubmissions: readonly StyleBoxSubmission[];
  completedSubmissions: readonly StyleBoxResult[];
  selectedBoxId: string;
  onSelectBox: (boxId: string) => void;
  onToggleSave: (boxId: string) => void;
  onOpenDetails: (box: StudioStyleBox) => void;
}

/** StyleBox browser: renders the active subpage's briefs, submissions or results. */
export function StyleBoxBrowserPanel({
  subpage,
  boxes,
  activeSubmissions,
  completedSubmissions,
  selectedBoxId,
  onSelectBox,
  onToggleSave,
  onOpenDetails,
}: StyleBoxBrowserPanelProps) {
  const isSubmissionView =
    subpage.id === 'active' ||
    subpage.id === 'completed' ||
    subpage.id === 'results';

  const itemCount = isSubmissionView
    ? subpage.id === 'active'
      ? activeSubmissions.length
      : completedSubmissions.length
    : boxes.length;

  return (
    <DashboardCard
      span={8}
      eyebrow="Browse"
      title={subpage.label}
      description={subpage.description}
      actions={<Badge variant="muted">{itemCount} items</Badge>}
      footer={
        <span className="text-[11px] text-muted-foreground">
          Select a brief to load its features in the workspace below.
        </span>
      }
    >
      {subpage.id === 'active' ? (
        activeSubmissions.length === 0 ? (
          <EditorialEmpty
            compact
            illustration={STUDIO_ILLUSTRATIONS.emptyStylebox}
            title="No active submissions"
            description="Saved drafts and submitted entries will appear here."
          />
        ) : (
          <ul className="flex flex-col gap-3">
            {activeSubmissions.map((submission) => (
              <li
                key={submission.id}
                className="flex flex-col gap-3 rounded-card border border-border bg-background/60 p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {submission.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                      {submission.category} · {submission.difficulty} ·{' '}
                      {submission.credits} · Due {submission.deadline}
                    </p>
                  </div>
                  <Badge
                    variant={
                      STYLEBOX_SUBMISSION_STATUS_BADGE[submission.status]
                    }
                  >
                    {submission.status}
                  </Badge>
                </div>
                <ProgressIndicator
                  value={submission.progress}
                  label={`${submission.progress}% prepared`}
                  tone={
                    submission.status === 'Under review' ? 'warning' : 'info'
                  }
                />
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground">
                  <span>Mentor {submission.mentor}</span>
                  <span>{submission.nextStep}</span>
                </div>
              </li>
            ))}
          </ul>
        )
      ) : subpage.id === 'completed' || subpage.id === 'results' ? (
        completedSubmissions.length === 0 ? (
          <EditorialEmpty
            compact
            illustration={STUDIO_ILLUSTRATIONS.emptyStylebox}
            title="No completed submissions"
            description="Finished StyleBoxes and their results will appear here."
          />
        ) : (
          <ul className="flex flex-col gap-3">
            {completedSubmissions.map((result) => (
              <li
                key={result.id}
                className="flex flex-col gap-3 rounded-card border border-border bg-background/60 p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {result.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                      {result.category} · {result.difficulty} · Submitted{' '}
                      {result.submitted}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge variant={STYLEBOX_RESULT_BADGE[result.placement]}>
                      {result.placement}
                    </Badge>
                    <Badge
                      variant={
                        isStyleBoxResultPassed(result) ? 'success' : 'muted'
                      }
                    >
                      {isStyleBoxResultPassed(result)
                        ? `Passed · ${result.score}%`
                        : `Failed · ${result.score}%`}
                    </Badge>
                    <Badge
                      variant={
                        isStyleBoxResultPassed(result) ? 'success' : 'muted'
                      }
                    >
                      {isStyleBoxResultPassed(result)
                        ? `${result.creditsAwarded} SC`
                        : `0 SC · needs ${STYLEBOX_PASSING_SCORES[result.difficulty]}%`}
                    </Badge>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {result.feedback}
                </p>
                {isStyleBoxResultPassed(result) ? null : (
                  <p className="text-[11px] text-muted-foreground">
                    Below passing score (needs{' '}
                    {STYLEBOX_PASSING_SCORES[result.difficulty]}%). Improve and
                    resubmit to try again.
                  </p>
                )}
                <p className="text-[11px] text-muted-foreground">
                  {result.reviewer} · {result.reviewerRole} · {result.date}
                </p>
              </li>
            ))}
          </ul>
        )
      ) : boxes.length === 0 ? (
        <EditorialEmpty
          compact
          illustration={STUDIO_ILLUSTRATIONS.emptyStylebox}
          title="No StyleBoxes in this view"
          description="Try another subpage or category filter to see more briefs."
        />
      ) : (
        <ul className="grid gap-3 md:grid-cols-2">
          {boxes.map((box) => {
            const selected = box.id === selectedBoxId;
            const thumb = getBrandImagery(box.id);
            return (
              <li
                key={box.id}
                className={cn(
                  'flex min-w-0 flex-col gap-3 overflow-hidden rounded-card border transition-colors',
                  selected
                    ? 'border-accent/60 bg-accent/10'
                    : 'border-border bg-background/60',
                )}
              >
                <div className="relative isolate aspect-[16/7] overflow-hidden bg-muted">
                  <img
                    src={thumb.src}
                    alt={thumb.alt}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover img-zoom"
                  />
                  <div
                    aria-hidden="true"
                    className="scrim-bottom pointer-events-none absolute inset-0"
                  />
                  <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-2 p-3">
                    <span className="font-display text-base font-semibold leading-tight text-white">
                      {box.title}
                    </span>
                    <Badge variant={STYLEBOX_STATUS_BADGE[box.status]}>
                      {box.status}
                    </Badge>
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-4 pt-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {box.title}
                      </p>
                      <p className="mt-0.5 text-[11px] text-muted-foreground">
                        {box.category} · {box.difficulty} · Due {box.deadline}
                      </p>
                    </div>
                    <SwatchRibbon
                      colors={CATEGORY_SWATCHES[box.category]}
                      size="xs"
                    />
                  </div>
                  <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                    {box.brief}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    <Badge variant={STYLEBOX_DIFFICULTY_BADGE[box.difficulty]}>
                      {box.credits}
                    </Badge>
                    {box.isCommercial ? (
                      <Badge variant="gold">Commercial</Badge>
                    ) : null}
                    {box.isRecommended ? (
                      <Badge variant="info">Recommended</Badge>
                    ) : null}
                    {box.isMine ? (
                      <Badge variant="success">My StyleBox</Badge>
                    ) : null}
                  </div>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      aria-label={
                        box.isSaved
                          ? `Remove ${box.title} from saved`
                          : `Save ${box.title}`
                      }
                      onClick={() => onToggleSave(box.id)}
                    >
                      {box.isSaved ? (
                        <BookmarkCheck
                          aria-hidden="true"
                          className="size-3.5"
                        />
                      ) : (
                        <Bookmark aria-hidden="true" className="size-3.5" />
                      )}
                      {box.isSaved ? 'Saved' : 'Save'}
                    </Button>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        aria-pressed={selected}
                        aria-label={`View brief for ${box.title}`}
                        onClick={() => onSelectBox(box.id)}
                      >
                        <BookOpen aria-hidden="true" className="size-3.5" />
                        View brief
                      </Button>
                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        aria-label={`Open details for ${box.title}`}
                        onClick={() => onOpenDetails(box)}
                      >
                        Open details
                      </Button>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </DashboardCard>
  );
}

/** Design brief: the creative problem, category and reward for the selected brief. */
export function DesignBriefPanel({ box }: { box: StudioStyleBox }) {
  return (
    <DashboardCard
      span={8}
      title="Design brief"
      description="The creative problem, context and reward for the selected StyleBox."
      actions={
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge variant="muted">{box.category}</Badge>
          <Badge variant={STYLEBOX_DIFFICULTY_BADGE[box.difficulty]}>
            {box.difficulty}
          </Badge>
        </div>
      }
      footer={
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays aria-hidden="true" className="size-3.5" />
            Deadline {box.deadline}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Layers aria-hidden="true" className="size-3.5" />
            {box.title}
          </span>
        </div>
      }
    >
      <div className="flex flex-col gap-4">
        <div>
          <p className="text-base font-semibold text-foreground">{box.title}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {box.brief}
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-button border border-border bg-background/60 px-3.5 py-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Category
            </p>
            <p className="mt-1 text-xs font-medium text-foreground">
              {box.category}
            </p>
          </div>
          <div className="rounded-button border border-border bg-background/60 px-3.5 py-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Difficulty
            </p>
            <p className="mt-1 text-xs font-medium text-foreground">
              {box.difficulty}
            </p>
          </div>
          <div className="rounded-button border border-accent/30 bg-accent/10 px-3.5 py-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-text">
              Style Credit rewards
            </p>
            <p className="mt-1 text-xs font-medium text-foreground">
              {box.credits}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {box.tags.map((tag) => (
            <Badge key={tag} variant="muted">
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </DashboardCard>
  );
}

/** Archetype: the creative persona that guides interpretation of the brief. */
export function ArchetypePanel({ box }: { box: StudioStyleBox }) {
  return (
    <DashboardCard
      span={4}
      title="Archetype"
      description="The creative persona guiding your interpretation."
    >
      <div className="flex flex-col gap-3">
        <span
          aria-hidden="true"
          className="inline-flex size-10 items-center justify-center rounded-button bg-accent/15 text-gold-text"
        >
          <Feather className="size-4" />
        </span>
        <p className="text-base font-semibold text-foreground">
          {box.archetype}
        </p>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Adopt this point of view from the first sketch. The archetype sets the
          voice of the brief and shapes how the jury reads your choices.
        </p>
      </div>
    </DashboardCard>
  );
}

/** Mutation: the single twist that makes the brief unmistakably yours. */
export function MutationPanel({ box }: { box: StudioStyleBox }) {
  return (
    <DashboardCard
      span={4}
      title="Mutation"
      description="The single twist that separates this brief from the expected."
    >
      <div className="flex flex-col gap-3">
        <span
          aria-hidden="true"
          className="inline-flex size-10 items-center justify-center rounded-button bg-info/10 text-info-text"
        >
          <Dna className="size-4" />
        </span>
        <p className="text-sm font-medium leading-relaxed text-foreground">
          {box.mutation}
        </p>
        <p className="text-xs leading-relaxed text-muted-foreground">
          The mutation must be visible in the final deliverable, not only in the
          concept notes.
        </p>
      </div>
    </DashboardCard>
  );
}

/** Restrictions: non-negotiable boundaries for a valid submission. */
export function RestrictionsPanel({ box }: { box: StudioStyleBox }) {
  return (
    <DashboardCard
      span={4}
      title="Restrictions"
      description="Non-negotiable boundaries for a valid submission."
      actions={<Badge variant="muted">{box.restrictions.length} rules</Badge>}
    >
      <ul className="flex flex-col gap-2">
        {box.restrictions.map((restriction) => (
          <li
            key={restriction}
            className="flex items-start gap-2 rounded-button border border-border bg-background/60 px-3 py-2.5 text-xs text-foreground"
          >
            <Ban
              aria-hidden="true"
              className="mt-0.5 size-3.5 shrink-0 text-error-text"
            />
            {restriction}
          </li>
        ))}
      </ul>
    </DashboardCard>
  );
}

/** Manifestation: how the idea should appear in the final submission. */
export function ManifestationPanel({ box }: { box: StudioStyleBox }) {
  return (
    <DashboardCard
      span={6}
      title="Manifestation"
      description="How the idea should appear in the final submission."
    >
      <div className="flex items-start gap-3 rounded-button border border-accent/30 bg-accent/10 px-3.5 py-3">
        <span
          aria-hidden="true"
          className="inline-flex size-9 shrink-0 items-center justify-center rounded-button bg-accent/20 text-gold-text"
        >
          <ScrollText className="size-4" />
        </span>
        <p className="text-sm leading-relaxed text-foreground">
          {box.manifestation}
        </p>
      </div>
    </DashboardCard>
  );
}

/** Reference materials: archives, swatches and guides supplied with the brief. */
export function ReferenceMaterialsPanel({ box }: { box: StudioStyleBox }) {
  return (
    <DashboardCard
      span={6}
      title="Reference materials"
      description="Archive, swatches and guides supplied with this brief."
      actions={
        <Badge variant="muted">{box.referenceMaterials.length} assets</Badge>
      }
    >
      {box.referenceMaterials.length === 0 ? (
        <EditorialEmpty
          compact
          illustration={STUDIO_ILLUSTRATIONS.emptyLibrary}
          title="No reference materials yet"
          description="Reference assets will appear once the brief is published."
        />
      ) : (
        <ul className="flex flex-col gap-2">
          {box.referenceMaterials.map((material) => (
            <li
              key={material.label}
              className="flex items-center justify-between gap-3 rounded-button border border-border bg-background/60 px-3 py-2.5"
            >
              <span className="inline-flex min-w-0 items-center gap-2 text-xs text-foreground">
                <Image
                  aria-hidden="true"
                  className="size-3.5 shrink-0 text-muted-foreground"
                />
                <span className="truncate">{material.label}</span>
              </span>
              <Badge variant="muted" className="shrink-0">
                {material.kind}
              </Badge>
            </li>
          ))}
        </ul>
      )}
    </DashboardCard>
  );
}

/** Deliverables: everything that must be uploaded before the deadline. */
export function DeliverablesPanel({ box }: { box: StudioStyleBox }) {
  return (
    <DashboardCard
      span={6}
      title="Deliverables"
      description="Everything that must be uploaded before the deadline."
      actions={<Badge variant="muted">{box.deliverables.length} files</Badge>}
    >
      <ul className="flex flex-col gap-2">
        {box.deliverables.map((deliverable) => (
          <li
            key={deliverable}
            className="flex items-start gap-2 rounded-button border border-border bg-background/60 px-3 py-2.5 text-xs text-foreground"
          >
            <PackageCheck
              aria-hidden="true"
              className="mt-0.5 size-3.5 shrink-0 text-success-text"
            />
            {deliverable}
          </li>
        ))}
      </ul>
    </DashboardCard>
  );
}

/** Evaluation criteria: how the jury scores a submission. */
export function EvaluationCriteriaPanel({ box }: { box: StudioStyleBox }) {
  const evaluation = getStyleBoxEvaluation(box.id);
  const weights = getStyleBoxWeightBreakdown(box.id);

  return (
    <DashboardCard
      span={6}
      title="Evaluation criteria"
      description="How the jury scores your submission."
      actions={<Badge variant="muted">100% rubric</Badge>}
    >
      <div className="flex flex-col gap-4">
        <div className="rounded-button border border-border bg-background/60 p-2">
          <RadarChart
            axes={evaluation.axes}
            series={evaluation.series}
            ariaLabel={`${evaluation.title} evaluation criteria profile`}
            valueSuffix="/100"
          />
        </div>
        <BarChart
          labels={weights.map((weight) => weight.label)}
          series={[
            {
              id: 'criteria-weights',
              name: 'Rubric weight',
              values: weights.map((weight) => weight.value),
              tone: 'accent',
            },
          ]}
          ariaLabel={`Evaluation criteria weight breakdown for ${box.title}`}
          valueSuffix="%"
          maxValue={100}
          heightClassName="h-36"
        />
        <ul className="flex flex-col gap-2.5">
          {box.evaluationCriteria.map((criterion) => (
            <li key={criterion.label} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-2 font-medium text-foreground">
                  <ListChecks
                    aria-hidden="true"
                    className="size-3.5 text-muted-foreground"
                  />
                  {criterion.label}
                </span>
                <Badge variant="muted">{criterion.weight}</Badge>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-border/60">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{
                    width: criterion.weight,
                  }}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </DashboardCard>
  );
}

/** Comparative performance of completed StyleBox submissions with filters. */
export function StyleBoxPerformancePanel() {
  const [filter, setFilter] = useState<string>('all');
  const performance = getStyleBoxPerformance(filter);

  return (
    <DashboardCard
      span={12}
      eyebrow="Comparative performance"
      title="StyleBox scores"
      description="Compare final jury scores across completed submissions by category."
      actions={
        <DateRangeFilter
          options={STYLEBOX_PERFORMANCE_FILTERS}
          value={filter}
          onChange={setFilter}
          ariaLabel="Filter StyleBox performance by category"
        />
      }
      footer={
        <span className="text-[11px] text-muted-foreground">
          Average score across completed briefs: {STYLEBOX_AVERAGE_SCORE}%.
        </span>
      }
    >
      <BarChart
        labels={performance.labels}
        series={[
          {
            id: 'stylebox-score',
            name: 'Final score',
            values: performance.values,
            tone: 'primary',
          },
        ]}
        ariaLabel="StyleBox final jury scores by submission"
        valueSuffix="%"
        maxValue={100}
        emptyTitle="No submissions in this category"
        emptyDescription="Choose another category to compare completed StyleBoxes."
      />
    </DashboardCard>
  );
}

export interface SubmissionWorkspacePanelProps {
  box: StudioStyleBox;
  onSubmitted: (boxId: string) => void;
}

/** Submission workspace: draft notes, deliverable checklist and entry handoff. */
export function SubmissionWorkspacePanel({
  box,
  onSubmitted,
}: SubmissionWorkspacePanelProps) {
  const [notes, setNotes] = useState('');
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [notice, setNotice] = useState('');

  const checkedCount = useMemo(
    () => box.deliverables.filter((deliverable) => checked[deliverable]).length,
    [box.deliverables, checked],
  );
  const progress =
    box.deliverables.length > 0
      ? Math.round((checkedCount / box.deliverables.length) * 100)
      : 0;

  function toggleDeliverable(deliverable: string) {
    setChecked((current) => ({
      ...current,
      [deliverable]: !current[deliverable],
    }));
  }

  function handleSaveDraft() {
    setNotice(`Draft saved for ${box.title}`);
  }

  function handleSubmit() {
    setSubmitted(true);
    setNotice(`Submission queued for review: ${box.title}`);
    onSubmitted(box.id);
  }

  return (
    <DashboardCard
      span={8}
      title="Submission workspace"
      description="Prepare deliverables, draft notes and hand off your entry for review."
      actions={
        <Badge variant={submitted ? 'success' : 'muted'}>
          {submitted ? 'Submitted' : 'In preparation'}
        </Badge>
      }
      footer={
        <span className="text-[11px] text-muted-foreground">
          Uploads are private until the brief deadline.
        </span>
      }
    >
      <div className="flex flex-col gap-4">
        {notice ? (
          <p
            role="status"
            className="flex items-center gap-2 rounded-button border border-success/30 bg-success/10 px-3 py-2 text-xs text-success-text"
          >
            <Check aria-hidden="true" className="size-3.5" />
            {notice}
          </p>
        ) : null}

        <div className="flex flex-col gap-2">
          <label className="flex flex-col gap-1 text-xs">
            <span className="font-medium text-muted-foreground">
              Submission notes
            </span>
            <textarea
              rows={3}
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Summarize your concept, materials and the mutation you applied."
              className="min-h-20 w-full rounded-button border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </label>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-foreground">
              Deliverables checklist
            </p>
            <span className="text-[11px] text-muted-foreground">
              {checkedCount} of {box.deliverables.length} attached
            </span>
          </div>
          <ul className="grid gap-2 sm:grid-cols-2">
            {box.deliverables.map((deliverable) => {
              const active = Boolean(checked[deliverable]);
              return (
                <li key={deliverable}>
                  <label className="flex cursor-pointer items-start gap-2 rounded-button border border-border bg-background/60 px-3 py-2.5 text-xs text-foreground">
                    <input
                      type="checkbox"
                      checked={active}
                      onChange={() => toggleDeliverable(deliverable)}
                      aria-label={`Attach ${deliverable}`}
                      className="mt-0.5 size-4 shrink-0 rounded border-border accent-primary"
                    />
                    <span>{deliverable}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </div>

        <ProgressIndicator
          value={progress}
          label={`${progress}% ready`}
          tone={submitted ? 'success' : 'info'}
        />

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="primary"
            size="sm"
            onClick={handleSaveDraft}
          >
            <FileText aria-hidden="true" className="size-3.5" />
            Save draft
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            disabled={submitted}
            onClick={handleSubmit}
          >
            <ClipboardCheck aria-hidden="true" className="size-3.5" />
            {submitted ? 'Submitted' : 'Submit entry'}
          </Button>
        </div>
      </div>
    </DashboardCard>
  );
}

/** Professional feedback: jury and mentor notes from the latest review round. */
export function ProfessionalFeedbackPanel({ box }: { box: StudioStyleBox }) {
  return (
    <DashboardCard
      span={4}
      title="Professional feedback"
      description="Jury and mentor notes from the latest review round."
      actions={<Badge variant="muted">{box.feedback.length} notes</Badge>}
    >
      {box.feedback.length === 0 ? (
        <EditorialEmpty
          compact
          illustration={STUDIO_ILLUSTRATIONS.emptyMessages}
          title="No feedback yet"
          description="Mentor notes arrive after the first review round closes."
        />
      ) : (
        <ul className="flex flex-col gap-3">
          {box.feedback.map((entry) => (
            <li
              key={`${entry.reviewer}-${entry.date}`}
              className="flex flex-col gap-2 rounded-button border border-border bg-background/60 p-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">
                    {entry.reviewer}
                  </p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    {entry.role}
                  </p>
                </div>
                <Badge variant="info">{entry.rating}</Badge>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {entry.note}
              </p>
              <p className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                {entry.date}
              </p>
            </li>
          ))}
        </ul>
      )}
    </DashboardCard>
  );
}

/** Style Credit rewards: what the selected brief pays out on completion. */
export function StyleCreditRewardsPanel({ box }: { box: StudioStyleBox }) {
  return (
    <DashboardCard
      span={4}
      title="Style Credit rewards"
      description="What this brief pays out when your submission passes evaluation."
      actions={
        <Badge variant={STYLEBOX_DIFFICULTY_BADGE[box.difficulty]}>
          {box.difficulty}
        </Badge>
      }
      footer={
        <span className="text-[11px] text-muted-foreground">
          Style Credits count toward Designer Rank only. Failed submissions
          earn 0 SC and can be resubmitted.
        </span>
      }
    >
      <div className="flex flex-col gap-3">
        <div className="rounded-button border border-accent/30 bg-accent/10 px-3.5 py-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-text">
            Reward range
          </p>
          <p className="mt-1 text-xl font-semibold text-foreground">
            {box.credits}
          </p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            {STYLEBOX_DIFFICULTY_CREDITS[box.difficulty]} band
          </p>
        </div>
        <ul className="flex flex-col gap-2">
          <li className="flex items-center justify-between gap-2 rounded-button border border-border bg-background/60 px-3 py-2.5 text-xs">
            <span className="inline-flex items-center gap-2 text-muted-foreground">
              <CheckCircle2 aria-hidden="true" className="size-3.5" />
              Passing score
            </span>
            <span className="font-medium text-foreground">
              ≥ {STYLEBOX_PASSING_SCORES[box.difficulty]}%
            </span>
          </li>
          <li className="flex items-center justify-between gap-2 rounded-button border border-border bg-background/60 px-3 py-2.5 text-xs">
            <span className="inline-flex items-center gap-2 text-muted-foreground">
              <MessageSquare aria-hidden="true" className="size-3.5" />
              Professional feedback
            </span>
            <span className="font-medium text-foreground">Included</span>
          </li>
          <li className="flex items-center justify-between gap-2 rounded-button border border-border bg-background/60 px-3 py-2.5 text-xs">
            <span className="inline-flex items-center gap-2 text-muted-foreground">
              <CalendarDays aria-hidden="true" className="size-3.5" />
              Awarded
            </span>
            <span className="font-medium text-foreground">
              Once per StyleBox
            </span>
          </li>
        </ul>
      </div>
    </DashboardCard>
  );
}

/** Active submissions: entries in progress or waiting on jury review. */
export function ActiveSubmissionsPanel({
  submissions,
}: {
  submissions: readonly StyleBoxSubmission[];
}) {
  return (
    <DashboardCard
      span={4}
      eyebrow="Submissions"
      title="Active submissions"
      description="Entries in progress or waiting on jury review."
      actions={<Badge variant="muted">{submissions.length} active</Badge>}
    >
      <ul className="flex flex-col gap-2.5">
        {submissions.map((submission) => (
          <li
            key={submission.id}
            className="flex flex-col gap-2 rounded-button border border-border bg-background/60 p-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">
                  {submission.title}
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {submission.category} · {submission.credits}
                </p>
              </div>
              <Badge
                variant={STYLEBOX_SUBMISSION_STATUS_BADGE[submission.status]}
              >
                {submission.status}
              </Badge>
            </div>
            <ProgressIndicator
              value={submission.progress}
              label={`${submission.progress}% prepared`}
              tone={submission.status === 'Under review' ? 'warning' : 'info'}
            />
            <p className="text-[11px] text-muted-foreground">
              Due {submission.deadline} · Mentor {submission.mentor}
            </p>
          </li>
        ))}
      </ul>
    </DashboardCard>
  );
}

/** Completed submissions: finished briefs with placement and credits earned. */
export function CompletedSubmissionsPanel({
  submissions,
}: {
  submissions: readonly StyleBoxResult[];
}) {
  return (
    <DashboardCard
      span={4}
      eyebrow="Submissions"
      title="Completed submissions"
      description="Finished briefs with final placement and credits."
      actions={<Badge variant="muted">{submissions.length} completed</Badge>}
    >
      <ul className="flex flex-col gap-2.5">
        {submissions.map((result) => (
          <li
            key={result.id}
            className="flex flex-col gap-2 rounded-button border border-border bg-background/60 p-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">
                  {result.title}
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {result.category} · {result.difficulty}
                </p>
              </div>
              <Badge variant={STYLEBOX_RESULT_BADGE[result.placement]}>
                {result.placement}
              </Badge>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground">
              <span>
                {isStyleBoxResultPassed(result)
                  ? `Passed · ${result.score}%`
                  : `Failed · ${result.score}%`}
              </span>
              <span>Submitted {result.submitted}</span>
            </div>
            {isStyleBoxResultPassed(result) ? (
              <Badge variant="success" className="self-start">
                <Award aria-hidden="true" className="size-3" />
                {result.creditsAwarded} SC earned
              </Badge>
            ) : (
              <div className="flex flex-col gap-1">
                <Badge variant="muted" className="self-start">
                  0 SC · Below passing score (needs{' '}
                  {STYLEBOX_PASSING_SCORES[result.difficulty]}%)
                </Badge>
                <span className="text-[11px] text-muted-foreground">
                  Improve and resubmit to try again.
                </span>
              </div>
            )}
          </li>
        ))}
      </ul>
    </DashboardCard>
  );
}

/** Results and feedback: scores, placements and jury notes from completed briefs. */
export function ResultsFeedbackPanel({
  results,
}: {
  results: readonly StyleBoxResult[];
}) {
  return (
    <DashboardCard
      span={12}
      eyebrow="Outcomes"
      title="Results and feedback"
      description="Scores, placements and professional jury notes from completed StyleBoxes."
      actions={<Badge variant="muted">{results.length} results</Badge>}
    >
      <ul className="grid gap-4 md:grid-cols-3">
        {results.map((result) => (
          <li
            key={result.id}
            className="flex flex-col gap-3 rounded-card border border-border bg-background/60 p-4"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">
                  {result.title}
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {result.category} · {result.difficulty}
                </p>
              </div>
              <Badge variant={STYLEBOX_RESULT_BADGE[result.placement]}>
                {result.placement}
              </Badge>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-button border border-border bg-background/60 px-3 py-2">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Score
                </p>
                <p className="mt-0.5 text-lg font-semibold text-foreground">
                  {result.score}%
                </p>
                <p className="mt-0.5 text-[10px] text-muted-foreground">
                  {isStyleBoxResultPassed(result)
                    ? `Passed · minimum ${STYLEBOX_PASSING_SCORES[result.difficulty]}%`
                    : `Below passing score · needs ${STYLEBOX_PASSING_SCORES[result.difficulty]}%`}
                </p>
              </div>
              <div className="rounded-button border border-accent/30 bg-accent/10 px-3 py-2">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-text">
                  Credits earned
                </p>
                <p className="mt-0.5 text-lg font-semibold text-foreground">
                  {isStyleBoxResultPassed(result)
                    ? `${result.creditsAwarded} SC`
                    : '0 SC'}
                </p>
              </div>
            </div>
            {isStyleBoxResultPassed(result) ? null : (
              <p className="text-[11px] text-muted-foreground">
                Improve and resubmit to try again. Credits are awarded once per
                StyleBox.
              </p>
            )}
            <blockquote className="rounded-button border border-border bg-background/60 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
              {result.feedback}
            </blockquote>
            <div className="mt-auto flex items-start gap-2 text-[11px] text-muted-foreground">
              <Trophy aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
              <span>
                {result.reviewer} · {result.reviewerRole} · {result.date}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </DashboardCard>
  );
}
