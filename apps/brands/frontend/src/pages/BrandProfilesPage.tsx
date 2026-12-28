import { BadgeCheck } from 'lucide-react';
import { Badge, PageShell, buttonVariants } from '@adorzia/ui';

import {
  BRAND_TALENT,
  TALENT_AVAILABILITY_LABELS,
  talentDrawerRecord,
  type TalentAvailability,
} from '../data/mock';
import { useBrandDetailDrawer } from '../hooks/useBrandDetailDrawer';

const AVAILABILITY_BADGE: Record<
  TalentAvailability,
  'success' | 'warning' | 'muted'
> = {
  available: 'success',
  busy: 'warning',
  away: 'muted',
};

/** Brands designer profiles: card grid with a contextual talent drawer. */
export function BrandProfilesPage() {
  const openDetail = useBrandDetailDrawer();

  return (
    <PageShell
      title="Designer profiles"
      description="Designer profiles with disciplines, availability and verification."
      layout="wide"
      meta={<Badge variant="muted">{BRAND_TALENT.length} designers</Badge>}
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {BRAND_TALENT.map((profile) => (
          <section
            key={profile.id}
            className="flex flex-col gap-3 rounded-card border border-border bg-card p-5 shadow-card transition-shadow hover:shadow-card-hover"
          >
            <header className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-button bg-primary font-sans text-sm font-semibold text-primary-foreground"
              >
                {profile.initials}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <h2 className="truncate font-sans text-base font-semibold tracking-tight text-foreground">
                    {profile.name}
                  </h2>
                  {profile.verified ? (
                    <BadgeCheck
                      aria-label="Verified designer"
                      className="size-4 shrink-0 text-accent"
                    />
                  ) : null}
                </div>
                <p className="truncate text-xs text-muted-foreground">
                  {profile.role} · {profile.studio}
                </p>
                <p className="truncate text-[11px] text-muted-foreground">
                  {profile.location}
                </p>
              </div>
            </header>

            <p className="text-sm leading-relaxed text-muted-foreground">
              {profile.bio}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {profile.disciplines.map((discipline) => (
                <Badge key={discipline} variant="muted">
                  {discipline}
                </Badge>
              ))}
            </div>

            <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-3">
              <div className="flex flex-col">
                <span className="text-[11px] text-muted-foreground">
                  {profile.dayRate} · ★ {profile.rating}
                </span>
                <Badge
                  variant={AVAILABILITY_BADGE[profile.availability]}
                  className="mt-1 w-fit"
                >
                  {TALENT_AVAILABILITY_LABELS[profile.availability]}
                </Badge>
              </div>
              <button
                type="button"
                onClick={() => openDetail(talentDrawerRecord(profile))}
                aria-label={`Open designer profile for ${profile.name}`}
                className={buttonVariants({ variant: 'secondary', size: 'sm' })}
              >
                View profile
              </button>
            </div>
          </section>
        ))}
      </div>
    </PageShell>
  );
}
