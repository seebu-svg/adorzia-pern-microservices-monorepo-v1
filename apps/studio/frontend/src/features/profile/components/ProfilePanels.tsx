import {
  AtSign,
  Award,
  BadgeCheck,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  Camera,
  Check,
  Clock,
  Eye,
  ExternalLink,
  Globe,
  GraduationCap,
  Handshake,
  IdCard,
  Layers,
  MapPin,
  Palette,
  Pencil,
  ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import {
  Badge,
  DashboardCard,
  EmptyState,
  Link,
  MetricCard,
  ProgressIndicator,
  Tabs,
  buttonVariants,
  cn,
  type DashboardTone,
} from '@adorzia/ui';

import { CURRENT_DESIGNER_RANKING } from '../../../data/rankings';
import { RadarChart } from '../../../components/charts';
import { IconMedallion } from '../../../components/editorial';
import { PROFILE_SKILL_RADAR } from '../../../data/studioAnalytics';
import { STUDIO_HEROES } from '../../../data/studioImagery';
import {
  DESIGNER_BIOGRAPHY,
  DESIGNER_PROFILE_MEDIA,
  PROFILE_EDUCATION,
  PROFILE_EXPERIENCE,
  PROFILE_PROFESSIONAL_STATS,
  PROFILE_SKILLS,
  PROFILE_SKILL_CATEGORIES,
  PROFILE_SOCIAL_LINKS,
  PROFILE_SPECIALIZATIONS,
  PROFILE_VERIFICATION,
  type ProfileSkillCategory,
  type ProfileSkillLevel,
} from '../../../data/designerProfile';
import { ME_AVAILABILITY_OPTIONS } from '../../../data/meWorkspace';
import { PortfolioCover } from '../../portfolio/components/PortfolioCover';
import {
  getCoverMedia,
  getPortfolioCategory,
} from '../../portfolio/model/portfolio';
import { usePortfolioStore } from '../../portfolio/store/usePortfolioStore';
import { DESIGNER_RANKS } from '../../rankings/model/ranking';
import {
  useProfileStore,
  type EditableSocialLinks,
} from '../../../stores/useProfileStore';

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

const SOFT_TONE: Record<DashboardTone, string> = {
  primary: 'bg-primary/10 text-primary',
  accent: 'bg-accent/15 text-gold-text',
  info: 'bg-info/10 text-info-text',
  success: 'bg-success/10 text-success-text',
  warning: 'bg-warning/10 text-warning-text',
  danger: 'bg-error/10 text-error-text',
  muted: 'bg-muted-foreground/10 text-muted-foreground',
};

const SKILL_LEVEL_BADGE: Record<ProfileSkillLevel, BadgeVariant> = {
  Expert: 'gold',
  Advanced: 'success',
  Intermediate: 'info',
};

const LINK_ACTION_CLASS =
  'inline-flex items-center gap-1 text-xs font-medium text-link underline-offset-4 hover:underline';

const STAT_ICONS = [BriefcaseBusiness, Layers, Handshake, BookOpen] as const;

const SOCIAL_FIELDS: readonly {
  key: keyof EditableSocialLinks;
  id: string;
  icon: typeof Globe;
}[] = [
  { key: 'website', id: 'social-website', icon: Globe },
  { key: 'instagram', id: 'social-instagram', icon: Camera },
  { key: 'linkedin', id: 'social-linkedin', icon: IdCard },
  { key: 'behance', id: 'social-behance', icon: Palette },
];

function safeExternalUrl(value: string): string {
  return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}

function formatSocialUrl(value: string): string {
  return value.replace(/^https?:\/\//i, '').replace(/\/+$/, '');
}

/**
 * Editorial identity header: cover image, professional portrait, consolidated
 * identity facts, verification indicator, specializations and availability.
 */
export function ProfileIdentityPanel() {
  const profile = useProfileStore((state) => state.profile);
  const availability = useProfileStore((state) => state.availability);
  const setAvailability = useProfileStore((state) => state.setAvailability);
  const current =
    ME_AVAILABILITY_OPTIONS.find((option) => option.id === availability) ??
    ME_AVAILABILITY_OPTIONS[0]!;

  return (
    <section className="relative overflow-hidden rounded-card border border-border bg-card shadow-card sm:col-span-2 lg:col-span-12">
      <div className="relative h-36 overflow-hidden sm:h-48">
        <img
          src={STUDIO_HEROES.profile.src}
          alt={STUDIO_HEROES.profile.alt}
          decoding="async"
          className="size-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/5"
        />
        <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-2 p-4 sm:p-5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/85">
            Profile · Professional identity
          </p>
          <span className="rounded-full border border-white/20 bg-black/35 px-2.5 py-1 text-[11px] text-white/90 backdrop-blur-sm">
            {DESIGNER_PROFILE_MEDIA.coverCaption}
          </span>
        </div>
      </div>
      <div className="relative px-5 pb-5 sm:px-6 sm:pb-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-end">
            <div className="-mt-12 shrink-0 sm:-mt-16">
              <img
                src={DESIGNER_PROFILE_MEDIA.profileImage}
                alt={DESIGNER_PROFILE_MEDIA.profileAlt}
                loading="lazy"
                decoding="async"
                className="size-24 rounded-2xl border-4 border-card object-cover shadow-card sm:size-32"
              />
            </div>
            <div className="min-w-0 pb-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {profile.name}
                </h1>
                <Badge variant="gold">
                  <BadgeCheck aria-hidden="true" className="size-3.5" />
                  {PROFILE_VERIFICATION.status}
                </Badge>
              </div>
              <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em]">
                  Professional title
                </span>
                <span className="font-medium text-foreground">
                  {profile.professionalTitle}
                </span>
                <span aria-hidden="true">·</span>
                <span>{profile.studio}</span>
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to="/profile/preview"
              className={buttonVariants({ variant: 'secondary', size: 'sm' })}
            >
              <Eye aria-hidden="true" className="size-3.5" />
              Preview public profile
            </Link>
            <Link
              to="/profile/edit"
              className={buttonVariants({ variant: 'primary', size: 'sm' })}
            >
              <Pencil aria-hidden="true" className="size-3.5" />
              Edit profile
            </Link>
          </div>
        </div>

        <div className="mt-5 grid gap-5 border-t border-border pt-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Creative specializations
            </p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {profile.specializations.map((name) => {
                const match = PROFILE_SPECIALIZATIONS.find(
                  (specialization) => specialization.name === name,
                );
                return (
                  <li key={name}>
                    <Badge
                      variant={match ? BADGE_VARIANT[match.tone] : 'muted'}
                    >
                      {name}
                      {match ? ` · ${match.years} yrs` : ''}
                    </Badge>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Availability
            </p>
            <div
              role="group"
              aria-label="Professional availability"
              className="mt-2 inline-flex flex-wrap gap-1 rounded-button border border-border bg-background/60 p-1"
            >
              {ME_AVAILABILITY_OPTIONS.map((option) => {
                const active = option.id === availability;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setAvailability(option.id)}
                    className={cn(
                      'rounded-button px-2.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      active
                        ? 'bg-primary text-primary-foreground shadow-sm'
                        : 'text-muted-foreground hover:bg-background hover:text-foreground',
                    )}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1">
              <Badge variant={BADGE_VARIANT[current.tone]}>
                {current.availabilityLabel}
              </Badge>
              <span className="text-[11px] text-muted-foreground">
                {current.detail}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Professional career statistics, kept distinct from Adorzia rank progress. */
export function ProfileStatsRow() {
  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-2 sm:col-span-2 lg:col-span-12">
        <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Professional statistics
        </h2>
        <p className="text-[11px] text-muted-foreground">
          Career milestones across your practice, separate from Adorzia ranks.
        </p>
      </div>
      {PROFILE_PROFESSIONAL_STATS.map((stat, index) => {
        const Icon = STAT_ICONS[index] ?? BriefcaseBusiness;
        return (
          <MetricCard
            key={stat.id}
            className="sm:col-span-1 lg:col-span-3"
            label={stat.label}
            value={stat.value}
            tone={stat.tone}
            context={stat.context}
            icon={<Icon aria-hidden="true" className="size-4" />}
          />
        );
      })}
    </>
  );
}

/** Designer biography and positioning quote sourced from the editable profile. */
export function BiographyPanel({ id }: { id?: string } = {}) {
  const profile = useProfileStore((state) => state.profile);
  const paragraphs = profile.biography
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <DashboardCard
      id={id}
      span={12}
      eyebrow="About"
      title="Designer biography"
      description={profile.headline}
      footer={
        <p className="text-xs italic text-muted-foreground">
          {profile.name}, {profile.professionalTitle}
        </p>
      }
    >
      <div className="flex flex-col gap-3.5">
        <blockquote className="rounded-button border border-accent/30 bg-accent/10 px-3.5 py-2.5 font-display text-sm leading-relaxed text-foreground">
          “{DESIGNER_BIOGRAPHY.quote}”
        </blockquote>
        {paragraphs.map((paragraph, index) => (
          <p
            key={paragraph}
            className={cn(
              'text-sm leading-relaxed text-muted-foreground',
              index === 0 && 'text-foreground/90',
            )}
          >
            {paragraph}
          </p>
        ))}
      </div>
    </DashboardCard>
  );
}

/** Featured public work pulled from the portfolio workspace. */
export function FeaturedWorkPanel() {
  const projects = usePortfolioStore((state) => state.projects);
  const publicProjects = projects.filter(
    (project) => project.visibility === 'public',
  );
  const featured = publicProjects.filter((project) => project.featured);
  const highlights = (featured.length > 0 ? featured : publicProjects).slice(
    0,
    3,
  );

  return (
    <DashboardCard
      span={12}
      eyebrow="Portfolio highlights"
      title="Featured creative work"
      description="Selected public pieces that represent your current practice."
      actions={
        <Link to="/portfolio/designs" className={LINK_ACTION_CLASS}>
          View portfolio
        </Link>
      }
    >
      {highlights.length === 0 ? (
        <EmptyState
          compact
          title="No public work featured yet"
          description="Publish a portfolio project and mark it as featured to showcase it here."
          icon={<Layers className="size-4" />}
        />
      ) : (
        <div className="grid gap-3 sm:grid-cols-3">
          {highlights.map((project) => {
            const category = getPortfolioCategory(project.categoryId);
            return (
              <Link
                key={project.id}
                to={`/portfolio/designs/${project.id}`}
                className="group flex min-w-0 flex-col overflow-hidden rounded-button border border-border bg-background/60 transition-colors hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <PortfolioCover
                  title={project.title}
                  categoryId={project.categoryId}
                  media={getCoverMedia(project.media)}
                  aspectClassName="aspect-[4/5]"
                />
                <span className="flex min-w-0 flex-col gap-1 p-3">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    {category.label} · {project.season}
                  </span>
                  <span className="truncate text-sm font-medium text-foreground">
                    {project.title}
                  </span>
                  <span className="line-clamp-2 text-[11px] leading-relaxed text-muted-foreground">
                    {project.tagline}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </DashboardCard>
  );
}

/** Adorzia rank earned strictly from passing evaluated StyleBoxes. */
export function DesignerRankPanel() {
  const ranking = CURRENT_DESIGNER_RANKING;
  const rankIndex = DESIGNER_RANKS.findIndex(
    (rank) => rank.id === ranking.achieved.id,
  );
  const qualification = ranking.qualificationProgress;

  return (
    <DashboardCard
      span={12}
      eyebrow="Adorzia rank"
      title={ranking.achieved.title}
      description={`Level ${rankIndex + 1} of ${DESIGNER_RANKS.length} · ${ranking.summary.totalSc.toLocaleString('en-US')} Style Credits`}
      actions={<Badge variant="muted">Evaluated StyleBoxes only</Badge>}
      footer={
        <Link to="/rankings" className={LINK_ACTION_CLASS}>
          View rankings
        </Link>
      }
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-start gap-3 rounded-button border border-accent/30 bg-accent/10 p-3">
          <IconMedallion icon={Award} tone="accent" size="sm" />
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Adorzia rank
            </p>
            <p className="mt-0.5 text-sm font-semibold text-foreground">
              {ranking.achieved.title}
            </p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
              {ranking.achieved.prestige}
            </p>
          </div>
        </div>
        {ranking.next ? (
          <div>
            <ProgressIndicator
              value={ranking.progressPercent}
              label={`Progress to ${ranking.next.title}`}
              valueLabel={`${ranking.scToNext.toLocaleString('en-US')} SC to go`}
              tone="accent"
              size="md"
            />
            {qualification ? (
              <p className="mt-1.5 text-[11px] text-muted-foreground">
                {qualification.met ? 'Qualification met: ' : 'Qualification: '}
                {qualification.label}
              </p>
            ) : null}
          </div>
        ) : (
          <Badge variant="gold">Top rank reached</Badge>
        )}
        <p className="text-[11px] leading-relaxed text-muted-foreground">
          Style Credits come only from passing evaluated StyleBoxes and are
          separate from your professional title, verification and availability.
        </p>
      </div>
    </DashboardCard>
  );
}

/** Consolidated professional facts and social links from the profile store. */
export function ProfessionalDetailsPanel() {
  const profile = useProfileStore((state) => state.profile);
  const yearsStat = PROFILE_PROFESSIONAL_STATS.find(
    (stat) => stat.id === 'stat-years',
  );
  const detailRows = [
    {
      id: 'location',
      label: 'Location',
      value: profile.location,
      icon: MapPin,
    },
    {
      id: 'handle',
      label: 'Profile handle',
      value: `@${profile.handle}`,
      icon: AtSign,
    },
    {
      id: 'experience',
      label: 'Experience',
      value: `${yearsStat?.value ?? '8'} years · ${yearsStat?.context ?? 'Luxury womenswear practice'}`,
      icon: BriefcaseBusiness,
    },
  ] as const;

  const socialEntries = SOCIAL_FIELDS.flatMap((field) => {
    const url = profile.socialLinks[field.key].trim();
    if (!url) return [];
    const meta = PROFILE_SOCIAL_LINKS.find((link) => link.id === field.id);
    return [
      {
        key: field.key,
        url,
        platform: meta?.platform ?? field.id,
        tone: meta?.tone ?? 'muted',
        Icon: field.icon,
      },
    ];
  });

  return (
    <DashboardCard
      span={12}
      eyebrow="Profile facts"
      title="Professional details"
      description="Contact facts and links shown on your public profile."
    >
      <div className="flex flex-col gap-4">
        <dl className="flex flex-col divide-y divide-border">
          {detailRows.map((row) => {
            const Icon = row.icon;
            return (
              <div
                key={row.id}
                className="flex items-center justify-between gap-3 py-2 first:pt-0 last:pb-0"
              >
                <dt className="inline-flex shrink-0 items-center gap-2 text-xs text-muted-foreground">
                  <Icon aria-hidden="true" className="size-3.5" />
                  {row.label}
                </dt>
                <dd className="min-w-0 truncate text-right text-xs font-medium text-foreground">
                  {row.value}
                </dd>
              </div>
            );
          })}
        </dl>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Social links
          </p>
          {socialEntries.length === 0 ? (
            <p className="mt-2 text-[11px] text-muted-foreground">
              Add social links from Edit profile to help brands find your work.
            </p>
          ) : (
            <ul className="mt-2 flex flex-col gap-2">
              {socialEntries.map(({ key, url, platform, tone, Icon }) => (
                <li key={key}>
                  <a
                    href={safeExternalUrl(url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-button border border-border bg-background/60 px-3 py-2 transition-colors hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span
                        aria-hidden="true"
                        className={cn(
                          'inline-flex size-7 shrink-0 items-center justify-center rounded-button',
                          SOFT_TONE[tone],
                        )}
                      >
                        <Icon className="size-3.5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-xs font-medium text-foreground">
                          {platform}
                        </span>
                        <span className="block truncate text-[11px] text-muted-foreground">
                          {formatSocialUrl(url)}
                        </span>
                      </span>
                    </span>
                    <ExternalLink
                      aria-hidden="true"
                      className="size-3.5 shrink-0 text-muted-foreground"
                    />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </DashboardCard>
  );
}

/** Verification status with the checks that back the verified badge. */
export function VerificationStatusPanel() {
  return (
    <DashboardCard
      span={12}
      eyebrow="Trust"
      title="Verification status"
      actions={
        <Badge variant="gold">
          <ShieldCheck aria-hidden="true" className="size-3.5" />
          Verified
        </Badge>
      }
      footer={
        <Link to="/settings" className={LINK_ACTION_CLASS}>
          Verification settings
        </Link>
      }
    >
      <div className="flex flex-col gap-3">
        <div className="rounded-button border border-accent/30 bg-accent/10 p-3.5">
          <p className="text-sm font-semibold text-foreground">
            {PROFILE_VERIFICATION.status}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            {PROFILE_VERIFICATION.summary}
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">
            {PROFILE_VERIFICATION.verifiedAt} ·{' '}
            {PROFILE_VERIFICATION.nextReview}
          </p>
        </div>
        <ul className="flex flex-col gap-2">
          {PROFILE_VERIFICATION.checks.map((check) => (
            <li
              key={check.id}
              className="flex items-start gap-2.5 rounded-button border border-border bg-background/60 px-3 py-2"
            >
              <span
                aria-hidden="true"
                className={cn(
                  'mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full',
                  check.verified
                    ? 'bg-success/15 text-success-text'
                    : 'bg-warning/15 text-warning-text',
                )}
              >
                {check.verified ? (
                  <Check className="size-2.5" />
                ) : (
                  <Clock className="size-2.5" />
                )}
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-medium text-foreground">
                  {check.label}
                </span>
                <span className="block text-[11px] text-muted-foreground">
                  {check.detail}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </DashboardCard>
  );
}

/** Skills and expertise with category filters and proficiency badges. */
export function SkillsExpertisePanel({ id }: { id?: string } = {}) {
  const [category, setCategory] = useState<'all' | ProfileSkillCategory>('all');

  const visibleSkills = PROFILE_SKILLS.filter(
    (skill) => category === 'all' || skill.category === category,
  );

  const tabs = PROFILE_SKILL_CATEGORIES.map((tab) => ({
    ...tab,
    badge:
      tab.id === 'all'
        ? PROFILE_SKILLS.length
        : PROFILE_SKILLS.filter((skill) => skill.category === tab.id).length,
  }));

  return (
    <DashboardCard
      id={id}
      span={12}
      eyebrow="Skills & expertise"
      title="Skills and expertise"
      description="Capabilities brands and collaborators can rely on."
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="rounded-button border border-border bg-background/60 p-2">
          <RadarChart
            axes={PROFILE_SKILL_RADAR.axes}
            series={PROFILE_SKILL_RADAR.series}
            ariaLabel="Skill proficiency radar by category"
            valueSuffix="/100"
          />
        </div>
        <div className="flex min-w-0 flex-col gap-3">
          <Tabs
            ariaLabel="Filter skills by category"
            value={category}
            onChange={(value) =>
              setCategory(value as 'all' | ProfileSkillCategory)
            }
            items={tabs}
          />
          {visibleSkills.length === 0 ? (
            <EmptyState
              compact
              title="No skills in this category"
              description="Switch categories to see your full skill set."
              icon={<Award className="size-4" />}
            />
          ) : (
            <ul className="grid gap-2 sm:grid-cols-2">
              {visibleSkills.map((skill) => (
                <li
                  key={skill.id}
                  className="flex items-start justify-between gap-3 rounded-button border border-border bg-background/60 px-3 py-2.5"
                >
                  <span className="min-w-0">
                    <span className="block text-sm font-medium text-foreground">
                      {skill.name}
                    </span>
                    <span className="mt-0.5 block text-[11px] text-muted-foreground">
                      {skill.detail}
                    </span>
                  </span>
                  <Badge variant={SKILL_LEVEL_BADGE[skill.level]}>
                    {skill.level}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </DashboardCard>
  );
}

/** Professional experience timeline with roles, studios and highlights. */
export function ProfessionalExperiencePanel({ id }: { id?: string } = {}) {
  return (
    <DashboardCard
      id={id}
      span={8}
      eyebrow="Professional experience"
      title="Experience"
      description="Roles and studios shaping your career."
    >
      <ol className="flex flex-col gap-3">
        {PROFILE_EXPERIENCE.map((experience) => (
          <li
            key={experience.id}
            className="rounded-button border border-border bg-background/60 p-3.5"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-foreground">
                  {experience.role}
                </p>
                <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Building2 aria-hidden="true" className="size-3" />
                    {experience.company}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin aria-hidden="true" className="size-3" />
                    {experience.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock aria-hidden="true" className="size-3" />
                    {experience.period}
                  </span>
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {experience.current ? (
                  <Badge variant="success">Current</Badge>
                ) : null}
                <Badge variant="muted">{experience.type}</Badge>
              </div>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              {experience.summary}
            </p>
            <ul className="mt-2 flex flex-col gap-1">
              {experience.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2 text-[11px] leading-relaxed text-muted-foreground"
                >
                  <BriefcaseBusiness
                    aria-hidden="true"
                    className="mt-0.5 size-3 shrink-0 text-gold-text"
                  />
                  {highlight}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </DashboardCard>
  );
}

/** Education and specialist training records. */
export function EducationPanel() {
  return (
    <DashboardCard
      span={4}
      eyebrow="Education"
      title="Education & training"
      description="Formal training and specialist certifications."
    >
      <ul className="flex flex-col gap-3">
        {PROFILE_EDUCATION.map((education) => (
          <li
            key={education.id}
            className="rounded-button border border-border bg-background/60 p-3"
          >
            <div className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="inline-flex size-8 shrink-0 items-center justify-center rounded-button bg-primary/10 text-primary"
              >
                <GraduationCap className="size-4" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-foreground">
                  {education.degree}
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {education.institution} · {education.location}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-foreground/80">
                  {education.period}
                </p>
              </div>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              {education.detail}
            </p>
            <div className="mt-2">
              <Badge variant="gold">{education.honors}</Badge>
            </div>
          </li>
        ))}
      </ul>
    </DashboardCard>
  );
}
