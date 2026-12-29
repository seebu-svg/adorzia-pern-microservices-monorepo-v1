import {
  BadgeCheck,
  CalendarDays,
  Clock,
  MapPin,
  Wallet,
  FileText,
} from 'lucide-react';

import { ProfileBanner } from '../../../../components/profile/ProfileBanner';
import type { OpportunityProfile } from '../../../../data/opportunityProfiles';
import type { OpportunityStatus } from '../../../../data/opportunities';
import {
  SectionHeading,
  SectionLink,
} from '../../../landing/components/SectionHeading';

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

/** 01: Project Title hero: cover band, mark, title, key facts and primary actions. */
export function OpportunityDetailHero({
  profile,
}: {
  profile: OpportunityProfile;
}) {
  const keyFacts = [
    {
      label: 'Compensation',
      value: profile.compensation,
      icon: Wallet,
    },
    {
      label: 'Contract type',
      value: profile.contract.type,
      icon: FileText,
    },
    {
      label: 'Application deadline',
      value: profile.closes,
      icon: CalendarDays,
    },
    {
      label: 'Commitment',
      value: profile.commitment,
      icon: Clock,
    },
  ];

  return (
    <section
      className="pt-6 sm:pt-8"
      aria-labelledby="opportunity-detail-hero-heading"
    >
      <ProfileBanner
        tone={profile.tone}
        marks={[
          {
            character: profile.mark,
            className: 'right-4 top-0 text-[11rem] sm:text-[17rem]',
          },
        ]}
        backHref="/opportunities"
        backLabel="All Opportunities"
        meta={`${profile.type} · ${profile.workMode}`}
        identity={
          <>
            <div
              className={`grid size-24 flex-none place-items-center rounded-3xl border-4 border-white bg-gradient-to-br font-display text-4xl text-white shadow-lg sm:size-28 sm:text-5xl ${profile.tone}`}
            >
              {profile.mark}
            </div>
            <div className="pb-1">
              <p className="eyebrow">Project Title</p>
              <h1
                id="opportunity-detail-hero-heading"
                className="editorial-heading mt-2 text-4xl leading-tight sm:text-5xl"
              >
                {profile.title}
                {profile.verified ? (
                  <BadgeCheck
                    aria-hidden="true"
                    className="ml-2 inline size-6 fill-[#800020] text-white"
                  />
                ) : null}
              </h1>
              <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-stone-500">
                <span>{profile.organisation}</span>
                <span aria-hidden="true">·</span>
                <span>{profile.organisationKind}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin aria-hidden="true" className="size-3.5" />
                  {profile.location}
                </span>
              </p>
            </div>
          </>
        }
        actions={
          <>
            <a href="#public-creative-brief" className="cta-primary">
              Read the Creative Brief
            </a>
            <a href="#apply-via-designer-studio" className="cta-secondary">
              Apply via Designer Studio
            </a>
          </>
        }
      >
        <p className="mt-6 max-w-2xl text-base leading-7 text-stone-600">
          {profile.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] ${statusPillClass(profile.status)}`}
          >
            {profile.status}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-600">
            {profile.type}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f7f4ef] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-500">
            {profile.workMode}
          </span>
          {profile.featured ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f4ece2] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
              Featured opportunity
            </span>
          ) : null}
          {profile.verified ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef2ec] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#3b514c]">
              <BadgeCheck aria-hidden="true" className="size-3.5" />
              Verified employer
            </span>
          ) : null}
        </div>

        <dl className="mt-8 grid grid-cols-2 gap-5 border-t border-stone-100 pt-6 lg:grid-cols-4">
          {keyFacts.map((fact) => (
            <div key={fact.label}>
              <dt className="inline-flex items-center gap-1.5 text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                <fact.icon aria-hidden="true" className="size-3.5" />
                {fact.label}
              </dt>
              <dd className="mt-1 text-sm leading-6 text-stone-800">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </ProfileBanner>
    </section>
  );
}

/** 02: Brand Information. */
export function OpportunityBrandInfoSection({
  profile,
}: {
  profile: OpportunityProfile;
}) {
  const org = profile.organisationInfo;
  const exploreHref = org.kind === 'Brand' ? '/brands' : '/designers';
  const exploreLabel =
    org.kind === 'Brand' ? 'Explore Brands' : 'Explore Designers';

  return (
    <section
      id="brand-information"
      className="section-space scroll-mt-24 border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="brand-information-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="brand-information-heading"
          kicker="Who's Hiring"
          title="Brand Information"
          description={org.tagline}
          action={<SectionLink href={org.href}>{org.profileCta}</SectionLink>}
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
          <article className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-4">
              <span
                className={`grid size-16 flex-none place-items-center rounded-full bg-gradient-to-br font-display text-2xl text-white ${org.tone}`}
              >
                {org.mark}
              </span>
              <div>
                <p className="flex items-center gap-1.5 font-display text-3xl">
                  {org.name}
                  {org.verified ? (
                    <BadgeCheck
                      aria-hidden="true"
                      className="size-5 fill-[#800020] text-white"
                    />
                  ) : null}
                </p>
                <p className="mt-0.5 text-sm text-stone-500">
                  {org.kindLabel} · {org.city}, {org.country}
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-7 text-stone-600">{org.bio}</p>

            <dl className="mt-6 grid gap-4 border-t border-stone-100 pt-5 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                  Specialisation
                </dt>
                <dd className="mt-1 text-stone-700">{org.specialisation}</dd>
              </div>
              <div>
                <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                  History
                </dt>
                <dd className="mt-1 text-stone-700">{org.since}</dd>
              </div>
              <div>
                <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                  Based in
                </dt>
                <dd className="mt-1 text-stone-700">
                  {org.city}, {org.country}
                </dd>
              </div>
              <div>
                <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                  Website
                </dt>
                <dd className="mt-1 text-stone-700">
                  {org.website ? (
                    <a
                      href={org.website}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 break-all underline-offset-4 transition hover:text-[#800020] hover:underline"
                    >
                      {org.website.replace(/^https?:\/\//, '')}
                    </a>
                  ) : (
                    <span className="text-stone-500">Not listed</span>
                  )}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href={org.href} className="cta-primary">
                {org.profileCta}
              </a>
              <a href={exploreHref} className="cta-secondary">
                {exploreLabel}
              </a>
            </div>
          </article>

          <div className="grid gap-4">
            <div className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
              <p className="eyebrow">At a Glance</p>
              <dl className="mt-5 grid grid-cols-2 gap-5">
                {org.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="text-[.62rem] uppercase tracking-[.18em] text-stone-400">
                      {stat.label}
                    </dt>
                    <dd className="mt-1 font-display text-2xl leading-tight text-stone-900">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
              <p className="eyebrow">House Codes</p>
              <p className="mt-3 text-sm leading-7 text-stone-600">
                {org.focus || org.tagline}
              </p>
              <p className="mt-4 text-xs leading-6 text-stone-500">
                This brief is posted by {org.name} on Adorzia as a{' '}
                {profile.organisationKind.toLowerCase()} opportunity in{' '}
                {profile.city}.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** 03: Public Creative Brief. */
export function OpportunityCreativeBriefSection({
  profile,
}: {
  profile: OpportunityProfile;
}) {
  const { brief } = profile;
  const glance = [
    { label: 'Opportunity type', value: profile.type },
    { label: 'Work mode', value: `${profile.workMode} · ${profile.location}` },
    { label: 'Commitment', value: profile.commitment },
    { label: 'Compensation', value: profile.compensation },
    { label: 'Posted', value: profile.posted },
    { label: 'Application deadline', value: profile.closes },
  ];

  return (
    <section
      id="public-creative-brief"
      className="section-space scroll-mt-24"
      aria-labelledby="public-creative-brief-heading"
    >
      <SectionHeading
        headingId="public-creative-brief-heading"
        kicker="The Brief"
        title="Public Creative Brief"
        description={brief.summary}
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.25fr_.75fr]">
        <article className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
          <p className="eyebrow">What the brief asks for</p>
          <div className="mt-4 grid gap-4 text-sm leading-7 text-stone-600">
            {brief.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 border-t border-stone-100 pt-6">
            <p className="eyebrow">Creative objectives</p>
            <ol className="mt-4 grid gap-3">
              {brief.objectives.map((objective, index) => (
                <li
                  key={objective}
                  className="flex items-start gap-3 text-sm leading-7 text-stone-700"
                >
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-[#f4ece2] text-[.62rem] font-semibold text-[#800020]">
                    0{index + 1}
                  </span>
                  {objective}
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-8 grid gap-5 border-t border-stone-100 pt-6 sm:grid-cols-2">
            <div>
              <p className="eyebrow">Focus areas</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {brief.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-stone-200 bg-[#faf8f4] px-2.5 py-1 text-[.62rem] text-stone-600"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="eyebrow">Keywords</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {brief.keywords.map((keyword) => (
                  <span
                    key={keyword}
                    className="rounded-full border border-stone-200 bg-[#faf8f4] px-2.5 py-1 text-[.62rem] text-stone-600"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </article>

        <aside className="flex flex-col gap-4">
          <div className="rounded-[1.75rem] border border-stone-200 bg-[#faf8f4] p-6 sm:p-8">
            <p className="eyebrow">Brief at a Glance</p>
            <dl className="mt-5 grid gap-3">
              {glance.map((fact) => (
                <div
                  key={fact.label}
                  className="flex justify-between gap-4 border-b border-stone-200 pb-3 text-sm last:border-b-0 last:pb-0"
                >
                  <dt className="text-stone-500">{fact.label}</dt>
                  <dd className="text-right font-medium text-stone-800">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-[1.75rem] bg-[#1c1c1c] p-6 text-white sm:p-8">
            <p className="eyebrow text-[#c6a76d]">Ready to apply?</p>
            <p className="mt-3 text-sm leading-7 text-white/70">
              Applications for this brief are submitted through Designer Studio.
              Read the steps below before you start.
            </p>
            <a href="#apply-via-designer-studio" className="cta-light mt-5">
              How to Apply
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
