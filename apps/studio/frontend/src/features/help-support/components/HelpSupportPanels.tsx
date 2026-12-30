import {
  BookOpen,
  CheckCircle2,
  Clock,
  Keyboard,
  LifeBuoy,
  ListChecks,
  MessageSquare,
  Send,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Badge, Button, DashboardCard, cn } from '@adorzia/ui';

import {
  EditorialEmpty,
  IconMedallion,
  TextureSurface,
} from '../../../components/editorial';
import {
  STUDIO_ILLUSTRATIONS,
  STUDIO_MOODBOARD_TILES,
} from '../../../data/studioImagery';
import {
  SUPPORT_TOPICS,
  type HelpFaqEntry,
  type HelpGuide,
  type HelpGuideCategory,
  type KeyboardShortcut,
  type NewSupportRequestDraft,
  type SupportRequest,
  type SupportTopic,
} from '../data/help';

const INPUT_CLASS =
  'h-9 w-full rounded-button border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

const TEXTAREA_CLASS =
  'min-h-24 w-full rounded-button border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

const CATEGORY_BADGE: Record<
  HelpGuideCategory,
  'info' | 'gold' | 'muted' | 'success'
> = {
  'Getting started': 'info',
  Collections: 'gold',
  Career: 'success',
  Account: 'muted',
};

