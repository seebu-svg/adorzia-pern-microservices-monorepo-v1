import { Award, BadgeCheck, ShieldCheck, Star } from 'lucide-react';

import { ProfileBanner } from '../../../../components/profile/ProfileBanner';
import type { CollectionProfile } from '../../../../data/collectionProfiles';
import {
  collectionCategoryHref,
  formatCollectionHouse,
} from '../../../../data/collections';
import {
  SectionHeading,
  SectionLink,
} from '../../../landing/components/SectionHeading';

/** 01: Collection hero: campaign cover, identity, badges and actions. */
export function CollectionHero({ profile }: { profile: CollectionProfile }) {
  const stats = [
    { label: 'Looks', value: profile.lookCount },
    { label: 'Creations', value: profile.creations.length },
    { label: 'Design passports', value: profile.passports.length },
    { label: 'Contributors', value: profile.contributors.length },
  ];

  return (
    <section
      className="pt-6 sm:pt-8"
      aria-labelledby="collection-profile-hero-heading"
    >
      <ProfileBanner
        tone={profile.tone}
        marks={[
          {
            character: profile.mark,
            className: 'right-4 top-0 text-[11rem] sm:text-[18rem]',
          },
        ]}
        backHref="/collections"
        backLabel="All Collections"
        meta={`${formatCollectionHouse(profile)} · ${profile.season} · ${profile.year}`}
        identity={
          <>
            <div
              className={`grid size-28 flex-none place-items-center rounded-3xl border-4 border-white bg-gradient-to-br font-display text-5xl text-white shadow-lg sm:size-36 sm:text-6xl ${profile.tone}`}
            >
              {profile.mark}
            </div>
            <div className="pb-1">
              <p className="eyebrow">Public Collection Detail</p>
              <h1
                id="collection-profile-hero-heading"
                className="editorial-heading mt-2 text-4xl leading-tight sm:text-5xl"
              >
                {profile.name}
                {profile.verified ? (
                  <BadgeCheck
                    aria-hidden="true"
                    className="ml-2 inline size-6 fill-[#800020] text-white"
                  />
                ) : null}
              </h1>
              <p className="mt-2 text-sm text-stone-500">
                {formatCollectionHouse(profile)} · {profile.season} ·{' '}
                {profile.year}
              </p>
            </div>
          </>
        }
        actions={
          <>
            <a href="#collection-lookbook" className="cta-primary">
              View Lookbook
            </a>
            <a href="#share-collection" className="cta-secondary">
              Share Collection
            </a>
            <a
              href={profile.website}
              target="_blank"
              rel="noreferrer"
              className="cta-secondary"
            >
              Visit Official Website
            </a>
          </>
        }
      >
        <p className="mt-6 max-w-2xl text-base leading-7 text-stone-600">
          {profile.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {profile.verified ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f4ece2] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
              <BadgeCheck aria-hidden="true" className="size-3.5" />
              Verified Collection
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f7f4ef] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-500">
              <ShieldCheck aria-hidden="true" className="size-3.5" />
              Verification in progress
            </span>
          )}
          {profile.featured ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef2ec] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#3b514c]">
              <Award aria-hidden="true" className="size-3.5" />
              Featured collection
            </span>
          ) : null}
          {profile.trending ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-[#f7f4ef] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-600">
              <Star aria-hidden="true" className="size-3.5" />
              Trending collection
            </span>
          ) : null}
          {profile.independent ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-600">
              Independent designer collection
            </span>
          ) : null}
          {profile.collaborative ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f4ece2] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
              Brand × Designer collaboration
            </span>
          ) : null}
          {profile.archive ? (
            <span className="inline-flex items-center rounded-full border border-stone-200 px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-500">
              Archive release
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

/** 01: Campaign photography. */
export function CollectionCampaignPhotographySection({
  profile,
}: {
  profile: CollectionProfile;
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
      id="collection-campaign"
      className="section-space"
      aria-labelledby="collection-campaign-heading"
    >
      <SectionHeading
        headingId="collection-campaign-heading"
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
                {profile.mark}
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

/** 02: Collection name. */
export function CollectionNameSection({
  profile,
}: {
  profile: CollectionProfile;
}) {
  const facts = [
    { label: 'Name', value: profile.name },
    { label: 'Discipline', value: profile.category },
    { label: 'Looks', value: String(profile.lookCount) },
    { label: 'House', value: formatCollectionHouse(profile) },
    {
      label: 'Status',
      value: profile.archive ? 'Archive release' : 'Current collection',
    },
  ];

  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="collection-name-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="collection-name-heading"
          kicker="At a Glance"
          title="Collection Name"
          description={`The name, discipline and creative signature behind ${profile.name}.`}
          action={
            <SectionLink href={collectionCategoryHref(profile.category)}>
              All {profile.category} collections
            </SectionLink>
          }
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_.85fr]">
          <article className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-10">
            <p className="eyebrow">
              {profile.category} · {profile.season}
            </p>
            <p className="mt-4 font-display text-4xl leading-tight text-stone-900 sm:text-5xl">
              {profile.name}
            </p>
            <p className="mt-5 text-base leading-8 text-stone-600">
              {profile.nameStory}
            </p>
            <p className="mt-4 text-sm leading-7 text-stone-600">
              {profile.description}
            </p>
            <div className="mt-6">
              <p className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                Tags
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {profile.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-stone-200 bg-[#f7f4ef] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-600"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <aside className="h-fit rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
            <p className="eyebrow">Collection Details</p>
            <dl className="mt-5 grid gap-3 text-sm">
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
            <a href={profile.houseIdentity.href} className="section-link mt-6">
              View house profile
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}

/** 03: Season & year. */
export function CollectionSeasonYearSection({
  profile,
}: {
  profile: CollectionProfile;
}) {
  const facts = [
    { label: 'Season', value: profile.season },
    { label: 'Year', value: String(profile.year) },
    { label: 'Discipline', value: profile.category },
    { label: 'Looks', value: String(profile.lookCount) },
    { label: 'House', value: profile.houseIdentity.name },
    {
      label: 'Chapter',
      value: profile.archive ? 'Archive release' : 'Current collection',
    },
  ];

  return (
    <section
      className="section-space"
      aria-labelledby="collection-season-heading"
    >
      <SectionHeading
        headingId="collection-season-heading"
        kicker="The Release"
        title="Season & Year"
        description={profile.seasonNote}
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
        <article className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-10">
          <p className="eyebrow">Season</p>
          <p className="mt-3 font-display text-4xl leading-tight text-stone-900">
            {profile.season}
          </p>
          <p className="mt-2 text-sm text-stone-500">Released {profile.year}</p>
          <p className="mt-5 text-sm leading-7 text-stone-600">
            {profile.seasonNote}
          </p>
        </article>

        <dl className="grid gap-4 sm:grid-cols-2">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="rounded-2xl border border-stone-200 bg-white p-5"
            >
              <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                {fact.label}
              </dt>
              <dd className="mt-1 font-medium text-stone-800">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** 04: Brand identity. */
export function CollectionBrandIdentitySection({
  profile,
}: {
  profile: CollectionProfile;
}) {
  const { houseIdentity: house } = profile;
  const facts = [
    { label: 'House type', value: house.label },
    {
      label: 'Location',
      value: house.country ? `${house.city}, ${house.country}` : house.city,
    },
    { label: 'On Adorzia since', value: String(house.since) },
    { label: 'Status', value: house.verified ? 'Verified' : 'In review' },
  ];

  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="collection-brand-identity-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="collection-brand-identity-heading"
          kicker="The House Behind the Work"
          title="Brand Identity"
          description={`The house and identity behind ${profile.name}, with a direct route to its public profile on Adorzia.`}
          action={<SectionLink href="/brands">Explore Brands</SectionLink>}
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
          <article className="flex flex-col overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white">
            <div
              className={`relative flex min-h-44 flex-1 flex-col justify-between overflow-hidden bg-gradient-to-br p-6 text-white sm:p-8 ${house.tone}`}
            >
              <span
                aria-hidden="true"
                className="absolute -right-6 -top-8 font-logo text-[10rem] leading-none text-white/15"
              >
                {house.mark}
              </span>
              <span className="relative z-10 self-start rounded-full bg-black/25 px-3 py-1 text-[.6rem] uppercase tracking-[.16em] text-white backdrop-blur-sm">
                {house.label}
              </span>
              <span className="relative z-10 grid size-16 place-items-center rounded-2xl border border-white/40 bg-white/15 font-display text-2xl backdrop-blur-sm">
                {house.mark}
              </span>
            </div>
          </article>

          <article className="flex flex-col rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
            <h3 className="editorial-heading flex items-center gap-2 text-3xl leading-tight">
              {house.name}
              {house.verified ? (
                <BadgeCheck
                  aria-hidden="true"
                  className="size-5 shrink-0 fill-[#800020] text-white"
                />
              ) : null}
            </h3>
            <p className="mt-1 text-[.65rem] font-semibold uppercase tracking-[.14em] text-stone-400">
              {house.label}
              {house.city ? ` · ${house.city}` : ''}
              {house.country ? `, ${house.country}` : ''}
            </p>
            <p className="mt-4 text-sm leading-7 text-stone-600">
              {house.tagline}
            </p>
            {house.collaborationNote ? (
              <p className="mt-4 self-start rounded-full bg-[#f4ece2] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                {house.collaborationNote}
              </p>
            ) : null}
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
            <a href={house.href} className="section-link mt-6">
              View house profile
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}

/** 05: Lead designer. */
export function CollectionLeadDesignerSection({
  profile,
}: {
  profile: CollectionProfile;
}) {
  const { leadDesigner: designer } = profile;

  return (
    <section
      className="section-space"
      aria-labelledby="collection-lead-designer-heading"
    >
      <SectionHeading
        headingId="collection-lead-designer-heading"
        kicker="The Creative Lead"
        title="Lead Designer"
        description={`The designer leading the vision behind ${profile.name}, credited on Adorzia with a direct route to their profile.`}
        action={<SectionLink href="/designers">Explore Designers</SectionLink>}
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
        <article className="flex flex-col overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white">
          <div
            className={`relative flex min-h-44 flex-col justify-between overflow-hidden bg-gradient-to-br p-6 text-white sm:p-8 ${designer.tone}`}
          >
            <span
              aria-hidden="true"
              className="absolute -right-6 -top-8 font-logo text-[10rem] leading-none text-white/15"
            >
              {designer.mark}
            </span>
            <span className="relative z-10 self-start rounded-full bg-black/25 px-3 py-1 text-[.6rem] uppercase tracking-[.16em] text-white backdrop-blur-sm">
              {designer.role}
            </span>
            <span className="relative z-10 grid size-16 place-items-center rounded-2xl border border-white/40 bg-white/15 font-display text-2xl backdrop-blur-sm">
              {designer.mark}
            </span>
          </div>
        </article>

        <article className="flex flex-col rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
          <h3 className="editorial-heading flex items-center gap-2 text-3xl leading-tight">
            {designer.name}
            {designer.verified ? (
              <BadgeCheck
                aria-hidden="true"
                className="size-5 shrink-0 fill-[#800020] text-white"
              />
            ) : null}
          </h3>
          <p className="mt-1 text-[.65rem] font-semibold uppercase tracking-[.14em] text-stone-400">
            {designer.role} · {designer.specialisation}
          </p>
          <p className="mt-1 text-xs uppercase tracking-[.14em] text-stone-400">
            {designer.city}, {designer.country}
          </p>
          <p className="mt-4 text-sm leading-7 text-stone-600">
            {designer.bio}
          </p>
          <a href={designer.href} className="section-link mt-6">
            View designer profile
          </a>
        </article>
      </div>
    </section>
  );
}

/** 06: Collection story and design philosophy. */
export function CollectionStorySection({
  profile,
}: {
  profile: CollectionProfile;
}) {
  const facts = [
    ['House', formatCollectionHouse(profile)],
    ['Lead designer', profile.leadDesigner.name],
    ['Season', profile.season],
    ['Year', String(profile.year)],
    ['Looks', String(profile.lookCount)],
    ['Chapter', profile.archive ? 'Archive release' : 'Current collection'],
  ];

  return (
    <section
      className="section-space"
      aria-labelledby="collection-story-heading"
    >
      <SectionHeading
        headingId="collection-story-heading"
        kicker="How It Came Together"
        title="Collection Story"
        description={`The ideas, decisions and slow work that shaped ${profile.name} from first sketch to final look.`}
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
              {profile.leadDesigner.name}, {profile.leadDesigner.role}
            </footer>
          </blockquote>
        </div>

        <aside className="h-fit rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
          <p className="eyebrow">Collection at a Glance</p>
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

/** 05: Creative inspiration and concept. */
export function CollectionInspirationSection({
  profile,
}: {
  profile: CollectionProfile;
}) {
  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="collection-inspiration-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="collection-inspiration-heading"
          kicker="Where the Ideas Began"
          title="Inspiration & Concept"
          description={`The starting points, references and moods that guided the ${profile.name} line-up.`}
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
          <article className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
            <p className="eyebrow">The Concept</p>
            <p className="mt-4 font-display text-3xl italic leading-snug text-stone-900">
              “{profile.inspiration.concept}”
            </p>
            <p className="mt-6 text-sm leading-7 text-stone-600">
              {profile.inspiration.statement}
            </p>
          </article>

          <div className="grid gap-4 sm:grid-cols-2">
            {profile.inspiration.notes.map((note) => (
              <article
                key={note.label}
                className="rounded-2xl border border-stone-200 bg-white p-6"
              >
                <p className="eyebrow">{note.label}</p>
                <p className="mt-3 font-display text-xl leading-7 text-stone-800">
                  {note.value}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <p className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
            Keywords
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {profile.inspiration.keywords.map((keyword) => (
              <li
                key={keyword}
                className="rounded-full border border-stone-200 bg-white px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-600"
              >
                {keyword}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
