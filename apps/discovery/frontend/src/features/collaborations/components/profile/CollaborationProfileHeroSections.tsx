import { Award, BadgeCheck, ShieldCheck } from 'lucide-react';

import { ProfileBanner } from '../../../../components/profile/ProfileBanner';
import type {
  CollaborationIdentity,
  CollaborationProfile,
} from '../../../../data/collaborationProfiles';
import {
  SectionHeading,
  SectionLink,
} from '../../../landing/components/SectionHeading';

/** 01: Collaboration hero: campaign cover, partner marks, identity and actions. */
export function CollaborationHero({
  profile,
}: {
  profile: CollaborationProfile;
}) {
  const verified =
    profile.brandIdentity.verified && profile.designerIdentity.verified;
  const pieces = profile.looks ?? profile.gallery.length;
  const stats = [
    { label: 'Pieces', value: pieces },
    { label: 'Campaign shots', value: profile.campaign.shots.length },
    { label: 'Contributors', value: profile.contributors.length },
    { label: 'Design passports', value: profile.passports.length },
  ];

  return (
    <section
      className="pt-6 sm:pt-8"
      aria-labelledby="collaboration-profile-hero-heading"
    >
      <ProfileBanner
        tone={profile.tone}
        marks={[
          {
            character: profile.brandIdentity.mark,
            className: 'right-4 top-0 text-[11rem] sm:text-[18rem]',
          },
          {
            character: profile.designerIdentity.mark,
            className: 'bottom-0 left-6 text-[8rem] sm:text-[12rem]',
          },
        ]}
        backHref="/collaborations"
        backLabel="All Collaborations"
        meta={`${profile.kind} · ${profile.season}`}
        identity={
          <>
            <div className="flex items-end gap-3">
              <div
                className={`grid size-24 flex-none place-items-center rounded-3xl border-4 border-white bg-gradient-to-br font-display text-4xl text-white shadow-lg sm:size-32 sm:text-5xl ${profile.brandIdentity.tone}`}
              >
                {profile.brandIdentity.mark}
              </div>
              <span
                aria-hidden="true"
                className="pb-6 font-display text-3xl text-stone-400 sm:pb-8"
              >
                ×
              </span>
              <div
                className={`grid size-24 flex-none place-items-center rounded-3xl border-4 border-white bg-gradient-to-br font-display text-4xl text-white shadow-lg sm:size-32 sm:text-5xl ${profile.designerIdentity.tone}`}
              >
                {profile.designerIdentity.mark}
              </div>
            </div>
            <div className="pb-1">
              <p className="eyebrow">Collaboration Detail</p>
              <h1
                id="collaboration-profile-hero-heading"
                className="editorial-heading mt-2 text-4xl leading-tight sm:text-5xl"
              >
                {profile.title}
                {verified ? (
                  <BadgeCheck
                    aria-hidden="true"
                    className="ml-2 inline size-6 fill-[#800020] text-white"
                  />
                ) : null}
              </h1>
              <p className="mt-2 text-sm text-stone-500">
                {profile.kind} · {profile.season} · {profile.year}
              </p>
            </div>
          </>
        }
        actions={
          <>
            <a href="#collaboration-gallery" className="cta-primary">
              View Collection Gallery
            </a>
            <a href="#collaboration-story" className="cta-secondary">
              Read the Story
            </a>
          </>
        }
      >
        <p className="mt-6 max-w-2xl text-base leading-7 text-stone-600">
          {profile.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {verified ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f4ece2] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
              <BadgeCheck aria-hidden="true" className="size-3.5" />
              Verified Collaboration
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f7f4ef] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-500">
              <ShieldCheck aria-hidden="true" className="size-3.5" />
              Verification in progress
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-600">
            {profile.kind}
          </span>
          {profile.featured ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef2ec] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#3b514c]">
              <Award aria-hidden="true" className="size-3.5" />
              Featured collaboration
            </span>
          ) : null}
          {profile.archive ? (
            <span className="inline-flex items-center rounded-full border border-stone-200 px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-500">
              Archive collaboration
            </span>
          ) : null}
        </div>

        <dl className="mt-8 grid grid-cols-2 gap-5 border-t border-stone-100 pt-6 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="text-[.62rem] uppercase tracking-[.18em] text-stone-400">
                {stat.label}
              </dt>
              <dd className="mt-1 font-display text-3xl text-stone-900">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </ProfileBanner>
    </section>
  );
}

