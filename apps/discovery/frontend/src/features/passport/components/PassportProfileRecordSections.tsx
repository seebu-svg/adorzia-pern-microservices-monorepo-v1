import {
  BadgeCheck,
  Calendar,
  Clock,
  MapPin,
  Scissors,
} from 'lucide-react';

import type { PassportProfile } from '../../../data/passportProfiles';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';
import { PASSPORT_SOURCE_LABELS } from './PassportProfileHeroSections';

/** 11: Collection information. */
export function PassportCollectionSection({
  profile,
}: {
  profile: PassportProfile;
}) {
  const collection = profile.collection;
  const stats = [
    { label: 'Season', value: collection.season },
    { label: 'Year', value: collection.year },
    { label: 'Category', value: collection.category },
  ];

  return (
    <section
      id="passport-collection"
      className="section-space scroll-mt-24"
      aria-labelledby="passport-collection-heading"
    >
      <SectionHeading
        headingId="passport-collection-heading"
        kicker="Where the Piece Sits"
        title="Collection Information"
        description={`${profile.piece} is one piece of a wider line-up: ${collection.name}, released for ${collection.season} ${collection.year}.`}
        action={
          <SectionLink href="/collections">Explore All Collections</SectionLink>
        }
      />

      <article className="mt-8 overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white">
        <div className="grid lg:grid-cols-[.9fr_1.1fr]">
          <div
            className={`collection-art relative bg-gradient-to-br ${collection.tone}`}
          >
            <span className="collection-shape" />
            <span
              aria-hidden="true"
              className="absolute right-4 top-0 z-[1] font-logo text-8xl leading-none text-white/15"
            >
              {collection.mark}
            </span>
            <span className="absolute left-4 top-4 z-[2] rounded-full bg-black/25 px-3 py-1 text-[.6rem] uppercase tracking-[.16em] text-white backdrop-blur-sm">
              {collection.category}
            </span>
            <span className="collection-number">
              {collection.season.toUpperCase()}
            </span>
          </div>

          <div className="flex flex-col p-6 sm:p-8">
            <p className="eyebrow">{profile.house.name}</p>
            <h3 className="editorial-heading mt-2 flex items-center gap-2 text-4xl leading-tight">
              {collection.name}
              {profile.house.verified ? (
                <BadgeCheck
                  aria-hidden="true"
                  className="size-5 shrink-0 fill-[#800020] text-white"
                />
              ) : null}
            </h3>
            <p className="mt-4 text-base leading-7 text-stone-600">
              {collection.description}
            </p>

            <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-stone-100 pt-5">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-[.62rem] uppercase tracking-[.18em] text-stone-400">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 font-display text-2xl text-stone-900">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-auto flex flex-wrap items-center gap-4 pt-6">
              {collection.href ? (
                <a href={collection.href} className="cta-primary">
                  Explore Full Collection
                </a>
              ) : (
                <span className="rounded-full bg-[#f7f4ef] px-4 py-2 text-xs uppercase tracking-[.14em] text-stone-500">
                  House release
                </span>
              )}
              {profile.creationHref ? (
                <a href={profile.creationHref} className="section-link">
                  View {profile.piece}
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}

/** 12: Materials & techniques. */
export function PassportMaterialsSection({
  profile,
}: {
  profile: PassportProfile;
}) {
  return (
    <section
      id="passport-materials"
      className="section-space scroll-mt-24 border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="passport-materials-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="passport-materials-heading"
          kicker="Cloth & Handwork"
          title="Materials & Techniques"
          description={`What ${profile.piece} is made from and how the atelier worked each element before the passport was logged.`}
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {profile.materials.map((material) => (
            <article
              key={material.name}
              className="overflow-hidden rounded-2xl border border-stone-200 bg-white"
            >
              <div className={`h-2 bg-gradient-to-r ${material.tone}`} />
              <div className="p-6">
                <p className="eyebrow">{material.role}</p>
                <h3 className="mt-2 font-display text-2xl">{material.name}</h3>
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  {material.note}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14">
          <p className="eyebrow">Techniques</p>
          <h3 className="editorial-heading mt-2 text-3xl leading-tight">
            How the piece was worked
          </h3>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {profile.techniques.map((technique) => (
              <article
                key={technique.name}
                className="rounded-2xl border border-stone-200 bg-white p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="grid size-11 place-items-center rounded-full bg-[#f4ece2] text-[#800020]">
                    <Scissors aria-hidden="true" className="size-5" />
                  </span>
                  <span className="rounded-full border border-stone-200 px-2.5 py-1 text-[.6rem] font-semibold uppercase tracking-[.14em] text-stone-500">
                    {technique.hours}
                  </span>
                </div>
                <h4 className="mt-4 font-display text-2xl">{technique.name}</h4>
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  {technique.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** 13: Country of origin. */
export function PassportOriginSection({
  profile,
}: {
  profile: PassportProfile;
}) {
  const origin = profile.origin;
  const facts: [string, string][] = [
    ['City', origin.city],
    ['Country', origin.country],
    ['Atelier', origin.atelier],
    ['House', profile.house.name],
    ['Collection', profile.collection.name],
    ['Passport', profile.id],
  ];

  return (
    <section
      id="passport-origin"
      className="section-space scroll-mt-24"
      aria-labelledby="passport-origin-heading"
    >
      <SectionHeading
        headingId="passport-origin-heading"
        kicker="Made In"
        title="Country of Origin"
        description={`${profile.piece} was developed, cut and finished in ${origin.city}, ${origin.country}: the origin recorded against passport ${profile.id}.`}
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
        <article className="relative overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
          <span
            aria-hidden="true"
            className="absolute -right-6 -top-12 font-logo text-[12rem] leading-none text-stone-100"
          >
            {profile.mark}
          </span>
          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <span className="grid size-12 flex-none place-items-center rounded-full bg-[#f4ece2] text-[#800020]">
                <MapPin aria-hidden="true" className="size-5" />
              </span>
              <p className="eyebrow">Origin Record</p>
            </div>
            <p className="mt-6 font-display text-5xl leading-[1.02] text-stone-900 sm:text-6xl">
              {origin.country}
            </p>
            <p className="mt-2 text-lg font-medium text-stone-700">
              {origin.city}
            </p>
            <p className="mt-5 max-w-xl text-sm leading-7 text-stone-600">
              Design, cutting and hand finishing for {profile.piece} took place
              at {origin.atelier} in {origin.city}. The atelier address is the
              origin of record for customs, provenance and attribution.
            </p>
            <p className="mt-6 inline-flex items-center gap-2 text-xs text-stone-500">
              <BadgeCheck
                aria-hidden="true"
                className="size-4 text-[#800020]"
              />
              Country of origin logged with the design passport
            </p>
          </div>
        </article>

        <aside className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
          <p className="eyebrow">Origin at a Glance</p>
          <h3 className="editorial-heading mt-2 text-3xl leading-tight">
            Where the piece was made
          </h3>
          <dl className="mt-6 grid gap-3 text-sm">
            {facts.map(([label, value]) => (
              <div
                key={label}
                className="flex items-start justify-between gap-4 border-b border-stone-100 pb-3 last:border-b-0 last:pb-0"
              >
                <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                  {label}
                </dt>
                <dd className="text-right font-medium text-stone-800">
                  {label === 'Passport' ? (
                    <span className="font-mono text-xs">{value}</span>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <a href={profile.house.href} className="section-link mt-6">
            View {profile.house.name}
          </a>
        </aside>
      </div>
    </section>
  );
}

/** 14: Publication date. */
export function PassportPublicationSection({
  profile,
}: {
  profile: PassportProfile;
}) {
  const facts: [string, string][] = [
    ['Publication date', profile.issued],
    ['Verification status', profile.status],
    ['Record source', PASSPORT_SOURCE_LABELS[profile.source]],
    ['Ledger', profile.verification.ledger],
    ['Passport ID', profile.id],
    ['Public passport URL', profile.shareUrl],
  ];

  return (
    <section
      id="passport-publication"
      className="section-space scroll-mt-24 border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="passport-publication-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="passport-publication-heading"
          kicker="On the Record"
          title="Publication Date"
          description={`${profile.id} was published on ${profile.issued} and has been part of the public record since.`}
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-[.95fr_1.05fr]">
          <article className="flex flex-col rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid size-12 flex-none place-items-center rounded-full bg-[#f4ece2] text-[#800020]">
                <Calendar aria-hidden="true" className="size-5" />
              </span>
              <div>
                <p className="eyebrow">Published</p>
                <p className="text-sm text-stone-500">
                  {profile.collection.name}
                </p>
              </div>
            </div>

            <p className="mt-6 font-display text-5xl leading-tight text-stone-900 sm:text-6xl">
              {profile.issued}
            </p>
            <p className="mt-4 text-sm leading-7 text-stone-600">
              The date the passport was sealed and made public under{' '}
              {profile.house.name}. Earlier registration and verification
              entries are recorded in the attribution history below.
            </p>

            <div className="mt-auto flex flex-wrap gap-3 pt-8">
              <a href="#passport-history" className="cta-primary">
                View Attribution History
              </a>
              <a href={profile.verifyHref} className="cta-secondary">
                Verify Passport
              </a>
            </div>
          </article>

          <aside className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
            <p className="eyebrow">Publication Record</p>
            <h3 className="editorial-heading mt-2 text-3xl leading-tight">
              Details of the release
            </h3>
            <dl className="mt-6 grid gap-3 text-sm">
              {facts.map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-start justify-between gap-4 border-b border-stone-100 pb-3 last:border-b-0 last:pb-0"
                >
                  <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                    {label}
                  </dt>
                  <dd className="max-w-[62%] break-all text-right font-medium text-stone-800">
                    {label === 'Passport ID' ||
                    label === 'Public passport URL' ? (
                      <span className="font-mono text-xs">{value}</span>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <a href="#passport-share" className="section-link mt-6">
              Share this passport
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}

/** 15: Attribution history. */
export function PassportHistorySection({
  profile,
}: {
  profile: PassportProfile;
}) {
  return (
    <section
      id="passport-history"
      className="section-space scroll-mt-24"
      aria-labelledby="passport-history-heading"
    >
      <SectionHeading
        headingId="passport-history-heading"
        kicker="How the Record Was Built"
        title="Attribution History"
        description={`The dated trail behind ${profile.id}, from registration at production through to publication of ${profile.piece}.`}
        action={
          <SectionLink href={profile.reportHref}>Report an Issue</SectionLink>
        }
      />

      <ol className="mt-8 grid gap-4">
        {profile.attributionHistory.map((event, index) => (
          <li
            key={`${event.stage}-${event.date}`}
            className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-[.35fr_1.65fr]">
              <div>
                <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[.14em] text-[#800020]">
                  <Clock aria-hidden="true" className="size-4" />
                  {event.date}
                </p>
                <p className="mt-2 text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                  Stage {String(index + 1).padStart(2, '0')} · {event.stage}
                </p>
              </div>
              <div>
                <h3 className="font-display text-2xl leading-snug">
                  {event.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-stone-600">
                  {event.description}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
