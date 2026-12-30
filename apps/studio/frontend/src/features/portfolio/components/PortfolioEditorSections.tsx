import {
  ArrowDown,
  ArrowUp,
  Eye,
  FileText,
  ImagePlus,
  Plus,
  Trash2,
  Upload,
  type LucideIcon,
} from 'lucide-react';
import { useState, type DragEvent, type ReactNode } from 'react';
import { Badge, Button, cn } from '@adorzia/ui';

import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_DISCIPLINES,
  PORTFOLIO_PROCESS_PHASES,
  PORTFOLIO_VISIBILITY_OPTIONS,
  type PortfolioDraft,
  type PortfolioDraftErrors,
  type PortfolioMediaItem,
  type PortfolioProcessPhase,
  type PortfolioProcessStage,
} from '../model/portfolio';
import {
  PortfolioCategoryBadge,
  PortfolioMediaKindBadge,
} from './PortfolioBadges';
import { PortfolioCover } from './PortfolioCover';

export const PORTFOLIO_INPUT_CLASS =
  'h-10 w-full rounded-input border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50';
export const PORTFOLIO_TEXTAREA_CLASS =
  'w-full rounded-input border border-border bg-background px-3 py-2.5 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50';
export const PORTFOLIO_LABEL_CLASS =
  'block text-xs font-medium text-foreground';
export const PORTFOLIO_HINT_CLASS =
  'mt-1 block text-[11px] text-muted-foreground';

export function PortfolioField({
  label,
  htmlFor,
  error,
  hint,
  optional = false,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: ReactNode;
  optional?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn('min-w-0', className)}>
      <label htmlFor={htmlFor} className={PORTFOLIO_LABEL_CLASS}>
        {label}
        {optional ? (
          <span className="ml-1 font-normal text-muted-foreground">
            (optional)
          </span>
        ) : null}
      </label>
      <div className="mt-1.5">{children}</div>
      {error ? (
        <p
          id={`${htmlFor}-error`}
          className="mt-1 text-[11px] font-medium text-error-text"
        >
          {error}
        </p>
      ) : hint ? (
        <span id={`${htmlFor}-hint`} className={PORTFOLIO_HINT_CLASS}>
          {hint}
        </span>
      ) : null}
    </div>
  );
}

function EditorSection({
  step,
  icon: Icon,
  title,
  description,
  children,
}: {
  step: string;
  icon: LucideIcon;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section
      id={`portfolio-section-${step}`}
      className="scroll-mt-6 rounded-card border border-border bg-card p-5 shadow-card sm:p-6"
    >
      <div className="mb-4 flex items-start gap-3 border-b border-border pb-4">
        <span
          aria-hidden="true"
          className="inline-flex size-9 shrink-0 items-center justify-center rounded-button bg-accent/15 text-gold-text"
        >
          <Icon className="size-4" />
        </span>
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Step {step}
          </p>
          <h2 className="mt-0.5 font-sans text-base font-semibold tracking-tight text-foreground">
            {title}
          </h2>
          <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>
      </div>
      {children}
    </section>
  );
}

export interface PortfolioBasicsSectionProps {
  draft: PortfolioDraft;
  tagsText: string;
  materialsText: string;
  errors: PortfolioDraftErrors;
  onChange: (patch: Partial<PortfolioDraft>) => void;
  onTagsTextChange: (value: string) => void;
  onMaterialsTextChange: (value: string) => void;
}