/** 02: Campaign photography. */
export function CollaborationCampaignSection({
  profile,
}: {
  profile: CollaborationProfile;
}) {
  const { campaign } = profile;
  const credits = [
    { label: 'Photographer', value: campaign.photographer },
    { label: 'Stylist', value: campaign.stylist },
    { label: 'Location', value: campaign.location },
    { label: 'Theme', value: campaign.theme },
  ];

  return (
    <section
      id="collaboration-campaign"
      className="section-space scroll-mt-24"
      aria-labelledby="collaboration-campaign-heading"
    >
      <SectionHeading
        headingId="collaboration-campaign-heading"
        kicker="The Campaign"
        title="Campaign Photography"
        description={campaign.summary}
      />

      <dl className="mt-8 grid gap-4 border-y border-stone-200 py-6 sm:grid-cols-2 lg:grid-cols-4">
        {credits.map((credit) => (
          <div key={credit.label}>
            <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
              {credit.label}
            </dt>
            <dd className="mt-1 text-sm leading-6 text-stone-700">
              {credit.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {campaign.shots.map((shot) => (
          <article
            key={shot.number}
            className="overflow-hidden rounded-2xl border border-stone-200 bg-white"
          >
            <div
              className={`collection-art relative bg-gradient-to-br ${shot.tone}`}
            >
              <span className="collection-shape" />
              <span
                aria-hidden="true"
                className="absolute right-4 top-0 z-[1] font-logo text-7xl leading-none text-white/15"
              >
                {profile.brandIdentity.mark}
              </span>
              <span className="absolute left-4 top-4 z-[2] rounded-full bg-black/25 px-3 py-1 text-[.6rem] uppercase tracking-[.16em] text-white backdrop-blur-sm">
                Shot {shot.number}
              </span>
              <span className="absolute bottom-4 right-4 z-[2] rounded-full bg-black/25 px-3 py-1 text-[.58rem] uppercase tracking-[.14em] text-white backdrop-blur-sm">
                {shot.format}
              </span>
            </div>
            <div className="p-5">
              <h3 className="font-display text-xl leading-snug">
                {shot.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                {shot.caption}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function IdentityFacts({ identity }: { identity: CollaborationIdentity }) {
  const facts: { label: string; value: string }[] = [
    { label: 'Identity', value: identity.label },
    { label: 'Specialisation', value: identity.specialisation },
    {
      label: 'Location',
      value: identity.country
        ? `${identity.city}, ${identity.country}`
        : identity.city || 'Independent',
    },
    { label: 'On Adorzia', value: identity.since },
    { label: 'Status', value: identity.verified ? 'Verified' : 'In review' },
  ];
  if (identity.website) {
    facts.push({
      label: 'Website',
      value: identity.website.replace(/^https?:\/\//, ''),
    });
  }

  return (
    <dl className="mt-6 grid gap-3 text-sm">
      {facts.map((fact) => (
        <div
          key={fact.label}
          className="flex items-start justify-between gap-4 border-b border-stone-100 pb-3 last:border-b-0 last:pb-0"
        >
          <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
            {fact.label}
          </dt>
          <dd className="text-right font-medium text-stone-800">
            {fact.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** 03: Brand identity section. */
export function CollaborationBrandIdentitySection({
  profile,
}: {
  profile: CollaborationProfile;
}) {
  const identity = profile.brandIdentity;

  return (
    <section
      className="section-space scroll-mt-24 border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="collaboration-brand-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="collaboration-brand-heading"
          kicker={
            identity.isIndependent ? 'The Lead Studio' : 'The Brand Partner'
          }
          title="Brand Identity"
          description={`The ${identity.isIndependent ? 'independent studio' : 'fashion house'} behind ${profile.title}, with a direct route to its public profile on Adorzia.`}
          action={<SectionLink href="/brands">Explore Brands</SectionLink>}
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
          <article className="flex flex-col overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white">
            <div
              className={`relative flex min-h-44 flex-1 flex-col justify-between overflow-hidden bg-gradient-to-br p-6 text-white sm:p-8 ${identity.tone}`}
            >
              <span
                aria-hidden="true"
                className="absolute -right-6 -top-8 font-logo text-[10rem] leading-none text-white/15"
              >
                {identity.mark}
              </span>
              <span className="relative z-10 self-start rounded-full bg-black/25 px-3 py-1 text-[.6rem] uppercase tracking-[.16em] text-white backdrop-blur-sm">
                {identity.label}
              </span>
              <span className="relative z-10 grid size-16 place-items-center rounded-2xl border border-white/40 bg-white/15 font-display text-2xl backdrop-blur-sm">
                {identity.mark}
              </span>
            </div>
          </article>

          <article className="flex flex-col rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
            <h3 className="editorial-heading flex items-center gap-2 text-3xl leading-tight">
              {identity.name}
              {identity.verified ? (
                <BadgeCheck
                  aria-hidden="true"
                  className="size-5 shrink-0 fill-[#800020] text-white"
                />
              ) : null}
            </h3>
            <p className="mt-1 text-[.65rem] font-semibold uppercase tracking-[.14em] text-stone-400">
              {identity.label}
              {identity.city ? ` · ${identity.city}` : ''}
              {identity.country ? `, ${identity.country}` : ''}
            </p>
            <p className="mt-4 text-sm leading-7 text-stone-600">
              {identity.tagline}
            </p>
            <p className="mt-3 text-sm leading-7 text-stone-600">
              {identity.bio}
            </p>
            <IdentityFacts identity={identity} />
            <a href={identity.href} className="section-link mt-6">
              {identity.isIndependent
                ? 'View studio profile'
                : 'View brand profile'}
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}

/** 04: Designer identity section. */
export function CollaborationDesignerIdentitySection({
  profile,
}: {
  profile: CollaborationProfile;
}) {
  const identity = profile.designerIdentity;

  return (
    <section
      className="section-space scroll-mt-24"
      aria-labelledby="collaboration-designer-heading"
    >
      <SectionHeading
        headingId="collaboration-designer-heading"
        kicker="The Designer Partner"
        title="Designer Identity"
        description={`The designer behind ${profile.title}, credited openly with a direct route to their portfolio on Adorzia.`}
        action={<SectionLink href="/designers">Explore Designers</SectionLink>}
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
        <article className="flex flex-col overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white">
          <div
            className={`relative flex min-h-44 flex-1 flex-col justify-between overflow-hidden bg-gradient-to-br p-6 text-white sm:p-8 ${identity.tone}`}
          >
            <span
              aria-hidden="true"
              className="absolute -right-6 -top-8 font-logo text-[10rem] leading-none text-white/15"
            >
              {identity.mark}
            </span>
            <span className="relative z-10 self-start rounded-full bg-black/25 px-3 py-1 text-[.6rem] uppercase tracking-[.16em] text-white backdrop-blur-sm">
              {identity.role}
            </span>
            <span className="relative z-10 grid size-16 place-items-center rounded-2xl border border-white/40 bg-white/15 font-display text-2xl backdrop-blur-sm">
              {identity.mark}
            </span>
          </div>
        </article>

        <article className="flex flex-col rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
          <h3 className="editorial-heading flex items-center gap-2 text-3xl leading-tight">
            {identity.name}
            {identity.verified ? (
              <BadgeCheck
                aria-hidden="true"
                className="size-5 shrink-0 fill-[#800020] text-white"
              />
            ) : null}
          </h3>
          <p className="mt-1 text-[.65rem] font-semibold uppercase tracking-[.14em] text-stone-400">
            {identity.label} · {identity.specialisation}
            {identity.city ? ` · ${identity.city}` : ''}
            {identity.country ? `, ${identity.country}` : ''}
          </p>
          <p className="mt-4 text-sm leading-7 text-stone-600">
            {identity.tagline}
          </p>
          <p className="mt-3 text-sm leading-7 text-stone-600">
            {identity.bio}
          </p>
          <IdentityFacts identity={identity} />
          <a href={identity.href} className="section-link mt-6">
            View designer profile
          </a>
        </article>
      </div>
    </section>
  );
}

/** 05: Collaboration story and quote. */
export function CollaborationStorySection({
  profile,
}: {
  profile: CollaborationProfile;
}) {
  const facts: [string, string][] = [
    ['Brand', profile.brandIdentity.name],
    ['Designer', profile.designerIdentity.name],
    ['Kind', profile.kind],
    ['Season', `${profile.season} · ${profile.year}`],
    ['Location', profile.location],
    ['Outcome', profile.outcome],
  ];

  return (
    <section
      id="collaboration-story"
      className="section-space scroll-mt-24"
      aria-labelledby="collaboration-story-heading"
    >
      <SectionHeading
        headingId="collaboration-story-heading"
        kicker="How It Came Together"
        title="Collaboration Story"
        description={`The ideas, decisions and shared work that shaped ${profile.title} from first brief to final credit.`}
      />

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_.85fr]">
        <div>
          <div className="space-y-5 text-base leading-8 text-stone-600">
            {profile.story.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <blockquote className="mt-8 border-l-2 border-[#c6a76d] pl-5">
            <p className="font-display text-2xl italic leading-snug text-stone-800">
              “{profile.story.quote}”
            </p>
            <footer className="mt-2 text-xs uppercase tracking-[.16em] text-stone-500">
              {profile.designerIdentity.name}, {profile.designerIdentity.role}
            </footer>
          </blockquote>
        </div>

        <aside className="h-fit rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
          <p className="eyebrow">Collaboration at a Glance</p>
          <dl className="mt-5 grid gap-3 text-sm">
            {facts.map(([label, value]) => (
              <div
                key={label}
                className="flex items-start justify-between gap-4 border-b border-stone-100 pb-3 last:border-b-0 last:pb-0"
              >
                <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                  {label}
                </dt>
                <dd className="text-right font-medium text-stone-800">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
