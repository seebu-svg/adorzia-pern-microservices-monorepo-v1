import { Award, BadgeCheck } from 'lucide-react';

import {
  RECOGNITION_ARCHIVE,
  RECOGNIZED_COLLECTIONS,
  RECOGNIZED_DESIGNERS,
} from '../../../data/awardsRecognition';
import { formatDesignerPlace } from '../../../data/designers';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';

/** 04: Recognized Collections. */
export function RecognizedCollectionsSection() {
  return (
    <section
      id="recognized-collections"
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="recognized-collections-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="recognized-collections-heading"
          kicker="Work Honoured This Season"
          title="Recognized Collections"
          description="Collections that earned honours for craft, clarity of idea and the strength of every look, from couture chapters to craft-led capsules."
          action={
            <SectionLink href="/collections">
              Browse All Collections
            </SectionLink>
          }
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {RECOGNIZED_COLLECTIONS.map((collection, index) => (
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
                  {String(RECOGNIZED_COLLECTIONS.length).padStart(2, '0')}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-[#800020]">
                  {collection.category} · {collection.season}
                </p>
                <h3 className="mt-2 font-display text-2xl">
                  {collection.name}
                </h3>
                <p className="mt-1 text-sm text-stone-500">
                  By {collection.house}
                </p>
                <p className="mt-3 text-sm leading-6 text-stone-600">
                  {collection.description}
                </p>
                <p className="mt-4 border-l-2 border-[#c6a76d] pl-3 text-sm italic leading-6 text-stone-600">
                  {collection.citation}
                </p>
                <div className="mt-auto flex items-center justify-between gap-3 border-t border-stone-100 pt-4">
                  <span className="text-[.6rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                    {collection.award}
                  </span>
                  <span className="text-[.64rem] uppercase tracking-[.14em] text-stone-400">
                    {collection.lookCount}{' '}
                    {collection.lookCount === 1 ? 'look' : 'looks'}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 05: Recognized Designers. */
export function RecognizedDesignersSection() {
  return (
    <section
      id="recognized-designers"
      className="section-space"
      aria-labelledby="recognized-designers-heading"
    >
      <SectionHeading
        headingId="recognized-designers-heading"
        kicker="Careers Marked by Craft"
        title="Recognized Designers"
        description="Designers whose practices have gathered honours across Adorzia and the wider industry: a record of consistent, considered work."
        action={<SectionLink href="/designers">Meet All Designers</SectionLink>}
      />

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {RECOGNIZED_DESIGNERS.map((recognized) => (
          <article
            key={recognized.designer.slug}
            className="flex flex-col rounded-[1.5rem] border border-stone-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-lg sm:p-7"
          >
            <div className="flex items-start gap-4">
              <span
                className={`grid size-16 flex-none place-items-center rounded-2xl bg-gradient-to-br font-display text-xl text-white ${recognized.designer.tone}`}
              >
                {recognized.designer.mark}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="flex items-center gap-1.5 font-display text-2xl leading-snug">
                  <a
                    href={recognized.profileHref}
                    className="truncate hover:text-[#800020]"
                  >
                    {recognized.designer.name}
                  </a>
                  {recognized.designer.verified ? (
                    <BadgeCheck
                      aria-hidden="true"
                      className="size-4 shrink-0 fill-[#800020] text-white"
                    />
                  ) : null}
                </h3>
                <p className="mt-1 text-sm text-stone-500">
                  {recognized.designer.specialisation} ·{' '}
                  {formatDesignerPlace(recognized.designer)}
                </p>
                <p className="mt-1.5 text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                  {recognized.headline}
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-7 text-stone-600">
              {recognized.citation}
            </p>

            <div className="mt-5">
              <p className="text-[.6rem] font-semibold uppercase tracking-[.18em] text-stone-400">
                Recognised honours
              </p>
              <ul className="mt-2.5 space-y-2.5">
                {recognized.honours.map((honour) => (
                  <li
                    key={`${honour.year}-${honour.title}-${honour.organisation}`}
                    className="flex items-start justify-between gap-3 border-b border-stone-100 pb-2.5 last:border-b-0 last:pb-0"
                  >
                    <span className="min-w-0">
                      <span className="block text-sm font-medium leading-5 text-stone-800">
                        {honour.title}
                      </span>
                      <span className="block text-xs text-stone-500">
                        {honour.organisation}
                      </span>
                    </span>
                    <span className="flex-none rounded-full bg-[#f8f5ef] px-2.5 py-1 text-[.58rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                      {honour.year}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-auto pt-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-5">
                <a className="section-link" href={recognized.collectionHref}>
                  Explore {recognized.collectionName}
                </a>
                <a className="section-link" href={recognized.profileHref}>
                  View Profile
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/** 06: Recognition Archive. */
export function RecognitionArchiveSection() {
  const years = Array.from(
    new Set(RECOGNITION_ARCHIVE.map((entry) => entry.year)),
  );

  return (
    <section
      id="recognition-archive"
      className="section-space"
      aria-labelledby="recognition-archive-heading"
    >
      <div className="styleathon-panel relative overflow-hidden rounded-[2rem] p-8 text-white sm:p-12 lg:p-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 size-[30rem] rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 left-1/4 size-[26rem] rounded-full bg-[#800020]/25 blur-3xl"
        />

        <div className="relative z-10">
          <SectionHeading
            headingId="recognition-archive-heading"
            kicker="A Record of Recognition"
            title="Recognition Archive"
            description="Every honour recorded across the Adorzia community, grouped by year, from Spotlight honours to industry citations and Styleathon wins."
            tone="dark"
            action={
              <SectionLink href="/spotlight" tone="dark">
                Back to Spotlight
              </SectionLink>
            }
          />

          <div className="mt-10 space-y-10">
            {years.map((year) => {
              const entries = RECOGNITION_ARCHIVE.filter(
                (entry) => entry.year === year,
              );

              return (
                <div key={year}>
                  <div className="flex items-center gap-4">
                    <h3 className="font-display text-3xl text-[#e2c992]">
                      {year}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 bg-white/10"
                    />
                    <span className="text-[.62rem] uppercase tracking-[.16em] text-white/45">
                      {entries.length}{' '}
                      {entries.length === 1 ? 'honour' : 'honours'}
                    </span>
                  </div>

                  <ul className="mt-4 grid gap-3 lg:grid-cols-2">
                    {entries.map((entry) => (
                      <li key={entry.id}>
                        <a
                          href={entry.href}
                          className="group flex items-start justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition duration-300 hover:border-[#c6a76d]/70 hover:bg-white/10"
                        >
                          <span className="min-w-0">
                            <span className="flex flex-wrap items-center gap-2">
                              <span className="rounded-full border border-white/15 px-2.5 py-1 text-[.56rem] uppercase tracking-[.14em] text-white/60">
                                {entry.category}
                              </span>
                              <span className="text-[.6rem] uppercase tracking-[.14em] text-[#e2c992]">
                                {entry.organisation}
                              </span>
                            </span>
                            <span className="mt-2 block font-display text-xl leading-snug text-white">
                              {entry.title}
                            </span>
                            <span className="mt-1 block text-sm text-white/55">
                              {entry.recipient}
                            </span>
                            <span className="mt-2 block text-xs leading-5 text-white/45">
                              {entry.description}
                            </span>
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