/** Step 1: project identity, category, season and story. */
export function PortfolioBasicsSection({
  draft,
  tagsText,
  materialsText,
  errors,
  onChange,
  onTagsTextChange,
  onMaterialsTextChange,
}: PortfolioBasicsSectionProps) {
  return (
    <EditorSection
      step="01"
      icon={FileText}
      title="Project basics"
      description="Name the work, place it in a discipline and tell the story behind the brief."
    >
      <div className="flex flex-col gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <PortfolioField
            label="Project title"
            htmlFor="portfolio-title"
            error={errors.title}
          >
            <input
              id="portfolio-title"
              value={draft.title}
              onChange={(event) => onChange({ title: event.target.value })}
              placeholder="e.g. Velvet Noir"
              aria-invalid={Boolean(errors.title)}
              aria-describedby={
                errors.title ? 'portfolio-title-error' : undefined
              }
              className={PORTFOLIO_INPUT_CLASS}
            />
          </PortfolioField>
          <PortfolioField
            label="Tagline"
            htmlFor="portfolio-tagline"
            error={errors.tagline}
            hint="One line that captures the project on portfolio cards."
          >
            <input
              id="portfolio-tagline"
              value={draft.tagline}
              onChange={(event) => onChange({ tagline: event.target.value })}
              placeholder="e.g. Eveningwear capsule · 12 looks"
              aria-invalid={Boolean(errors.tagline)}
              aria-describedby={
                errors.tagline
                  ? 'portfolio-tagline-error'
                  : 'portfolio-tagline-hint'
              }
              className={PORTFOLIO_INPUT_CLASS}
            />
          </PortfolioField>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <PortfolioField
            label="Discipline"
            htmlFor="portfolio-discipline"
            error={errors.discipline}
          >
            <select
              id="portfolio-discipline"
              value={draft.discipline}
              onChange={(event) =>
                onChange({
                  discipline: event.target
                    .value as PortfolioDraft['discipline'],
                })
              }
              aria-invalid={Boolean(errors.discipline)}
              aria-describedby={
                errors.discipline ? 'portfolio-discipline-error' : undefined
              }
              className={PORTFOLIO_INPUT_CLASS}
            >
              {PORTFOLIO_DISCIPLINES.map((discipline) => (
                <option key={discipline.id} value={discipline.id}>
                  {discipline.label}
                </option>
              ))}
            </select>
          </PortfolioField>
          <PortfolioField
            label="Category"
            htmlFor="portfolio-category"
            error={errors.categoryId}
          >
            <select
              id="portfolio-category"
              value={draft.categoryId}
              onChange={(event) =>
                onChange({
                  categoryId: event.target
                    .value as PortfolioDraft['categoryId'],
                })
              }
              aria-invalid={Boolean(errors.categoryId)}
              className={PORTFOLIO_INPUT_CLASS}
            >
              {PORTFOLIO_CATEGORIES.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.label}
                </option>
              ))}
            </select>
          </PortfolioField>
          <PortfolioField label="Season" htmlFor="portfolio-season">
            <input
              id="portfolio-season"
              value={draft.season}
              onChange={(event) => onChange({ season: event.target.value })}
              placeholder="e.g. AW26"
              className={PORTFOLIO_INPUT_CLASS}
            />
          </PortfolioField>
          <PortfolioField label="Year" htmlFor="portfolio-year">
            <input
              id="portfolio-year"
              value={draft.year}
              onChange={(event) => onChange({ year: event.target.value })}
              placeholder="e.g. 2026"
              className={PORTFOLIO_INPUT_CLASS}
            />
          </PortfolioField>
          <PortfolioField label="Creative role" htmlFor="portfolio-role">
            <input
              id="portfolio-role"
              value={draft.role}
              onChange={(event) => onChange({ role: event.target.value })}
              placeholder="e.g. Creative Director"
              className={PORTFOLIO_INPUT_CLASS}
            />
          </PortfolioField>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <PortfolioField
            label="Client or house"
            htmlFor="portfolio-client"
            optional
          >
            <input
              id="portfolio-client"
              value={draft.client}
              onChange={(event) => onChange({ client: event.target.value })}
              placeholder="e.g. Maison Okafor"
              className={PORTFOLIO_INPUT_CLASS}
            />
          </PortfolioField>
          <div className="hidden sm:block" aria-hidden="true" />
        </div>

        <PortfolioField
          label="Project story"
          htmlFor="portfolio-description"
          error={errors.description}
          hint={`Describe the brief, silhouette and outcome (min. 40 characters, currently ${draft.description.trim().length}).`}
        >
          <textarea
            id="portfolio-description"
            rows={4}
            value={draft.description}
            onChange={(event) => onChange({ description: event.target.value })}
            placeholder="What was the brief, what made the silhouette distinctive, and how did the final piece come together?"
            aria-invalid={Boolean(errors.description)}
            aria-describedby={
              errors.description
                ? 'portfolio-description-error'
                : 'portfolio-description-hint'
            }
            className={PORTFOLIO_TEXTAREA_CLASS}
          />
        </PortfolioField>

        <div className="grid gap-4 sm:grid-cols-2">
          <PortfolioField
            label="Discovery tags"
            htmlFor="portfolio-tags"
            hint="Separate with commas. Brand discovery uses these tags."
          >
            <input
              id="portfolio-tags"
              value={tagsText}
              onChange={(event) => onTagsTextChange(event.target.value)}
              placeholder="Eveningwear, Couture, Velvet"
              className={PORTFOLIO_INPUT_CLASS}
            />
            {draft.tags.length > 0 ? (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {draft.tags.map((tag) => (
                  <Badge key={tag} variant="muted">
                    {tag}
                  </Badge>
                ))}
              </div>
            ) : null}
          </PortfolioField>
          <PortfolioField
            label="Materials & techniques"
            htmlFor="portfolio-materials"
            hint="Separate with commas. List the fabrics, trims and finishes that define the work."
          >
            <input
              id="portfolio-materials"
              value={materialsText}
              onChange={(event) => onMaterialsTextChange(event.target.value)}
              placeholder="Silk velvet, Liquid satin, Antique brass"
              className={PORTFOLIO_INPUT_CLASS}
            />
            {draft.materials.length > 0 ? (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {draft.materials.map((material) => (
                  <span
                    key={material}
                    className="rounded-full border border-border bg-background px-2 py-0.5 text-[10px] font-medium text-muted-foreground"
                  >
                    {material}
                  </span>
                ))}
              </div>
            ) : null}
          </PortfolioField>
        </div>
      </div>
    </EditorSection>
  );
}

