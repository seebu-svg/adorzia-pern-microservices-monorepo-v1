import {
  ArrowRight,
  Award,
  BadgeCheck,
  BookMarked,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  CheckCircle2,
  FileText,
  GraduationCap,
  Handshake,
  IdCard,
  Layers,
  Medal,
  QrCode,
  ScrollText,
  ShieldCheck,
  Stamp,
  Star,
  Trophy,
} from 'lucide-react';
import { useState } from 'react';
import {
  Badge,
  DashboardCard,
  Link,
  cn,
  type DashboardSpan,
  type DashboardTone,
} from '@adorzia/ui';

import { AreaChart, DateRangeFilter } from '../../../components/charts';
import {
  IconMedallion,
  type MedallionTone,
} from '../../../components/editorial';
import { useDesignerPassportRepository } from '../../../services/repositories/passportRepository';
import { designerPassportSummary } from '../../../services/live/studioMappers';
import {
  PROFILE_TIMELINE_DEFAULT_YEAR,
  PROFILE_TIMELINE_YEARS,
  getProfileTimelineSeries,
} from '../../../data/studioAnalytics';
import { STUDIO_ILLUSTRATIONS } from '../../../data/studioImagery';
import {
  DDP_AWARDS_ACHIEVEMENTS,
  DDP_BRAND_COLLABORATIONS,
  DDP_CREATIVE_RECOGNITION,
  DDP_CREDIT_SUMMARY,
  DDP_PASSPORT,
  DDP_PROFESSIONAL_TIMELINE,
  DDP_PUBLISHED_COLLECTIONS,
  DDP_VERIFIED_CONTRIBUTIONS,
  type AchievementKind,
  type CollaborationStatus,
  type TimelineKind,
} from '../../../data/portfolioPassport';

type BadgeVariant =
  | 'default'
  | 'muted'
  | 'gold'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info';

const BADGE_VARIANT: Record<DashboardTone, BadgeVariant> = {
  primary: 'default',
  accent: 'gold',
  info: 'info',
  success: 'success',
  warning: 'warning',
  danger: 'danger',
  muted: 'muted',
};

const LINK_ACTION_CLASS =
  'inline-flex items-center gap-1 text-xs font-medium text-link underline-offset-4 hover:underline';

const MEDALLION_TONE: Record<DashboardTone, MedallionTone> = {
  primary: 'primary',
  accent: 'accent',
  info: 'info',
  success: 'success',
  warning: 'warning',
  danger: 'danger',
  muted: 'muted',
};

const TIMELINE_ICON: Record<TimelineKind, typeof GraduationCap> = {
  Education: GraduationCap,
  Role: BriefcaseBusiness,
  Collection: Layers,
  Credit: IdCard,
  Recognition: Award,
};

const ACHIEVEMENT_ICON: Record<AchievementKind, typeof Trophy> = {
  tier: Trophy,
  curator: BookMarked,
  finalist: Medal,
  spotlight: Star,
  certification: BadgeCheck,
  credit: Stamp,
};

const COLLABORATION_BADGE: Record<CollaborationStatus, BadgeVariant> = {
  Active: 'info',
  Completed: 'muted',
  Verified: 'success',
};

