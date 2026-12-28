import {
  Badge,
  PageShell,
  buttonVariants,
} from '@adorzia/ui';

import { StageTracker } from '../components/stages/StageTracker';
import {
  SPOTLIGHT_EVENT,
  eventDrawerRecord,
} from '../data/mock';
import { useSpotlightDetailDrawer } from '../hooks/useSpotlightDetailDrawer';

/**
 * Spotlight event profile: the season theme, windows, prize and ceremony
 * details for the active competition.
 */
export function SpotlightEventPage() {
  const openDetail = useSpotlightDetailDrawer();
  const event = SPOTLIGHT_EVENT;

  const details = [
    { label: 'Season', value: event.season },
    { label: 'Theme', value: event.theme },
    { label: 'Applications', value: `${event.opensOn} – ${event.closesOn}` },
    { label: 'Judging window', value: event.judgingWindow },
    { label: 'Ceremony', value: event.ceremonyDate },
    { label: 'Prize', value: event.prize },
  ];

  return (
    <PageShell
      title="Event profile"
      description={event.description}
      layout="wide"
      meta={<Badge variant="gold">{event.statusLabel}</Badge>}
      actions={
        <button
          type="button"
          onClick={() => openDetail(eventDrawerRecord(event))}
          className={buttonVariants({ variant: 'primary', size: 'sm' })}
        >
          Open event details panel
        </button>
      }
    >
      <div className="flex flex-col gap-5">
        <section className="rounded-card border border-border bg-card p-5 shadow-card">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            {event.season} · {event.statusLabel}
          </p>
          <h2 className="mt-1 font-sans text-2xl font-semibold tracking-tight text-foreground">
            {event.name}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Theme · {event.theme}
          </p>
          <dl className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {details.map((detail) => (
              <div
                key={detail.label}
                className="rounded-button border border-border bg-background/60 px-3 py-2"
              >
                <dt className="text-[11px] uppercase tracking-wide text-muted-foreground">
                  {detail.label}
                </dt>
                <dd className="mt-0.5 font-medium text-foreground">
                  {detail.value}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            {event.regions.map((region) => (
              <Badge key={region} variant="muted">
                {region}
              </Badge>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="font-sans text-base font-semibold tracking-tight text-foreground">
            Stage windows
          </h2>
          <StageTracker />
        </section>
      </div>
    </PageShell>
  );
}
