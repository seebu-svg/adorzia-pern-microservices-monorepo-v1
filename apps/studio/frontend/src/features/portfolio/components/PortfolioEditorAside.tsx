import { Check, Circle, Lightbulb } from 'lucide-react';
import { Badge, ProgressIndicator, SectionHeader, cn } from '@adorzia/ui';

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

/** Live card preview shown beside the editor form. */
export function PortfolioEditorPreview({ draft }: { draft: PortfolioDraft }) {
  const cover = getCoverMedia(draft.media);
  const category = getPortfolioCategory(draft.categoryId);
  const title = draft.title.trim() || 'Untitled project';

  return (
    <section className="rounded-card border border-border bg-card p-5 shadow-card">
      <SectionHeader
        eyebrow="Live preview"
        title="Project card preview"
        description="How this project will appear in your portfolio grid."
      />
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
    </section>
  );
}

/** Publishing readiness checklist derived from the draft. */
export function PortfolioCompletenessCard({
  draft,
}: {
  draft: PortfolioDraft;
}) {
  const completeness = getPortfolioCompleteness(draft);

  return (
    <section className="rounded-card border border-border bg-card p-5 shadow-card">
      <SectionHeader
        eyebrow="Readiness"
        title="Completeness"
        actions={
          <Badge variant={completeness.readyToPublish ? 'success' : 'warning'}>
            {completeness.readyToPublish ? 'Ready to publish' : 'Needs details'}
          </Badge>
        }
      />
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
    </section>
  );
}

const GUIDANCE_TIPS: readonly string[] = [
  'Lead with a strong cover — pick the image that best captures the silhouette and material.',
  'Document the process — at least one stage with a clear title and period helps brands follow your thinking.',
  'Publish with intent — drafts stay private until the story, media and process are ready to share.',
  'Feature your best work — featured projects lead Portfolio Management and your public profile preview.',
];

/** Editorial guidance panel shown beside the editor. */
export function PortfolioGuidanceCard() {
  return (
    <section className="rounded-card border border-accent/30 bg-accent/5 p-5 shadow-card">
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
    </section>
  );
}