/** Guide cards covering the main Studio workflows. */
export function HelpGuidesPanel({ guides }: { guides: readonly HelpGuide[] }) {
  return (
    <DashboardCard
      span={12}
      eyebrow="Guides"
      title="Studio guides"
      description="Step-by-step walkthroughs for the workflows you use most."
      actions={<Badge variant="muted">{guides.length} guides</Badge>}
    >
      <section id="guides" aria-label="Studio guides">
        <div className="mb-4 flex flex-wrap items-center gap-4 rounded-card border border-border bg-background/60 p-4">
          <img
            src={STUDIO_ILLUSTRATIONS.helpGuide}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="h-20 w-auto shrink-0 opacity-90"
          />
          <p className="min-w-[12rem] flex-1 text-xs leading-relaxed text-muted-foreground">
            New to the Studio workspace? Start with the first-week guides, then
            explore collections, career tools and account settings at your own
            pace.
          </p>
        </div>
        {guides.length === 0 ? (
          <EditorialEmpty
            compact
            illustration={STUDIO_ILLUSTRATIONS.helpGuide}
            title="No guides available"
            description="Support guides will appear here once published."
          />
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {guides.map((guide, index) => {
              const mood =
                STUDIO_MOODBOARD_TILES[index % STUDIO_MOODBOARD_TILES.length]!;
              return (
                <li
                  key={guide.id}
                  className="flex min-w-0 flex-col gap-2.5 overflow-hidden rounded-card border border-border bg-background/60"
                >
                  <div className="relative isolate aspect-[16/9] overflow-hidden bg-muted">
                    <img
                      src={mood.image.src}
                      alt={mood.image.alt}
                      loading="lazy"
                      decoding="async"
                      className="img-zoom size-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="scrim-bottom pointer-events-none absolute inset-0"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-2.5 px-4 pb-4">
                    <div className="flex items-start justify-between gap-2">
                      <IconMedallion icon={BookOpen} tone="info" size="sm" />
                      <Badge variant={CATEGORY_BADGE[guide.category]}>
                        {guide.category}
                      </Badge>
                    </div>
                    <h3 className="text-sm font-semibold text-foreground">
                      {guide.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {guide.description}
                    </p>
                    <ul className="flex flex-col gap-1.5">
                      {guide.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-1.5 text-[11px] leading-relaxed text-muted-foreground"
                        >
                          <CheckCircle2
                            aria-hidden="true"
                            className="mt-0.5 size-3.5 shrink-0 text-success-text"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-auto inline-flex items-center gap-1.5 pt-1 text-[11px] text-muted-foreground">
                      <Clock aria-hidden="true" className="size-3.5" />
                      {guide.readTime}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </DashboardCard>
  );
}

/** Keyboard shortcut reference rendered as semantic definition rows. */
export function KeyboardShortcutsPanel({
  shortcuts,
}: {
  shortcuts: readonly KeyboardShortcut[];
}) {
  return (
    <DashboardCard
      span={6}
      eyebrow="Shortcuts"
      title="Keyboard shortcuts"
      description="Work faster with Studio hotkeys."
    >
      <section id="shortcuts" aria-label="Keyboard shortcuts">
        <dl className="flex flex-col gap-2">
          {shortcuts.map((shortcut) => (
            <div
              key={shortcut.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-button border border-border bg-background/60 px-3 py-2.5"
            >
              <div className="min-w-0 flex-1">
                <dt className="text-xs font-medium text-foreground">
                  {shortcut.label}
                </dt>
                <dd className="mt-0.5 text-[11px] text-muted-foreground">
                  {shortcut.scope}
                </dd>
              </div>
              <dd className="flex shrink-0 items-center gap-1.5">
                {shortcut.keys.map((key) => (
                  <kbd
                    key={key}
                    className="inline-flex min-w-6 items-center justify-center rounded-md border border-b-2 border-border bg-card px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-foreground shadow-sm"
                  >
                    {key}
                  </kbd>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </DashboardCard>
  );
}

/** Frequently asked questions using native disclosure elements. */
export function HelpFaqPanel({
  entries,
}: {
  entries: readonly HelpFaqEntry[];
}) {
  return (
    <DashboardCard
      span={6}
      eyebrow="FAQ"
      title="Frequently asked questions"
      description="Quick answers about projects, library links, payouts and support."
    >
      <section id="faq" aria-label="Frequently asked questions">
        <div className="flex flex-col gap-2">
          {entries.map((entry) => (
            <details
              key={entry.id}
              className="group rounded-button border border-border bg-background/60 px-3 py-2.5 open:bg-background"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-2 text-xs font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                {entry.question}
                <Badge variant="muted">{entry.category}</Badge>
              </summary>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {entry.answer}
              </p>
            </details>
          ))}
        </div>
      </section>
    </DashboardCard>
  );
}

export interface SupportRequestPanelProps {
  requests: readonly SupportRequest[];
  onSubmit: (draft: NewSupportRequestDraft) => SupportRequest;
}

/** Contact form that submits a persisted support request and shows status. */
export function SupportRequestPanel({
  requests,
  onSubmit,
}: SupportRequestPanelProps) {
  const [topic, setTopic] = useState<SupportTopic>(SUPPORT_TOPICS[0]);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submittedReference, setSubmittedReference] = useState<string | null>(
    null,
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();
    if (!trimmedSubject || !trimmedMessage) return;
    const request = onSubmit({
      topic,
      subject: trimmedSubject,
      message: trimmedMessage,
    });
    setSubmittedReference(request.reference);
    setSubject('');
    setMessage('');
  }

  return (
    <DashboardCard
      span={12}
      eyebrow="Contact support"
      title="Request support"
      description="Describe what you need and the designer support team will follow up in Studio notifications."
    >
      <section
        id="contact-support"
        aria-label="Contact support"
        className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]"
      >
        <TextureSurface texture="paper" className="p-4 shadow-none">
          <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-2">
            <label className="flex flex-col gap-1 text-xs">
              <span className="font-medium text-muted-foreground">Topic</span>
              <select
                value={topic}
                onChange={(event) =>
                  setTopic(event.target.value as SupportTopic)
                }
                className={INPUT_CLASS}
              >
                {SUPPORT_TOPICS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1 text-xs">
              <span className="font-medium text-muted-foreground">Subject</span>
              <input
                type="text"
                required
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
                placeholder="Summarise your request"
                className={INPUT_CLASS}
              />
            </label>
            <label className="flex flex-col gap-1 text-xs sm:col-span-2">
              <span className="font-medium text-muted-foreground">Message</span>
              <textarea
                required
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Share any steps you have tried or links to the project or asset involved."
                className={TEXTAREA_CLASS}
              />
            </label>
            <div className="flex flex-wrap items-center gap-2 sm:col-span-2">
              <Button type="submit" variant="primary" size="sm">
                <Send aria-hidden="true" className="size-3.5" />
                Submit request
              </Button>
              {submittedReference ? (
                <p
                  role="status"
                  className="inline-flex items-center gap-2 text-xs font-medium text-success-text"
                >
                  <CheckCircle2 aria-hidden="true" className="size-4" />
                  Support request submitted · {submittedReference}
                </p>
              ) : null}
            </div>
          </form>
        </TextureSurface>

        <div className="flex flex-col gap-2">
          <h3 className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            <LifeBuoy aria-hidden="true" className="size-3.5" />
            Submitted requests
          </h3>
          {requests.length === 0 ? (
            <EditorialEmpty
              compact
              illustration={STUDIO_ILLUSTRATIONS.emptyMessages}
              title="No support requests yet"
              description="Requests you submit from this form appear here with a reference number."
            />
          ) : (
            <ul className="flex flex-col gap-2">
              {requests.map((request) => (
                <li
                  key={request.id}
                  className={cn(
                    'rounded-button border border-border bg-background/60 px-3 py-2.5',
                  )}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-foreground">
                      {request.subject}
                    </span>
                    <Badge variant="gold">{request.status}</Badge>
                  </div>
                  <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-muted-foreground">
                    <span>{request.reference}</span>
                    <span>· {request.topic}</span>
                    <span>· {request.createdAt}</span>
                  </p>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-1 flex items-start gap-2 rounded-button border border-border bg-background/60 px-3 py-2.5">
            <MessageSquare
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-accent"
            />
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              Urgent account or payout issues are triaged first. Track replies
              in{' '}
              <span className="font-medium text-foreground">Notifications</span>
              .
            </p>
          </div>
          <p className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <ListChecks aria-hidden="true" className="size-3.5" />
            Requests are saved locally to this browser workspace.
          </p>
        </div>
      </section>
    </DashboardCard>
  );
}

/** Small summary strip for the Help & Support header. */
export function HelpSummaryCards({
  guideCount,
  shortcutCount,
  faqCount,
  requestCount,
}: {
  guideCount: number;
  shortcutCount: number;
  faqCount: number;
  requestCount: number;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {[
        { label: 'Guides', value: guideCount, icon: BookOpen },
        { label: 'Shortcuts', value: shortcutCount, icon: Keyboard },
        { label: 'FAQ answers', value: faqCount, icon: MessageSquare },
        { label: 'Your requests', value: requestCount, icon: LifeBuoy },
      ].map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.label}
            className="flex items-center gap-3 rounded-card border border-border bg-card p-4"
          >
            <IconMedallion icon={Icon} tone="accent" size="md" />
            <div>
              <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
                {item.label}
              </p>
              <p className="text-lg font-semibold text-foreground">
                {item.value}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
