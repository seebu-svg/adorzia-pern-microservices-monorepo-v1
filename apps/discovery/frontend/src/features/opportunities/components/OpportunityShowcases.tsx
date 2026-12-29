import {
  BadgeCheck,
  Clock,
  MapPin,
} from 'lucide-react';

import {
  DESIGN_COMMISSIONS,
  FEATURED_OPPORTUNITIES,
  FREELANCE_OPPORTUNITIES,
  FULL_TIME_POSITIONS,
  INTERNSHIPS,
  PAID_DESIGN_PROJECTS,
  REMOTE_OPPORTUNITIES,
  REMOTE_OPPORTUNITIES_HREF,
  opportunityTypeHref,
  type OpportunityRecord,
  type OpportunityStatus,
} from '../../../data/opportunities';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';

function statusPillClass(status: OpportunityStatus, dark = false) {
  if (dark) {
    return status === 'Open'
      ? 'border border-white/15 bg-white/10 text-white'
      : 'bg-[#e2c992] text-[#2a2119]';
  }
  return status === 'Open'
    ? 'bg-[#eef2ec] text-[#3b514c]'
    : 'bg-[#fdf7ec] text-[#8b5a13]';
}

/* -------------------------------------------------------------------------- */
/* Cards                                                                      */
/* -------------------------------------------------------------------------- */

export function OpportunityCard({
  opportunity,
}: {
  opportunity: OpportunityRecord;
}) {
  return (
    <a
      href={`/opportunities/${opportunity.slug}`}
      className="group flex flex-col rounded-2xl border border-stone-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-lg"
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={`grid size-12 flex-none place-items-center rounded-full bg-gradient-to-br font-display text-lg text-white ${opportunity.tone}`}
        >
          {opportunity.mark}
        </span>
        <div className="flex flex-col items-end gap-1.5">
          <span
            className={`rounded-full px-3 py-1 text-[.58rem] font-semibold uppercase tracking-[.14em] ${statusPillClass(opportunity.status)}`}
          >
            {opportunity.status}
          </span>
          {opportunity.featured ? (
            <span className="rounded-full bg-[#f4ece2] px-2.5 py-1 text-[.58rem] font-semibold uppercase tracking-[.12em] text-[#800020]">
              Featured
            </span>
          ) : null}
        </div>
      </div>

      <p className="mt-4 text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
        {opportunity.type}
      </p>
      <h3 className="mt-1 font-display text-2xl leading-snug">
        {opportunity.title}
      </h3>
      <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-stone-500">
        <span>{opportunity.organisation}</span>
        <span aria-hidden="true">·</span>
        <span>{opportunity.organisationKind}</span>
        {opportunity.verified ? (
          <span className="inline-flex items-center gap-1 text-[#3b514c]">
            <BadgeCheck aria-hidden="true" className="size-3.5" />
            Verified
          </span>
        ) : null}
      </p>
      <p className="mt-3 text-sm leading-6 text-stone-600">
        {opportunity.description}
      </p>

      <p className="mt-4 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-400">
        Looking for
      </p>
      <p className="mt-1 text-sm leading-6 text-stone-700">
        {opportunity.seekingFor}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {opportunity.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-stone-200 bg-[#faf8f4] px-2.5 py-0.5 text-[.62rem] text-stone-600"
          >
            {skill}
          </span>
        ))}
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-stone-100 pt-4 text-[.62rem] uppercase tracking-[.12em] text-stone-400">
        <div>
          <dt>Location</dt>
          <dd className="mt-1 inline-flex items-center gap-1 text-sm normal-case tracking-normal text-stone-700">
            <MapPin aria-hidden="true" className="size-3.5 shrink-0" />
            {opportunity.location}
          </dd>
        </div>
        <div>
          <dt>Commitment</dt>
          <dd className="mt-1 text-sm normal-case tracking-normal text-stone-700">
            {opportunity.commitment}
          </dd>
        </div>
        <div>
          <dt>Compensation</dt>
          <dd className="mt-1 text-sm normal-case tracking-normal text-stone-700">
            {opportunity.compensation}
          </dd>
        </div>
        <div>
          <dt>Closing</dt>
          <dd className="mt-1 inline-flex items-center gap-1 text-sm normal-case tracking-normal text-stone-700">
            <Clock aria-hidden="true" className="size-3.5 shrink-0" />
            {opportunity.closes}
          </dd>
        </div>
      </dl>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-stone-100 pt-4 text-[.64rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
        <span>View opportunity · Posted {opportunity.posted}</span>
      </div>
    </a>
  );
}

