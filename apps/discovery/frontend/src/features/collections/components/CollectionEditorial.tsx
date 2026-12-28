import { ArrowRight, ArrowUpRight, BadgeCheck } from 'lucide-react';

import {
  ARCHIVE_COLLECTIONS,
  COLLABORATIVE_COLLECTIONS,
  INDEPENDENT_DESIGNER_COLLECTIONS,
  formatCollectionHouse,
} from '../../../data/collections';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';

/** 13 — Independent designer collections. */
export function IndependentDesignerCollectionsSection() {
  return (
    <section
      className="dark-feature"
      aria-labelledby="independent-designer-collections-heading"
    >
      <div className="mx-auto max-w-6xl py-16 sm:py-20">
        <SectionHeading
          headingId="independent-designer-collections-heading"
          kicker="Studios of Their Own"
          title="Independent Designer Collections"
          description="Collections from independent designers building their own houses — smaller in scale, uncompromising in craft and close to a singular creative vision."
          tone="dark"
          action={
            <SectionLink href="/designers" tone="dark">
              Meet Independent Designers
            </SectionLink>
          }
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {INDEPENDENT_DESIGNER_COLLECTIONS.map((collection) => (
            <a
              key={collection.slug}
              href={`/collections/${collection.slug}`}
              className="emerging-card group"
            >
              <span
                className={`grid size-14 flex-none place-items-center rounded-full bg-gradient-to-br font-display text-xl text-white ${collection.tone}`}
              >
                {collection.mark}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1.5 font-display text-2xl text-white">
                  <span className="truncate">{collection.name}</span>
                  {collection.verified ? (
                    <BadgeCheck
                      aria-hidden="true"
                      className="size-4 shrink-0 fill-[#e2c992] text-[#1c1c1c]"
                    />
                  ) : null}
                </span>
                <span className="mt-0.5 block text-xs text-white/55">
                  {collection.category} · {formatCollectionHouse(collection)} ·{' '}
                  {collection.season}
                </span>
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 shrink-0 text-white/55 transition group-hover:text-[#c6a76d]"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 14 — Brand × designer collaborative collections. */
export function CollaborativeCollectionsSection() {
  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="collaborative-collections-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="collaborative-collections-heading"
          kicker="Made Together"
          title="Brand × Designer Collaborative Collections"
          description="See what happens when a brand and a designer build a collection with a shared point of view — from limited capsules to full seasonal partnerships."
          action={
            <SectionLink href="/collaborations">
              Explore Collaborations
            </SectionLink>
          }
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {COLLABORATIVE_COLLECTIONS.map((collection) => (
            <a
              key={collection.slug}
              href={`/collections/${collection.slug}`}
              className="collab-panel group block overflow-hidden rounded-[1.75rem] p-8 text-white"
            >
              <span aria-hidden="true" className="collab-orb collab-orb-one" />
              <span aria-hidden="true" className="collab-orb collab-orb-two" />
              <span className="relative z-10 block">
                <span className="flex items-center justify-between gap-3">
                  <span className="text-[.62rem] uppercase tracking-[.18em] text-[#e2c992]">
                    {collection.year} · Brand × Designer
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 text-white/60 transition group-hover:text-[#e2c992]"
                  />
                </span>
                <span className="mt-4 block font-display text-3xl leading-tight">
                  {collection.name}
                </span>
                <span className="mt-3 block text-sm leading-6 text-white/70">
                  {collection.description}
                </span>
                <span className="mt-6 grid grid-cols-2 gap-4 border-t border-white/15 pt-4 text-[.62rem] uppercase tracking-[.16em] text-white/45">
                  <span>
                    Brand
                    <span className="mt-1 block normal-case tracking-normal text-white">
                      {collection.house}
                    </span>
                  </span>
                  <span>
                    Designer
                    <span className="mt-1 block normal-case tracking-normal text-white">
                      {collection.collaborator ?? 'Independent designer'}
                    </span>
                  </span>
                </span>
                <span className="mt-5 inline-flex items-center gap-1 text-[.66rem] font-semibold uppercase tracking-[.14em] text-[#e2c992]">
                  View collection
                  <ArrowRight
                    aria-hidden="true"
                    className="size-3.5 transition group-hover:translate-x-0.5"
                  />
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 15 — Collection archive. */
export function CollectionArchiveSection() {
  return (
    <section
      className="section-space"
      aria-labelledby="collection-archive-heading"
    >
      <SectionHeading
        headingId="collection-archive-heading"
        kicker="From the Archive"
        title="Collection Archive"
        description="Past chapters and atelier studies kept in the public record — early work, retired collections and debut studies that shaped what came after."
        action={
          <SectionLink href="#all-collections">
            Browse All Collections
          </SectionLink>
        }
      />

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {ARCHIVE_COLLECTIONS.map((collection) => (
          <a
            key={collection.slug}
            href={`/collections/${collection.slug}`}
            className="group flex flex-col gap-5 rounded-2xl border border-stone-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-lg sm:flex-row"
          >
            <span className="flex w-24 flex-none flex-col justify-between rounded-xl bg-[#f4ece2] p-4">
              <span className="font-display text-3xl text-stone-900">
                {collection.year}
              </span>
              <span className="mt-4 text-[.6rem] font-semibold uppercase tracking-[.16em] text-[#800020]">
                Archive
              </span>
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-start justify-between gap-3">
                <span className="font-display text-2xl">{collection.name}</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="mt-1.5 size-4 shrink-0 text-stone-400 transition group-hover:text-[#800020]"
                />
              </span>
              <span className="mt-1 block text-sm text-stone-500">
                {formatCollectionHouse(collection)} · {collection.season}
              </span>
              <span className="mt-2 block text-sm leading-6 text-stone-600">
                {collection.description}
              </span>
              <span className="mt-3 block text-[.64rem] uppercase tracking-[.14em] text-stone-400">
                {collection.lookCount} looks
              </span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