/** Digital Design Passport hero: identity, verification and record summary. */
export function DigitalPassportPanel({ id }: { id?: string } = {}) {
  const passportQuery = useDesignerPassportRepository();
  const live = passportQuery.data
    ? designerPassportSummary(passportQuery.data)
    : null;
  const passport = {
    id: live?.id ?? DDP_PASSPORT.id,
    owner: DDP_PASSPORT.owner,
    studio: DDP_PASSPORT.studio,
    issued: live?.issued ?? DDP_PASSPORT.issued,
    nextReview: live?.nextReview ?? DDP_PASSPORT.nextReview,
    summary: live?.summary ?? DDP_PASSPORT.summary,
    status: live?.status ?? DDP_PASSPORT.status,
    verified: live?.verified ?? true,
  };

  return (
    <DashboardCard
      id={id}
      span={12}
      eyebrow="Creative identity"
      title="Digital Design Passport (DDP)"
      description={passport.summary}
      actions={
        <Badge variant="gold">
          <ShieldCheck aria-hidden="true" className="size-3.5" />
          {passport.status}
        </Badge>
      }
      footer={
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] text-muted-foreground">
            {passport.issued} · {passport.nextReview}
          </span>
          <Link to="/profile/credits" className={LINK_ACTION_CLASS}>
            Open contribution record
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
        </div>
      }
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-3 rounded-button border border-accent/30 bg-accent/10 p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                <QrCode aria-hidden="true" className="size-4 text-gold-text" />
                {passport.owner}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {passport.studio} · Passport ID{' '}
                <span className="font-medium text-foreground">
                  {passport.id}
                </span>
              </p>
            </div>
            <img
              src={STUDIO_ILLUSTRATIONS.achievementLaurel}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="hidden h-16 w-auto shrink-0 opacity-90 sm:block"
            />
            <Badge variant={passport.verified ? 'success' : 'warning'}>
              <CheckCircle2 aria-hidden="true" className="size-3.5" />
              {passport.verified ? 'Verified' : 'Pending'}
            </Badge>
          </div>
          <p className="text-[11px] leading-relaxed text-muted-foreground">
            Verified contributions and brand collaborations are linked to this
            passport and travel with you across Adorzia Studio.
          </p>
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          <div className="rounded-button border border-border bg-background/60 px-3.5 py-3">
            <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
              Verified contributions
            </p>
            <p className="mt-1 text-lg font-semibold text-foreground">
              {DDP_VERIFIED_CONTRIBUTIONS.length}
            </p>
            <p className="text-[11px] text-muted-foreground">
              {
                new Set(
                  DDP_VERIFIED_CONTRIBUTIONS.map(
                    (contribution) => contribution.brand,
                  ),
                ).size
              }{' '}
              partner brands
            </p>
          </div>
          <div className="rounded-button border border-border bg-background/60 px-3.5 py-3">
            <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
              Contribution records
            </p>
            <p className="mt-1 text-lg font-semibold text-foreground">
              {DDP_CREDIT_SUMMARY.total}
            </p>
            <p className="text-[11px] text-muted-foreground">
              {DDP_CREDIT_SUMMARY.verified} verified ·{' '}
              {DDP_CREDIT_SUMMARY.inReview} in review
            </p>
          </div>
          <div className="rounded-button border border-border bg-background/60 px-3.5 py-3">
            <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
              Brand collaborations
            </p>
            <p className="mt-1 text-lg font-semibold text-foreground">
              {DDP_BRAND_COLLABORATIONS.length}
            </p>
            <p className="text-[11px] text-muted-foreground">
              {
                DDP_BRAND_COLLABORATIONS.filter(
                  (collaboration) => collaboration.status === 'Active',
                ).length
              }{' '}
              active engagements
            </p>
          </div>
          <div className="rounded-button border border-border bg-background/60 px-3.5 py-3">
            <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
              Recognition
            </p>
            <p className="mt-1 text-lg font-semibold text-foreground">
              {DDP_AWARDS_ACHIEVEMENTS.length + DDP_CREATIVE_RECOGNITION.length}
            </p>
            <p className="text-[11px] text-muted-foreground">
              Awards and press mentions
            </p>
          </div>
        </div>
      </div>
    </DashboardCard>
  );
}