export function FeaturedOpportunityCard({
  opportunity,
}: {
  opportunity: OpportunityRecord;
}) {
  return (
    <a
      href={`/opportunities/${opportunity.slug}`}
      className="opportunity-card group rounded-2xl ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:ring-[#c6a76d]/70"
    >
      <span className="relative z-10 flex min-h-[266px] flex-col">
        <span className="flex items-start justify-between gap-3">
          <span
            className={`grid size-12 flex-none place-items-center rounded-full bg-gradient-to-br font-display text-lg text-white ${opportunity.tone}`}
          >
            {opportunity.mark}
          </span>
          <span
            className={`rounded-full px-3 py-1 text-[.58rem] font-semibold uppercase tracking-[.14em] ${statusPillClass(opportunity.status, true)}`}
          >
            {opportunity.status}
          </span>
        </span>

        <span className="mt-5 block text-[.62rem] font-semibold uppercase tracking-[.16em] text-[#e2c992]">
          Featured · {opportunity.type}
        </span>
        <span className="mt-2 block font-display text-3xl leading-tight text-white">
          {opportunity.title}
        </span>
        <span className="mt-2 block text-sm text-white/55">
          {opportunity.organisation} · {opportunity.location}
        </span>
        <span className="mt-4 block flex-1 text-sm leading-6 text-white/70">
          {opportunity.description}
        </span>

        <span className="mt-6 block border-t border-white/15 pt-4">
          <span className="block text-[.62rem] uppercase tracking-[.14em] text-white/40">
            Looking for
          </span>
          <span className="mt-1 block text-sm leading-6 text-white/85">
            {opportunity.seekingFor}
          </span>
          <span className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[.62rem] uppercase tracking-[.14em] text-white/45">
            <span>{opportunity.compensation}</span>
            <span>{opportunity.commitment}</span>
          </span>
          <span className="mt-4 flex items-center justify-between gap-3">
            <span className="text-[.64rem] font-semibold uppercase tracking-[.14em] text-[#e2c992]">
              View opportunity
            </span>
          </span>
        </span>
      </span>
    </a>
  );
}

export function RemoteOpportunityCard({
  opportunity,
}: {
  opportunity: OpportunityRecord;
}) {
  return (
    <a
      href={`/opportunities/${opportunity.slug}`}
      className="group flex flex-col rounded-2xl border border-white/12 bg-white/[.04] p-6 text-white transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d]/70 hover:bg-white/[.07]"
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={`grid size-12 flex-none place-items-center rounded-full bg-gradient-to-br font-display text-lg text-white ${opportunity.tone}`}
        >
          {opportunity.mark}
        </span>
        <span
          className={`rounded-full px-3 py-1 text-[.58rem] font-semibold uppercase tracking-[.14em] ${statusPillClass(opportunity.status, true)}`}
        >
          {opportunity.status}
        </span>
      </div>

      <p className="mt-4 text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#e2c992]">
        {opportunity.type} · Remote
      </p>
      <h3 className="mt-1 font-display text-2xl leading-snug">
        {opportunity.title}
      </h3>
      <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-white/55">
        <span>{opportunity.organisation}</span>
        <span aria-hidden="true">·</span>
        <span>{opportunity.location}</span>
      </p>
      <p className="mt-3 flex-1 text-sm leading-6 text-white/65">
        {opportunity.description}
      </p>

      <p className="mt-4 text-[.62rem] font-semibold uppercase tracking-[.14em] text-white/40">
        Looking for
      </p>
      <p className="mt-1 text-sm leading-6 text-white/85">
        {opportunity.seekingFor}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {opportunity.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[.62rem] text-white/65"
          >
            {skill}
          </span>
        ))}
      </div>

      <p className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-[.62rem] uppercase tracking-[.14em] text-white/50">
        <span>{opportunity.compensation}</span>
        <span>{opportunity.commitment}</span>
      </p>
      <p className="mt-3 flex items-center justify-between gap-3 text-[.64rem] font-semibold uppercase tracking-[.14em] text-[#e2c992]">
        <span>View opportunity</span>
      </p>
    </a>
  );
}

/* -------------------------------------------------------------------------- */
/* Showcase sections                                                          */
/* -------------------------------------------------------------------------- */

interface OpportunityShowcaseSectionProps {
  id: string;
  headingId: string;
  kicker: string;
  title: string;
  description: string;
  opportunities: readonly OpportunityRecord[];
  actionHref: string;
  actionLabel: string;
  tone?: 'plain' | 'tinted' | 'dark';
  card?: 'standard' | 'featured' | 'remote';
}

