import { ArrowRight, ArrowUpRight, BadgeCheck, Play } from 'lucide-react';

import type { CollectionProfile } from '../../../../data/collectionProfiles';
import {
  SectionHeading,
  SectionLink,
} from '../../../landing/components/SectionHeading';

/** 10 — Digital design passports. */
export function CollectionPassportsSection({
  profile,
}: {
  profile: CollectionProfile;
}) {
  return (
    <section
      className="dark-feature"
      aria-labelledby="collection-passports-heading"
    >
      <div className="mx-auto max-w-6xl py-16 sm:py-20">
        <SectionHeading
          tone="dark"
          headingId="collection-passports-heading"
          kicker="Creative Attribution"
          title="Digital Design Passports"
          description={`Every verified ${profile.name} piece carries a Digital Design Passport recording its origin, materials and creative contributors.`}
          action={
            <SectionLink tone="dark" href="/design-passport">
              Explore Digital Design Passports
            </SectionLink>
          }
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {profile.passports.map((passport) => (
            <article key={passport.id} className="passport-card rounded-2xl">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-logo text-xl tracking-[.18em] text-stone-900">
                    ADORZIA
                  </p>
                  <p className="mt-1 text-[.6rem] uppercase tracking-[.18em] text-stone-500">
                    Digital Design Passport
                  </p>
                </div>
                <BadgeCheck
                  aria-hidden="true"
                  className="size-5 fill-[#800020] text-white"
                />
              </div>
              <p className="mt-8 font-display text-3xl leading-tight text-stone-900">
                {passport.piece}
              </p>
              <p className="mt-1 text-sm text-stone-500">
                {passport.collection}
              </p>
              <dl className="mt-6 grid gap-2 text-xs text-stone-500">
                <div className="flex justify-between gap-3">
                  <dt className="uppercase tracking-[.14em]">Passport</dt>
                  <dd>
                    <a
                      href={`/design-passport/${passport.id}`}
                      className="font-mono text-stone-800 underline-offset-4 transition hover:text-[#800020] hover:underline"
                    >
                      {passport.id}
                    </a>
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="uppercase tracking-[.14em]">Issued</dt>
                  <dd className="text-stone-800">{passport.issued}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="uppercase tracking-[.14em]">Status</dt>
                  <dd className="font-semibold text-[#800020]">
                    {passport.status}
                  </dd>
                </div>
              </dl>
              <a href="/verify" className="section-link mt-6">
                Verify this Design
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
              <span className="passport-stamp" aria-hidden="true">
                ADZ
                <span>
                  {passport.status === 'Verified' ? 'Verified' : 'Review'}
                </span>
              </span>
            </article>
          ))}
        </div>

        <div className="mt-8">
          <a href="/verify" className="cta-outline">
            Verify a Design
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

/** 11 — Behind the scenes. */
export function CollectionBehindScenesSection({
  profile,
}: {
  profile: CollectionProfile;
}) {
  return (
    <section
      className="section-space"
      aria-labelledby="collection-behind-scenes-heading"
    >
      <SectionHeading
        headingId="collection-behind-scenes-heading"
        kicker="In the Studio"
        title="Behind the Scenes"
        description={`Sketches, toiles and quiet studio moments from the making of ${profile.name}.`}
      />

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {profile.behindScenes.map((entry) => (
          <article
            key={entry.title}
            className="overflow-hidden rounded-2xl border border-stone-200 bg-white"
          >
            <div
              className={`relative flex h-40 items-end bg-gradient-to-br p-4 ${entry.tone}`}
            >
              <span
                aria-hidden="true"
                className="absolute right-4 top-0 font-logo text-7xl leading-none text-white/15"
              >
                {profile.mark}
              </span>
              <span className="relative z-10 rounded-full bg-black/25 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] text-white backdrop-blur-sm">
                {entry.stage}
              </span>
            </div>
            <div className="p-5 sm:p-6">
              <p className="eyebrow">{entry.medium}</p>
              <h3 className="mt-2 font-display text-2xl leading-snug">
                {entry.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                {entry.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/** 12 — Collection fashion film. */
export function CollectionFilmSection({
  profile,
}: {
  profile: CollectionProfile;
}) {
  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="collection-film-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="collection-film-heading"
          kicker="On Screen"
          title="Collection Fashion Film"
          description={`Campaign and behind-the-scenes films that bring ${profile.name} to life in motion.`}
          action={
            <SectionLink href="/fashion-films">
              Explore Fashion Films
            </SectionLink>
          }
        />

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {profile.films.map((film, index) => (
            <article
              key={film.title}
              className="overflow-hidden rounded-2xl border border-stone-200 bg-white"
            >
              <div
                className={`relative flex h-48 items-end bg-gradient-to-br p-5 text-white ${profile.tone}`}
              >
                <span
                  aria-hidden="true"
                  className="absolute right-4 top-0 font-logo text-[8rem] leading-none text-white/10"
                >
                  {profile.mark}
                </span>
                <span className="relative z-10 grid size-12 place-items-center rounded-full bg-black/30 backdrop-blur-sm">
                  <Play aria-hidden="true" className="size-5 fill-white" />
                </span>
                <span className="absolute bottom-5 right-5 rounded-full bg-black/30 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] backdrop-blur-sm">
                  {film.category} · {film.duration}
                </span>
                <span className="absolute left-5 top-5 rounded-full bg-black/30 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] backdrop-blur-sm">
                  Film 0{index + 1}
                </span>
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="font-display text-2xl leading-snug">
                  {film.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  {film.description}
                </p>
                <a href="/fashion-films" className="section-link mt-5">
                  Watch on Adorzia
                  <ArrowRight aria-hidden="true" className="size-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 13 — Editorial features. */
export function CollectionEditorialSection({
  profile,
}: {
  profile: CollectionProfile;
}) {
  return (
    <section
      className="section-space"
      aria-labelledby="collection-editorial-heading"
    >
      <SectionHeading
        headingId="collection-editorial-heading"
        kicker="In Print & Online"
        title="Editorial Features"
        description={`Stories, interviews and lookbook features covering ${profile.name} and its makers.`}
        action={<SectionLink href="/editorial">Explore Editorial</SectionLink>}
      />

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {profile.editorial.map((entry) => (
          <a
            key={entry.slug}
            href={`/editorial/${entry.slug}`}
            className="group flex flex-col rounded-2xl border border-stone-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-lg"
          >
            <span className="flex items-center justify-between gap-3 text-[.6rem] font-semibold uppercase tracking-[.14em] text-stone-400">
              <span className="rounded-full bg-[#f4ece2] px-3 py-1 text-[#800020]">
                {entry.type}
              </span>
              {entry.date}
            </span>
            <h3 className="mt-4 font-display text-2xl leading-snug">
              {entry.title}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-6 text-stone-600">
              {entry.description}
            </p>
            <span className="mt-5 inline-flex items-center gap-1 text-[.64rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
              Read feature
              <ArrowUpRight
                aria-hidden="true"
                className="size-3.5 transition group-hover:translate-x-0.5"
              />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
