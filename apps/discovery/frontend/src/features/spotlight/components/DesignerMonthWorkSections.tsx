import { Award, BadgeCheck } from 'lucide-react';

import {
  CREATIVE_ACHIEVEMENTS,
  DESIGNER_PORTRAIT,
  FEATURED_DESIGNER_COLLECTIONS,
  SIGNATURE_CREATIONS,
} from '../../../data/designerOfTheMonth';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';

/** 04: Signature Creations. */
export function SignatureCreationsSection() {
  const designer = DESIGNER_PORTRAIT.designer;

  return (
    <section
      id="signature-creations"
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="signature-creations-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="signature-creations-heading"
          kicker="Defining Pieces"
          title="Signature Creations"
          description={`Individual pieces that distil ${designer.name}’s signature: hand finishes, considered cloth and silhouettes made to be remembered.`}
          action={
            <SectionLink href="/collections">Explore Collections</SectionLink>
          }
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SIGNATURE_CREATIONS.map((creation, index) => (
            <a
              key={creation.slug}
              href={creation.href}
              className="collection-card group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-xl"
            >
              <div
                className={`collection-art relative bg-gradient-to-br ${creation.tone}`}
              >
                <span className="collection-shape" />
                <span className="absolute left-4 top-4 z-[2] rounded-full bg-black/25 px-3 py-1 text-[.58rem] uppercase tracking-[.14em] text-white backdrop-blur-sm">
                  {creation.edition}
                </span>
                <span className="collection-number">
                  {String(index + 1).padStart(2, '0')} /{' '}
                  {String(SIGNATURE_CREATIONS.length).padStart(2, '0')}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-[#800020]">
                  {creation.type} · {creation.season}
                </p>
                <h3 className="mt-2 font-display text-2xl">{creation.name}</h3>
                <p className="mt-1 text-sm text-stone-500">
                  {creation.collectionName}
                </p>
                <p className="mt-3 text-sm leading-6 text-stone-600">
                  {creation.description}
                </p>
                <p className="mt-3 text-xs leading-5 text-stone-500">
                  {creation.materials}
                </p>
                <div className="mt-auto flex items-center justify-between gap-3 border-t border-stone-100 pt-4">
                  <span className="font-mono text-[.62rem] tracking-[.06em] text-stone-400">
                    {creation.passportId}
                  </span>
                  <span className="text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                    View Piece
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

/** 05: Featured Collections. */
export function FeaturedCollectionsSection() {
  const designer = DESIGNER_PORTRAIT.designer;

  return (
    <section
      id="featured-collections"
      className="section-space"
      aria-labelledby="featured-collections-heading"
    >
      <SectionHeading
        headingId="featured-collections-heading"
        kicker="Spotlight Collections"
        title="Featured Collections"
        description={`The collections that define ${designer.name}’s couture chapter, from the debut archive to the current release and a collaborative capsule.`}
        action={
          <SectionLink href="/collections">Browse All Collections</SectionLink>
        }
      />

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURED_DESIGNER_COLLECTIONS.map((collection, index) => (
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
                {String(FEATURED_DESIGNER_COLLECTIONS.length).padStart(2, '0')}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <p className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-[#800020]">
                {collection.category} · {collection.season}
              </p>
              <h3 className="mt-2 font-display text-2xl">{collection.name}</h3>
              <p className="mt-1 text-sm text-stone-500">
                {collection.lookCount} looks · {collection.year}
              </p>
              <p className="mt-3 text-sm leading-6 text-stone-600">
                {collection.description}
              </p>
              <p className="mt-4 border-l-2 border-[#c6a76d] pl-3 text-sm italic leading-6 text-stone-600">
                {collection.citation}
              </p>
              <div className="mt-auto border-t border-stone-100 pt-4">
                {collection.verified ? (
                  <span className="inline-flex items-center gap-1.5 text-[.6rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                    <BadgeCheck aria-hidden="true" className="size-3.5" />
                    Verified collection
                  </span>
                ) : (
                  <span className="text-[.6rem] uppercase tracking-[.14em] text-stone-400">
                    In review
                  </span>
                )}
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

/** 06: Creative Achievements. */
export function CreativeAchievementsSection() {
  const designer = DESIGNER_PORTRAIT.designer;

  return (
    <section
      id="creative-achievements"
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="creative-achievements-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="creative-achievements-heading"
          kicker="Honours & Milestones"
          title="Creative Achievements"
          description={`Awards, citations and attribution milestones that mark ${designer.name}’s contribution to fashion this season and beyond.`}
          action={
            <SectionLink href="/design-passport">
              Explore Design Passports
            </SectionLink>
          }
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {CREATIVE_ACHIEVEMENTS.map((achievement) => (
            <article
              key={achievement.id}
              className="flex flex-col rounded-[1.5rem] border border-stone-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-lg sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-display text-3xl leading-none text-[#800020]">
                  {achievement.year}
                </span>
                <span className="rounded-full border border-[#c6a76d]/50 bg-[#f8f5ef] px-2.5 py-1 text-[.58rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                  {achievement.category}
                </span>
              </div>

              <p className="mt-5 text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                {achievement.organisation}
              </p>
              <h3 className="mt-1 font-display text-2xl leading-snug">
                {achievement.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-stone-600">
                {achievement.description}
              </p>

              <div className="mt-auto border-t border-stone-100 pt-5">
                <a className="section-link" href={achievement.href}>
                  {achievement.ctaLabel}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
