import { Check, Circle, Lightbulb } from 'lucide-react';
import { Badge, ProgressIndicator, SectionHeader, cn } from '@adorzia/ui';

import { TextureSurface } from '../../../components/editorial';
import {
  getCoverMedia,
  getPortfolioCategory,
  getPortfolioCompleteness,
  type PortfolioDraft,
} from '../model/portfolio';
import {
  PortfolioCategoryBadge,
  PortfolioFeaturedBadge,
  PortfolioVisibilityBadge,
} from './PortfolioBadges';
import { PortfolioCover } from './PortfolioCover';

const EDITOR_SECTION_ANCHORS: readonly { step: string; label: string }[] = [
  { step: '01', label: 'Project basics' },
  { step: '02', label: 'Media & gallery' },
  { step: '03', label: 'Creative process' },
  { step: '04', label: 'Publishing & visibility' },
];

/** Live card preview shown beside the editor form. */
export function PortfolioEditorPreview({ draft }: { draft: PortfolioDraft }) {
  const cover = getCoverMedia(draft.media);
  const category = getPortfolioCategory(draft.categoryId);
  const title = draft.title.trim() || 'Untitled project';

  return (
    <TextureSurface texture="paper" className="p-5">
      <SectionHeader
        eyebrow="Live preview"
        title="Project card preview"
        description="How this project will appear in your portfolio grid."
      />
      <nav aria-label="Editor sections" className="mt-3 flex flex-wrap gap-1.5">
        {EDITOR_SECTION_ANCHORS.map((item) => (
          <a
            key={item.step}
            href={`#portfolio-section-${item.step}`}
            className="rounded-full border border-border bg-background px-2.5 py-1 text-[10px] font-semibold text-muted-foreground transition-colors hover:border-accent/60 hover:text-foreground"
          >
            {item.label}
          </a>
        ))}
      </nav>
      <div className="mt-4 overflow-hidden rounded-card border border-border bg-background/60">
        <div className="relative">
          <PortfolioCover
            title={title}
            categoryId={draft.categoryId}
            media={cover}
            aspectClassName="aspect-[16/10]"
          />
          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            <PortfolioCategoryBadge categoryId={draft.categoryId} />
            <PortfolioVisibilityBadge visibility={draft.visibility} />
            {draft.featured ? <PortfolioFeaturedBadge /> : null}
          </div>
        </div>
        <div className="p-3.5">
          <p className="font-sans text-sm font-semibold text-foreground">
            {title}
          </p>
          <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
            {draft.tagline.trim() ||
              'Add a tagline to see it appear on the card.'}
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">
            {category.label} · {draft.season.trim() || 'Season'}{' '}
            {draft.year.trim()}
          </p>
          {draft.tags.length > 0 ? (
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {draft.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border bg-background px-2 py-0.5 text-[10px] font-medium text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : null}
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-2.5 text-[11px] text-muted-foreground">
            <span>
              <span className="font-medium text-foreground">
                {draft.media.length}
              </span>{' '}
              media
            </span>
            <span>
              <span className="font-medium text-foreground">
                {draft.process.length}
              </span>{' '}
              process stages
            </span>
          </div>
        </div>
      </div>
    </TextureSurface>
  );
}

/** Publishing readiness checklist derived from the draft. */
export function PortfolioCompletenessCard({
  draft,
}: {
  draft: PortfolioDraft;
}) {
  const completeness = getPortfolioCompleteness(draft);

  const ringRadius = 26;
  const ringCircumference = 2 * Math.PI * ringRadius;

  return (
    <TextureSurface texture="paper" className="p-5">
      <SectionHeader
        eyebrow="Readiness"
        title="Completeness"
        actions={
          <Badge variant={completeness.readyToPublish ? 'success' : 'warning'}>
            {completeness.readyToPublish ? 'Ready to publish' : 'Needs details'}
          </Badge>
        }
      />
      <div className="mt-4 flex items-center gap-4">
        <div className="relative inline-flex size-16 shrink-0 items-center justify-center">
          <svg
            viewBox="0 0 64 64"
            className="size-16 -rotate-90"
            aria-hidden="true"
          >
            <circle
              cx="32"
              cy="32"
              r={ringRadius}
              fill="none"
              stroke="currentColor"
              strokeWidth="5"
              className="text-border"
            />
            <circle
              cx="32"
              cy="32"
              r={ringRadius}
              fill="none"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={ringCircumference}
              strokeDashoffset={
                ringCircumference * (1 - completeness.percent / 100)
              }
              className={
                completeness.readyToPublish
                  ? 'text-success-text'
                  : 'text-gold-text'
              }
            />
          </svg>
          <span className="absolute text-xs font-semibold text-foreground">
            {completeness.percent}%
          </span>
        </div>
        <p className="min-w-0 flex-1 text-xs leading-relaxed text-muted-foreground">
          {completeness.completed} of {completeness.total} essentials complete.
          Complete the remaining items to publish with confidence.
        </p>
      </div>
      <ProgressIndicator
        className="mt-4"
        value={completeness.percent}
        label={`${completeness.completed} of ${completeness.total} essentials`}
        tone={completeness.readyToPublish ? 'success' : 'accent'}
        size="md"
      />
      <ul className="mt-4 flex flex-col gap-2.5">
        {completeness.items.map((item) => (
          <li key={item.id} className="flex items-start gap-2.5">
            <span
              aria-hidden="true"
              className={cn(
                'mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full',
                item.complete
                  ? 'bg-success/15 text-success-text'
                  : 'bg-border/70 text-muted-foreground',
              )}
            >
              {item.complete ? (
                <Check className="size-2.5" />
              ) : (
                <Circle className="size-2" />
              )}
            </span>
            <div className="min-w-0">
              <p
                className={cn(
                  'text-xs font-medium',
                  item.complete ? 'text-foreground' : 'text-muted-foreground',
                )}
              >
                {item.label}
              </p>
              <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
                {item.hint}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </TextureSurface>
  );
}

const GUIDANCE_TIPS: readonly string[] = [
  'Lead with a strong cover: pick the image that best captures the silhouette and material.',
  'Document the process: at least one stage with a clear title and period helps brands follow your thinking.',
  'Publish with intent: drafts stay private until the story, media and process are ready to share.',
  'Feature your best work, featured projects lead Portfolio Management and your public profile preview.',
];

/** Editorial guidance panel shown beside the editor. */
export function PortfolioGuidanceCard() {
  return (
    <TextureSurface
      texture="paper"
      className="border-accent/30 bg-accent/5 p-5"
    >
      <div className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className="inline-flex size-8 items-center justify-center rounded-button bg-accent/15 text-gold-text"
        >
          <Lightbulb className="size-4" />
        </span>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Guidance
          </p>
          <h2 className="font-sans text-sm font-semibold text-foreground">
            Make the project portfolio-ready
          </h2>
        </div>
      </div>
      <ul className="mt-3 flex flex-col gap-2">
        {GUIDANCE_TIPS.map((tip) => (
          <li
            key={tip}
            className="flex items-start gap-2 text-[11px] leading-relaxed text-muted-foreground"
          >
            <span
              aria-hidden="true"
              className="mt-1.5 size-1 shrink-0 rounded-full bg-accent"
            />
            {tip}
          </li>
        ))}
      </ul>
    </TextureSurface>
  );
}
