import { Award, Layers } from 'lucide-react';

import {
  FEATURED_CREATIVE_ACHIEVEMENTS,
  INDUSTRY_RECOGNITION,
  OUTSTANDING_COLLECTIONS,
} from '../../../data/spotlight';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';

/** 04: Featured Creative Achievements. */
export function FeaturedCreativeAchievementsSection() {
  return (
    <section
      id="featured-creative-achievements"
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="featured-creative-achievements-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="featured-creative-achievements-heading"
          kicker="Milestones Worth Marking"
          title="Featured Creative Achievements"
          description="The moments, collections and attribution milestones that moved fashion forward this season, each one a marker of craft recognised."
          action={<SectionLink href="/editorial">Read the Journal</SectionLink>}
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {FEATURED_CREATIVE_ACHIEVEMENTS.map((achievement) => (
            <a
              key={achievement.id}
              href={achievement.href}
              className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-xl"
            >
              <div
                className={`relative flex h-36 items-end bg-gradient-to-br p-5 ${achievement.tone}`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-0 font-display text-8xl leading-none text-white/25"
                >
                  {achievement.mark}
                </span>
                <span className="relative z-[1] inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] text-white backdrop-blur-sm">
                  {achievement.type}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[.6rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                    {achievement.dateLabel}
                  </span>
                  <span className="rounded-full border border-[#c6a76d]/50 bg-[#f8f5ef] px-2.5 py-1 text-[.58rem] uppercase tracking-[.14em] text-[#800020]">
                    {achievement.metric}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl leading-snug">
                  {achievement.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-stone-600">
                  {achievement.description}
                </p>
                <div className="mt-auto flex items-center justify-between border-t border-stone-100 pt-4 text-[.64rem] uppercase tracking-[.14em] text-stone-500">
                  <span>By {achievement.designer}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 05: Outstanding Collections. */
export function OutstandingCollectionsSection() {
  return (
    <section
      id="outstanding-collections"
      className="section-space"
      aria-labelledby="outstanding-collections-heading"
    >
      <SectionHeading
        headingId="outstanding-collections-heading"
        kicker="Selected This Season"
        title="Outstanding Collections"
        description="The collections defining the current Spotlight conversation: honoured for craft, clarity of idea and the strength of every look."
        action={
          <SectionLink href="/collections">Browse All Collections</SectionLink>
        }
      />

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {OUTSTANDING_COLLECTIONS.map((collection, index) => (
          <a
            key={collection.slug}
            href={collection.href}
            className="collection-card group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-xl"
          >
            <div
              className={`collection-art relative bg-gradient-to-br ${collection.tone}`}
            >
              <span className="collection-shape" />
              <span
                aria-hidden="true"
                className="absolute inset-0 grid place-items-center font-display text-5xl text-white/65"
              >
                {collection.mark}
              </span>
              <span className="absolute left-4 top-4 z-[2] inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] text-white backdrop-blur-sm">
                <Award aria-hidden="true" className="size-3.5" />
                {collection.honour}
              </span>
              <span className="collection-number">
                {String(index + 1).padStart(2, '0')} /{' '}
                {String(OUTSTANDING_COLLECTIONS.length).padStart(2, '0')}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <p className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-[#800020]">
                {collection.category} · {collection.season}
              </p>
              <h3 className="mt-2 font-display text-2xl">{collection.name}</h3>
              <p className="mt-1 text-sm text-stone-500">
                By {collection.house}
              </p>
              <p className="mt-3 text-sm leading-6 text-stone-600">
                {collection.description}
              </p>
              <p className="mt-4 border-l-2 border-[#c6a76d] pl-3 text-sm italic leading-6 text-stone-600">
                {collection.citation}
              </p>
              <div className="mt-auto flex items-center justify-between border-t border-stone-100 pt-4 text-[.64rem] uppercase tracking-[.14em] text-stone-400">
                <span>
                  {collection.lookCount}{' '}
                  {collection.lookCount === 1 ? 'look' : 'looks'}
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

/** 06: Industry Recognition. */
export function IndustryRecognitionSection() {
  return (
    <section
      id="industry-recognition"
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="industry-recognition-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="industry-recognition-heading"
          kicker="Honoured Beyond Adorzia"
          title="Industry Recognition"
          description="Recognition earned across councils, publications, research labs and craft institutions: a record of Adorzia designers making their mark."
          action={
            <SectionLink href="/spotlight/awards">
              Explore Awards &amp; Recognition
            </SectionLink>
          }
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {INDUSTRY_RECOGNITION.map((recognition) => (
            <article
              key={recognition.id}
              className="flex flex-col rounded-[1.5rem] border border-stone-200 bg-white p-6 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="grid size-14 flex-none place-items-center rounded-2xl bg-gradient-to-br from-[#3a2b2d] via-[#7b5a55] to-[#c6a76d] font-display text-xl text-white">
                  {recognition.monogram}
                </span>
                <div className="flex flex-wrap justify-end gap-2">
                  <span className="rounded-full border border-stone-200 px-2.5 py-1 text-[.58rem] uppercase tracking-[.14em] text-stone-500">
                    {recognition.category}
                  </span>
                  <span className="rounded-full bg-[#f8f5ef] px-2.5 py-1 text-[.58rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                    {recognition.year}
                  </span>
                </div>
              </div>

              <p className="mt-5 text-[.62rem] font-semibold uppercase tracking-[.16em] text-[#800020]">
                {recognition.organisation}
              </p>
              <h3 className="mt-1 font-display text-2xl leading-snug">
                {recognition.programme}
              </h3>
              <p className="mt-3 text-sm leading-7 text-stone-600">
                {recognition.description}
              </p>

              <div className="mt-auto flex items-center justify-between gap-4 border-t border-stone-100 pt-5">
                <div>
                  <p className="text-[.58rem] uppercase tracking-[.16em] text-stone-400">
                    Recipient
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 font-display text-xl">
                    <Layers
                      aria-hidden="true"
                      className="size-4 text-[#c6a76d]"
                    />
                    {recognition.recipient}
                  </p>
                </div>
                <a
                  href={recognition.recipientHref}
                  className="section-link shrink-0"
                >
                  View Profile
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8">
          <SectionLink href="/designers">Explore Designers</SectionLink>
        </div>
      </div>
    </section>
  );
}