/** Verified creative contributions recorded against the designer passport. */
export function VerifiedContributionsPanel() {
  return (
    <DashboardCard
      span={7}
      eyebrow="Passport record"
      title="Verified creative contributions"
      description="Brand-confirmed work that has been validated and stamped in your passport."
      actions={
        <Badge variant="success">
          <BadgeCheck aria-hidden="true" className="size-3.5" />
          {DDP_VERIFIED_CONTRIBUTIONS.length} verified
        </Badge>
      }
    >
      <ul className="flex flex-col divide-y divide-border">
        {DDP_VERIFIED_CONTRIBUTIONS.map((contribution) => (
          <li
            key={contribution.id}
            className="flex flex-col gap-2 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between"
          >
            <div className="flex min-w-0 items-start gap-3">
              <IconMedallion
                icon={Stamp}
                tone="accent"
                size="sm"
                className="mt-0.5"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">
                  {contribution.title}
                </p>
                <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Building2 aria-hidden="true" className="size-3" />
                    {contribution.brand}
                  </span>
                  <span>
                    {contribution.role} · {contribution.season}{' '}
                    {contribution.year}
                  </span>
                </p>
                <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-gold-text">
                  <Stamp aria-hidden="true" className="size-3" />
                  Passport {contribution.passport}
                </p>
              </div>
            </div>
            <div className="flex shrink-0 flex-col items-start gap-1.5 sm:items-end">
              <Badge variant="success">Verified</Badge>
              <span className="text-[11px] text-muted-foreground">
                {contribution.verifiedOn}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </DashboardCard>
  );
}

/** Contribution record summary with status breakdown. */
export function ContributionLedgerPanel() {
  const recentCredits = DDP_CREDIT_SUMMARY.credits.slice(0, 4);

  return (
    <DashboardCard
      span={5}
      eyebrow="Contribution record"
      title="Contribution ledger"
      description="Every credited role across brands, from submitted to verified."
      actions={<Badge variant="muted">{DDP_CREDIT_SUMMARY.total} total</Badge>}
    >
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-button border border-border bg-background/60 px-2.5 py-2">
          <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
            Verified
          </p>
          <p className="mt-0.5 text-sm font-semibold text-success-text">
            {DDP_CREDIT_SUMMARY.verified}
          </p>
        </div>
        <div className="rounded-button border border-border bg-background/60 px-2.5 py-2">
          <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
            In review
          </p>
          <p className="mt-0.5 text-sm font-semibold text-warning-text">
            {DDP_CREDIT_SUMMARY.inReview}
          </p>
        </div>
        <div className="rounded-button border border-border bg-background/60 px-2.5 py-2">
          <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
            Disputed
          </p>
          <p className="mt-0.5 text-sm font-semibold text-error-text">
            {DDP_CREDIT_SUMMARY.disputed}
          </p>
        </div>
      </div>
      <ul className="mt-4 flex flex-col divide-y divide-border">
        {recentCredits.map((credit) => (
          <li
            key={credit.id}
            className="flex items-start justify-between gap-2 py-2.5 first:pt-0 last:pb-0"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-foreground">
                {credit.title}
              </p>
              <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                {credit.brand} · {credit.id}
              </p>
            </div>
            <Badge
              variant={
                credit.status === 'Verified'
                  ? 'success'
                  : credit.status === 'Disputed'
                    ? 'danger'
                    : 'warning'
              }
            >
              {credit.status}
            </Badge>
          </li>
        ))}
      </ul>
    </DashboardCard>
  );
}

/** Brand collaborations linked to the passport. */
export function BrandCollaborationsPanel() {
  return (
    <DashboardCard
      span={12}
      eyebrow="Partners"
      title="Brand collaborations"
      description="Studios and houses you have created with, confirmed by both sides."
      actions={
        <Badge variant="muted">{DDP_BRAND_COLLABORATIONS.length} brands</Badge>
      }
    >
      <ul className="grid gap-2.5 sm:grid-cols-2">
        {DDP_BRAND_COLLABORATIONS.map((collaboration) => (
          <li
            key={collaboration.id}
            className="rounded-button border border-border bg-background/60 p-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex min-w-0 items-start gap-2.5">
                <IconMedallion
                  icon={Handshake}
                  tone={MEDALLION_TONE[collaboration.tone]}
                  size="sm"
                  className="size-8"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">
                    {collaboration.brand}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                    {collaboration.collection} · {collaboration.season}
                  </p>
                </div>
              </div>
              <Badge variant={COLLABORATION_BADGE[collaboration.status]}>
                {collaboration.status}
              </Badge>
            </div>
            <p className="mt-2 text-[11px] font-medium text-foreground/80">
              {collaboration.role}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {collaboration.contribution}
            </p>
          </li>
        ))}
      </ul>
    </DashboardCard>
  );
}

/** Professional timeline spanning education, roles, collections and credits. */
export function ProfessionalTimelinePanel() {
  const [year, setYear] = useState<string>(PROFILE_TIMELINE_DEFAULT_YEAR);
  const timeline = getProfileTimelineSeries(year);

  return (
    <DashboardCard
      span={12}
      eyebrow="Career record"
      title="Professional timeline"
      description="A verified chronology of training, roles, collections and contributions."
      actions={
        <div className="flex flex-wrap items-center gap-2">
          <DateRangeFilter
            options={PROFILE_TIMELINE_YEARS}
            value={year}
            onChange={setYear}
            ariaLabel="Timeline year"
          />
          <Badge variant="muted">
            {DDP_PROFESSIONAL_TIMELINE.length} milestones
          </Badge>
        </div>
      }
    >
      <div className="flex flex-col gap-4">
        <div className="rounded-button border border-border bg-background/60 p-3">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Cumulative contributions · {year}
          </p>
          <AreaChart
            labels={timeline.labels}
            series={[
              {
                id: 'timeline-contributions',
                name: 'Contributions',
                values: timeline.values,
                tone: 'accent',
              },
            ]}
            ariaLabel={`Cumulative professional milestones in ${year}`}
            heightClassName="h-36"
            emptyTitle={`No milestones recorded in ${year}`}
            emptyDescription="Select another year to explore earlier contributions."
          />
        </div>
        <ol className="flex flex-col">
          {DDP_PROFESSIONAL_TIMELINE.map((entry, index) => {
            const Icon = TIMELINE_ICON[entry.kind];
            const isLast = index === DDP_PROFESSIONAL_TIMELINE.length - 1;
            return (
              <li key={entry.id} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <IconMedallion
                    icon={Icon}
                    tone={MEDALLION_TONE[entry.tone]}
                    size="sm"
                    className="size-8"
                  />
                  {!isLast ? (
                    <span
                      aria-hidden="true"
                      className="my-1 w-px flex-1 bg-border"
                    />
                  ) : null}
                </div>
                <div className={cn('min-w-0 flex-1', !isLast && 'pb-4')}>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-medium text-foreground">
                      {entry.title}
                    </p>
                    <Badge variant={BADGE_VARIANT[entry.tone]}>
                      {entry.kind}
                    </Badge>
                  </div>
                  <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-muted-foreground">
                    <span>{entry.organization}</span>
                    <span className="inline-flex items-center gap-1">
                      <CalendarDays aria-hidden="true" className="size-3" />
                      {entry.date}
                    </span>
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {entry.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </DashboardCard>
  );
}

/** Awards, certifications and tier achievements in the passport. */
export function AwardsAchievementsPanel({ id }: { id?: string } = {}) {
  return (
    <DashboardCard
      id={id}
      span={7}
      eyebrow="Honours"
      title="Awards and achievements"
      description="Milestones, certifications and tier awards earned along the way."
      actions={
        <Badge variant="gold">
          <Trophy aria-hidden="true" className="size-3.5" />
          {DDP_AWARDS_ACHIEVEMENTS.length} earned
        </Badge>
      }
    >
      <ul className="flex flex-col gap-2.5">
        {DDP_AWARDS_ACHIEVEMENTS.map((achievement) => {
          const Icon = ACHIEVEMENT_ICON[achievement.kind];
          return (
            <li
              key={achievement.id}
              className="flex items-start gap-3 rounded-button border border-border bg-background/60 p-3"
            >
              <IconMedallion
                icon={Icon}
                tone={MEDALLION_TONE[achievement.tone]}
                size="sm"
                className="size-8"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-medium text-foreground">
                    {achievement.title}
                  </p>
                  <span className="shrink-0 text-[11px] font-medium text-muted-foreground">
                    {achievement.date}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {achievement.issuer}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {achievement.detail}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </DashboardCard>
  );
}

/** Published collections with verified credits. */
export function PublishedCollectionsPanel({
  span = 4,
}: { span?: DashboardSpan } = {}) {
  return (
    <DashboardCard
      span={span}
      eyebrow="Published work"
      title="Published collections"
      description="Released collections carrying your credited contribution."
      actions={
        <Badge variant="muted">
          {DDP_PUBLISHED_COLLECTIONS.length} collections
        </Badge>
      }
    >
      <ul className="flex flex-col divide-y divide-border">
        {DDP_PUBLISHED_COLLECTIONS.map((collection) => (
          <li
            key={collection.id}
            className="flex flex-col gap-1.5 py-3 first:pt-0 last:pb-0"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">
                  {collection.title}
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {collection.brand} · {collection.season} {collection.year}
                </p>
              </div>
              <Badge
                variant={collection.status === 'Verified' ? 'success' : 'info'}
              >
                {collection.status}
              </Badge>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <FileText aria-hidden="true" className="size-3" />
                {collection.looks} looks
              </span>
              <span className="inline-flex items-center gap-1">
                <ScrollText aria-hidden="true" className="size-3" />
                {collection.creditId}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </DashboardCard>
  );
}

/** Creative recognition from press, editorial and industry panels. */
export function CreativeRecognitionPanel() {
  return (
    <DashboardCard
      span={5}
      eyebrow="Recognition"
      title="Creative recognition"
      description="Press features, editorial mentions and invitations from the industry."
      actions={
        <Badge variant="muted">
          {DDP_CREATIVE_RECOGNITION.length} mentions
        </Badge>
      }
    >
      <ul className="flex flex-col gap-2.5">
        {DDP_CREATIVE_RECOGNITION.map((recognition) => (
          <li
            key={recognition.id}
            className="rounded-button border border-border bg-background/60 p-3"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm font-medium text-foreground">
                {recognition.title}
              </p>
              <Badge variant={BADGE_VARIANT[recognition.tone]}>
                {recognition.year}
              </Badge>
            </div>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              {recognition.source}
            </p>
            <blockquote className="mt-2 border-l-2 border-accent/50 pl-2.5 text-xs italic leading-relaxed text-foreground/80">
              “{recognition.quote}”
            </blockquote>
          </li>
        ))}
      </ul>
    </DashboardCard>
  );
}