export interface PortfolioMediaSectionProps {
  draft: PortfolioDraft;
  errors: PortfolioDraftErrors;
  onUploadFiles: (files: readonly File[]) => void;
  onUpdateMedia: (id: string, patch: Partial<PortfolioMediaItem>) => void;
  onSetCover: (id: string) => void;
  onRemoveMedia: (id: string) => void;
}

/** Step 2: media library with cover selection, captions and drag-and-drop upload. */
export function PortfolioMediaSection({
  draft,
  errors,
  onUploadFiles,
  onUpdateMedia,
  onSetCover,
  onRemoveMedia,
}: PortfolioMediaSectionProps) {
  const [dragActive, setDragActive] = useState(false);

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setDragActive(false);
    const dropped = Array.from(event.dataTransfer.files ?? []);
    if (dropped.length > 0) onUploadFiles(dropped);
  }

  return (
    <EditorSection
      step="02"
      icon={ImagePlus}
      title="Media & gallery"
      description="Upload finished imagery, sketches, videos and process documents, then choose the cover asset."
    >
      <div className="flex flex-col gap-4">
        <label
          htmlFor="portfolio-media-upload"
          onDragOver={(event) => {
            event.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          className={cn(
            'flex cursor-pointer flex-col items-center justify-center gap-2 rounded-card border border-dashed px-4 py-8 text-center transition-colors focus-within:ring-2 focus-within:ring-ring',
            dragActive
              ? 'border-accent bg-accent/10'
              : 'border-border bg-background/60 hover:border-accent/50',
          )}
        >
          <span
            aria-hidden="true"
            className="inline-flex size-10 items-center justify-center rounded-full bg-accent/15 text-gold-text"
          >
            <Upload className="size-4" />
          </span>
          <span className="text-sm font-medium text-foreground">
            Drag and drop files here, or browse
          </span>
          <span className="text-[11px] text-muted-foreground">
            Images, sketches, video and process documents (PDF, AI, PSD, SVG).
          </span>
          <input
            id="portfolio-media-upload"
            type="file"
            multiple
            accept="image/*,video/*,.pdf,.ai,.psd,.svg"
            onChange={(event) => {
              const selected = Array.from(event.target.files ?? []);
              if (selected.length > 0) onUploadFiles(selected);
              event.target.value = '';
            }}
            className="sr-only"
          />
        </label>

        {errors.coverMedia ? (
          <p className="rounded-button border border-error/30 bg-error/5 px-3 py-2 text-[11px] font-medium text-error-text">
            {errors.coverMedia}
          </p>
        ) : null}

        {draft.media.length === 0 ? (
          <p className="rounded-card border border-dashed border-border bg-background/50 px-4 py-5 text-center text-xs text-muted-foreground">
            No media yet. Upload at least one asset and choose a cover to make
            this project publishable.
          </p>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2">
            {draft.media.map((item) => (
              <li
                key={item.id}
                className={cn(
                  'flex min-w-0 flex-col overflow-hidden rounded-card border bg-background/60',
                  item.isCover ? 'border-accent/60' : 'border-border',
                )}
              >
                <div className="relative">
                  <PortfolioCover
                    title={draft.title || item.name}
                    categoryId={draft.categoryId}
                    media={item}
                    aspectClassName="aspect-[16/10]"
                    showMonogram={false}
                    className="rounded-t-none"
                  />
                  <div className="absolute left-2 top-2 flex flex-wrap gap-1.5">
                    <PortfolioMediaKindBadge kind={item.kind} />
                    {item.isCover ? <Badge variant="gold">Cover</Badge> : null}
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-2.5 p-3">
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-foreground">
                      {item.name}
                    </p>
                    {item.sizeLabel ? (
                      <p className="text-[10px] text-muted-foreground">
                        {item.sizeLabel}
                      </p>
                    ) : null}
                  </div>
                  <label className="block">
                    <span className="sr-only">Caption for {item.name}</span>
                    <input
                      value={item.caption}
                      onChange={(event) =>
                        onUpdateMedia(item.id, {
                          caption: event.target.value,
                        })
                      }
                      placeholder="Add a caption for this asset"
                      className="h-8 w-full rounded-button border border-border bg-background px-2.5 text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    />
                  </label>
                  <div className="mt-auto flex items-center justify-between gap-2">
                    {item.isCover ? (
                      <span className="text-[11px] font-medium text-gold-text">
                        Cover asset
                      </span>
                    ) : (
                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        onClick={() => onSetCover(item.id)}
                      >
                        Set as cover
                      </Button>
                    )}
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => onRemoveMedia(item.id)}
                      className="text-muted-foreground hover:text-error-text"
                    >
                      <Trash2 aria-hidden="true" className="size-3.5" />
                      Remove
                    </Button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </EditorSection>
  );
}

export interface PortfolioProcessSectionProps {
  draft: PortfolioDraft;
  errors: PortfolioDraftErrors;
  onChange: (patch: Partial<PortfolioDraft>) => void;
  onAddStage: () => void;
  onUpdateStage: (id: string, patch: Partial<PortfolioProcessStage>) => void;
  onRemoveStage: (id: string) => void;
  onMoveStage: (from: number, to: number) => void;
}

/** Step 3: creative process statement and ordered production stages. */
export function PortfolioProcessSection({
  draft,
  errors,
  onChange,
  onAddStage,
  onUpdateStage,
  onRemoveStage,
  onMoveStage,
}: PortfolioProcessSectionProps) {
  return (
    <EditorSection
      step="03"
      icon={Plus}
      title="Creative process"
      description="Document how the work evolved from first research to final presentation. Brands use this to understand your thinking."
    >
      <div className="flex flex-col gap-4">
        <PortfolioField
          label="Process statement"
          htmlFor="portfolio-process-statement"
          error={errors.processStatement}
          hint={`Summarise your approach and key decisions (min. 20 characters, currently ${draft.processStatement.trim().length}).`}
        >
          <textarea
            id="portfolio-process-statement"
            rows={3}
            value={draft.processStatement}
            onChange={(event) =>
              onChange({ processStatement: event.target.value })
            }
            placeholder="What drove the concept and how did the process unfold?"
            aria-invalid={Boolean(errors.processStatement)}
            aria-describedby={
              errors.processStatement
                ? 'portfolio-process-statement-error'
                : 'portfolio-process-statement-hint'
            }
            className={PORTFOLIO_TEXTAREA_CLASS}
          />
        </PortfolioField>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4">
          <div>
            <h3 className="text-xs font-semibold text-foreground">
              Process stages
            </h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              Order the milestones from research through presentation.
            </p>
          </div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={onAddStage}
          >
            <Plus aria-hidden="true" className="size-3.5" />
            Add process stage
          </Button>
        </div>

        {errors.process ? (
          <p className="rounded-button border border-error/30 bg-error/5 px-3 py-2 text-[11px] font-medium text-error-text">
            {errors.process}
          </p>
        ) : null}

        {draft.process.length === 0 ? (
          <p className="rounded-card border border-dashed border-border bg-background/50 px-4 py-5 text-center text-xs text-muted-foreground">
            No process stages yet. Add your first stage to show how the project
            came together.
          </p>
        ) : (
          <ol className="flex flex-col gap-3">
            {draft.process.map((stage, index) => (
              <li
                key={stage.id}
                className="rounded-card border border-border bg-background/60 p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    <span className="inline-flex size-6 items-center justify-center rounded-full bg-accent/15 text-[10px] font-semibold text-gold-text">
                      {index + 1}
                    </span>
                    Stage {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="flex items-center gap-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      aria-label={`Move stage ${index + 1} up`}
                      disabled={index === 0}
                      onClick={() => onMoveStage(index, index - 1)}
                      className="h-7 px-2"
                    >
                      <ArrowUp aria-hidden="true" className="size-3.5" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      aria-label={`Move stage ${index + 1} down`}
                      disabled={index === draft.process.length - 1}
                      onClick={() => onMoveStage(index, index + 1)}
                      className="h-7 px-2"
                    >
                      <ArrowDown aria-hidden="true" className="size-3.5" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      aria-label={`Remove process stage ${index + 1}`}
                      onClick={() => onRemoveStage(stage.id)}
                      className="h-7 px-2 text-muted-foreground hover:text-error-text"
                    >
                      <Trash2 aria-hidden="true" className="size-3.5" />
                    </Button>
                  </div>
                </div>

                <div className="mt-3 grid gap-3 sm:grid-cols-[minmax(0,10rem)_minmax(0,1fr)]">
                  <label className="block">
                    <span className="text-[11px] font-medium text-muted-foreground">
                      Phase
                    </span>
                    <select
                      aria-label={`Phase for stage ${index + 1}`}
                      value={stage.phase}
                      onChange={(event) =>
                        onUpdateStage(stage.id, {
                          phase: event.target.value as PortfolioProcessPhase,
                        })
                      }
                      className={cn(PORTFOLIO_INPUT_CLASS, 'mt-1 h-9 text-xs')}
                    >
                      {PORTFOLIO_PROCESS_PHASES.map((phase) => (
                        <option key={phase} value={phase}>
                          {phase}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block">
                    <span className="text-[11px] font-medium text-muted-foreground">
                      Period
                    </span>
                    <input
                      aria-label={`Period for stage ${index + 1}`}
                      value={stage.period}
                      onChange={(event) =>
                        onUpdateStage(stage.id, {
                          period: event.target.value,
                        })
                      }
                      placeholder="e.g. Weeks 1–2 · Sep 2026"
                      className={cn(PORTFOLIO_INPUT_CLASS, 'mt-1 h-9 text-xs')}
                    />
                  </label>
                </div>

                <label className="mt-3 block">
                  <span className="text-[11px] font-medium text-muted-foreground">
                    Stage title
                  </span>
                  <input
                    aria-label={`Title for stage ${index + 1}`}
                    value={stage.title}
                    onChange={(event) =>
                      onUpdateStage(stage.id, { title: event.target.value })
                    }
                    placeholder="e.g. Bodice drape experiments"
                    className={cn(PORTFOLIO_INPUT_CLASS, 'mt-1 h-9 text-xs')}
                  />
                </label>

                <label className="mt-3 block">
                  <span className="text-[11px] font-medium text-muted-foreground">
                    Description
                  </span>
                  <textarea
                    aria-label={`Description for stage ${index + 1}`}
                    rows={2}
                    value={stage.description}
                    onChange={(event) =>
                      onUpdateStage(stage.id, {
                        description: event.target.value,
                      })
                    }
                    placeholder="What happened at this stage?"
                    className={cn(PORTFOLIO_TEXTAREA_CLASS, 'mt-1 text-xs')}
                  />
                </label>
              </li>
            ))}
          </ol>
        )}
      </div>
    </EditorSection>
  );
}

export interface PortfolioPublishingSectionProps {
  draft: PortfolioDraft;
  onChange: (patch: Partial<PortfolioDraft>) => void;
}

/** Step 4: visibility and featured placement controls. */
export function PortfolioPublishingSection({
  draft,
  onChange,
}: PortfolioPublishingSectionProps) {
  return (
    <EditorSection
      step="04"
      icon={Eye}
      title="Publishing & visibility"
      description="Choose who can see this project and whether it leads your featured work."
    >
      <div className="flex flex-col gap-4">
        <fieldset>
          <legend className="text-xs font-semibold text-foreground">
            Visibility
          </legend>
          <div className="mt-2 grid gap-2.5 sm:grid-cols-3">
            {PORTFOLIO_VISIBILITY_OPTIONS.map((option) => {
              const selected = draft.visibility === option.id;
              return (
                <label
                  key={option.id}
                  className={cn(
                    'flex cursor-pointer items-start gap-2.5 rounded-card border p-3 transition-colors',
                    selected
                      ? 'border-primary/50 bg-primary/5'
                      : 'border-border bg-background/60 hover:border-accent/40',
                  )}
                >
                  <input
                    type="radio"
                    name="portfolio-visibility"
                    value={option.id}
                    checked={selected}
                    onChange={() => onChange({ visibility: option.id })}
                    className="mt-0.5 size-4 shrink-0 accent-primary"
                  />
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-1.5">
                      <span
                        aria-hidden="true"
                        className={cn(
                          'size-1.5 rounded-full',
                          option.id === 'public'
                            ? 'bg-success'
                            : option.id === 'draft'
                              ? 'bg-warning'
                              : 'bg-muted-foreground',
                        )}
                      />
                      <span className="text-xs font-semibold text-foreground">
                        {option.label}
                      </span>
                    </span>
                    <span className="mt-1 block text-[11px] leading-relaxed text-muted-foreground">
                      {option.description}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <label
          className={cn(
            'flex cursor-pointer items-start gap-3 rounded-card border p-3.5 transition-colors',
            draft.featured
              ? 'border-accent/50 bg-accent/10'
              : 'border-border bg-background/60 hover:border-accent/40',
          )}
        >
          <input
            type="checkbox"
            checked={draft.featured}
            onChange={(event) => onChange({ featured: event.target.checked })}
            className="mt-0.5 size-4 shrink-0 accent-primary"
          />
          <span className="min-w-0">
            <span className="flex flex-wrap items-center gap-2 text-xs font-semibold text-foreground">
              Feature on profile
              <PortfolioCategoryBadge categoryId={draft.categoryId} />
            </span>
            <span className="mt-1 block text-[11px] leading-relaxed text-muted-foreground">
              Featured projects appear first in the Featured work strip and are
              highlighted on your public profile preview.
            </span>
          </span>
        </label>
      </div>
    </EditorSection>
  );
}
