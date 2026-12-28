import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';

import type { CollectionProfile } from '../../../../data/collectionProfiles';
import {
  collectionCategoryHref,
  formatCollectionHouse,
} from '../../../../data/collections';
import {
  SectionHeading,
  SectionLink,
} from '../../../landing/components/SectionHeading';

/** 01 — Collection hero: campaign cover, identity, badges and actions. */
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
      <div className="overflow-hidden rounded-[2rem] border border-stone-200 bg-white shadow-sm">
        <div
          className={`relative h-56 bg-gradient-to-br sm:h-80 ${profile.tone}`}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1c1c1c]/75 via-[#1c1c1c]/25 to-transparent"
          />
          <span
            aria-hidden="true"
            className="absolute right-4 top-0 font-logo text-[11rem] leading-none text-white/10 sm:text-[18rem]"
          >
            {profile.mark}
          </span>

          <a
            href="/collections"
            className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition hover:bg-black/50"
          >
            <ArrowLeft aria-hidden="true" className="size-3.5" />
            All Collections
          </a>

          <span className="absolute bottom-5 right-5 hidden rounded-full bg-black/30 px-3 py-1 text-[.62rem] uppercase tracking-[.16em] text-white backdrop-blur-sm sm:inline-flex">
            {profile.category} · {profile.season}
          </span>
        </div>

        <div className="px-6 pb-8 sm:px-10">
          <div className="-mt-16 flex flex-col gap-6 sm:-mt-20 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end">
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
            </div>

            <div className="flex flex-wrap gap-3 pb-1">
              <a href="#collection-lookbook" className="cta-primary">
                View Lookbook
                <ArrowRight aria-hidden="true" className="size-4" />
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
                <ExternalLink aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>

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
                <Sparkles aria-hidden="true" className="size-3.5" />
                Independent designer collection
              </span>
            ) : null}
            {profile.collaborative ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f4ece2] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                <Sparkles aria-hidden="true" className="size-3.5" />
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
        </div>
      </div>
    </section>
  );
}

/** 02 — Collection identity: name, season, year and formal details. */
export function CollectionIdentitySection({
  profile,
}: {
  profile: CollectionProfile;
}) {
  const facts = [
    ['Name', profile.name],
    ['Season', profile.season],
    ['Year', String(profile.year)],
    ['Discipline', profile.category],
    ['Looks', String(profile.lookCount)],
    ['Status', profile.archive ? 'Archive release' : 'Current collection'],
  ];

  return (
    <section
      className="section-space"
      aria-labelledby="collection-identity-heading"
    >
      <div className="grid gap-10 lg:grid-cols-[1.25fr_.75fr]">
        <div>
          <p className="eyebrow">At a Glance</p>
          <h2
            id="collection-identity-heading"
            className="editorial-heading mt-2 text-4xl leading-[1.05] sm:text-5xl"
          >
            Collection Identity — Name, Season & Year
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-stone-600">
            The formal details behind {profile.name}, from its season and
            release year to the discipline it belongs to.
          </p>

          <dl className="mt-8 grid gap-4 border-t border-stone-100 pt-6 sm:grid-cols-2">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                  {label}
                </dt>
                <dd className="mt-1 font-medium text-stone-800">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8">
            <p className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
              Tags
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {profile.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-stone-200 bg-white px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-600"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="h-fit rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
          <p className="eyebrow">Season & Year</p>
          <p className="mt-2 font-display text-3xl leading-snug">
            {profile.season}
          </p>
          <p className="mt-1 text-sm text-stone-500">Released {profile.year}</p>

          <dl className="mt-6 grid gap-3 text-sm">
            <div className="flex items-center justify-between gap-3 border-b border-stone-100 pb-3">
              <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                House
              </dt>
              <dd className="text-right font-medium text-stone-800">
                <a
                  href={profile.houseIdentity.href}
                  className="underline-offset-4 transition hover:text-[#800020] hover:underline"
                >
                  {formatCollectionHouse(profile)}
                </a>
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3 border-b border-stone-100 pb-3">
              <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                Lead designer
              </dt>
              <dd className="text-right font-medium text-stone-800">
                {profile.leadDesigner.name}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                Chapter
              </dt>
              <dd className="text-right font-medium text-stone-800">
                {profile.archive ? 'Archive release' : 'Current collection'}
              </dd>
            </div>
          </dl>

          <a
            href={collectionCategoryHref(profile.category)}
            className="section-link mt-6"
          >
            All {profile.category} collections
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </aside>
      </div>
    </section>
  );
}

/** 03 — Brand identity and lead designer. */
export function CollectionBrandDesignerSection({
  profile,
}: {
  profile: CollectionProfile;
}) {
  const { houseIdentity: house, leadDesigner: designer } = profile;

  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="collection-brand-designer-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="collection-brand-designer-heading"
          kicker="The People Behind the Work"
          title="Brand Identity & Lead Designer"
          description={`The house and creative lead behind ${profile.name}, with a direct route to their profiles on Adorzia.`}
          action={
            <SectionLink href="/designers">Explore Designers</SectionLink>
          }
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <article className="flex flex-col overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white">
            <div
              className={`relative flex min-h-44 flex-col justify-between overflow-hidden bg-gradient-to-br p-6 text-white sm:p-8 ${house.tone}`}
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
            <div className="flex flex-1 flex-col p-6 sm:p-8">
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
                {house.label} · {house.city}, {house.country}
              </p>
              <p className="mt-4 text-sm leading-7 text-stone-600">
                {house.tagline}
              </p>
              {house.collaborationNote ? (
                <p className="mt-4 self-start rounded-full bg-[#f4ece2] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                  {house.collaborationNote}
                </p>
              ) : null}
              <p className="mt-4 text-xs uppercase tracking-[.14em] text-stone-400">
                On Adorzia since {house.since}
              </p>
              <a href={house.href} className="section-link mt-6">
                View house profile
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </article>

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
            <div className="flex flex-1 flex-col p-6 sm:p-8">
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
                {designer.specialisation} · {designer.city}, {designer.country}
              </p>
              <p className="mt-4 text-sm leading-7 text-stone-600">
                {designer.bio}
              </p>
              <a href={designer.href} className="section-link mt-6">
                View designer profile
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/** 04 — Collection story and design philosophy. */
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
              — {profile.leadDesigner.name}, {profile.leadDesigner.role}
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

/** 05 — Creative inspiration and concept. */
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
          title="Creative Inspiration & Concept"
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