function OpportunityShowcaseSection({
  id,
  headingId,
  kicker,
  title,
  description,
  opportunities,
  actionHref,
  actionLabel,
  tone = 'plain',
  card = 'standard',
}: OpportunityShowcaseSectionProps) {
  const visible = opportunities.slice(0, 3);
  const dark = tone === 'dark';

  const heading = (
    <SectionHeading
      headingId={headingId}
      kicker={kicker}
      title={title}
      description={description}
      tone={dark ? 'dark' : 'light'}
      action={
        <SectionLink href={actionHref} tone={dark ? 'dark' : 'light'}>
          {actionLabel}
        </SectionLink>
      }
    />
  );

  const grid = (
    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {visible.map((opportunity) =>
        card === 'featured' ? (
          <FeaturedOpportunityCard
            key={opportunity.slug}
            opportunity={opportunity}
          />
        ) : card === 'remote' ? (
          <RemoteOpportunityCard
            key={opportunity.slug}
            opportunity={opportunity}
          />
        ) : (
          <OpportunityCard key={opportunity.slug} opportunity={opportunity} />
        ),
      )}
    </div>
  );

  if (tone === 'dark') {
    return (
      <section
        id={id}
        className="dark-feature section-space scroll-mt-24"
        aria-labelledby={headingId}
      >
        <div className="mx-auto max-w-6xl">
          {heading}
          {grid}
        </div>
      </section>
    );
  }

  if (tone === 'tinted') {
    return (
      <section
        id={id}
        className="section-space scroll-mt-24 border-y border-stone-200 bg-[#f7f4ef]"
        aria-labelledby={headingId}
      >
        <div className="mx-auto max-w-6xl">
          {heading}
          {grid}
        </div>
      </section>
    );
  }

  return (
    <section
      id={id}
      className="section-space scroll-mt-24"
      aria-labelledby={headingId}
    >
      {heading}
      {grid}
    </section>
  );
}

/** 03: Featured opportunities. */
export function FeaturedOpportunitiesSection() {
  return (
    <OpportunityShowcaseSection
      id="featured-opportunities"
      headingId="featured-opportunities-heading"
      kicker="Curated Openings"
      title="Featured Opportunities"
      description="Standout paid briefs and studio roles selected by the Adorzia editorial team: scoped projects and positions with clear creative ownership."
      opportunities={FEATURED_OPPORTUNITIES}
      actionHref="#all-opportunities"
      actionLabel="Browse All Opportunities"
      card="featured"
    />
  );
}

/** 04: Paid design projects. */
export function PaidDesignProjectsSection() {
  return (
    <OpportunityShowcaseSection
      id="paid-design-projects"
      headingId="paid-design-projects-heading"
      kicker="Commissioned Work"
      title="Paid Design Projects"
      description="Scoped, paid design projects with defined deliverables: capsule development, collection research and atelier-ready work."
      opportunities={PAID_DESIGN_PROJECTS}
      actionHref={opportunityTypeHref('Paid Design Projects')}
      actionLabel="See All Paid Design Projects"
      tone="tinted"
    />
  );
}

/** 05: Freelance opportunities. */
export function FreelanceOpportunitiesSection() {
  return (
    <OpportunityShowcaseSection
      id="freelance-opportunities"
      headingId="freelance-opportunities-heading"
      kicker="Flexible Engagements"
      title="Freelance Opportunities"
      description="Day-rate and project-based freelance briefs for independent designers, pattern cutters and creative collaborators."
      opportunities={FREELANCE_OPPORTUNITIES}
      actionHref={opportunityTypeHref('Freelance Opportunities')}
      actionLabel="See All Freelance Opportunities"
    />
  );
}

/** 06: Full-time positions. */
export function FullTimePositionsSection() {
  return (
    <OpportunityShowcaseSection
      id="full-time-positions"
      headingId="full-time-positions-heading"
      kicker="Join the Studio"
      title="Full-Time Positions"
      description="Permanent design and atelier roles inside fashion houses and independent studios on Adorzia."
      opportunities={FULL_TIME_POSITIONS}
      actionHref={opportunityTypeHref('Full-Time Positions')}
      actionLabel="See All Full-Time Positions"
      tone="tinted"
    />
  );
}

/** 07: Internships. */
export function InternshipsSection() {
  return (
    <OpportunityShowcaseSection
      id="internships"
      headingId="internships-heading"
      kicker="Learn in the Studio"
      title="Internships"
      description="Paid, mentored internships for fashion students and recent graduates ready to learn inside a working studio."
      opportunities={INTERNSHIPS}
      actionHref={opportunityTypeHref('Internships')}
      actionLabel="See All Internships"
    />
  );
}

/** 08: Design commissions. */
export function DesignCommissionsSection() {
  return (
    <OpportunityShowcaseSection
      id="design-commissions"
      headingId="design-commissions-heading"
      kicker="One-Off Briefs"
      title="Design Commissions"
      description="Focused commissions for original work: surface, embroidery, textile and silhouette studies created for a specific release."
      opportunities={DESIGN_COMMISSIONS}
      actionHref={opportunityTypeHref('Design Commissions')}
      actionLabel="See All Design Commissions"
      tone="tinted"
    />
  );
}

/** 09: Remote opportunities. */
export function RemoteOpportunitiesSection() {
  return (
    <OpportunityShowcaseSection
      id="remote-opportunities"
      headingId="remote-opportunities-heading"
      kicker="Work From Anywhere"
      title="Remote Opportunities"
      description="Paid briefs open to remote collaboration: research, illustration, textiles and design roles that do not depend on a single studio city."
      opportunities={REMOTE_OPPORTUNITIES}
      actionHref={REMOTE_OPPORTUNITIES_HREF}
      actionLabel="See All Remote Opportunities"
      tone="dark"
      card="remote"
    />
  );
}
