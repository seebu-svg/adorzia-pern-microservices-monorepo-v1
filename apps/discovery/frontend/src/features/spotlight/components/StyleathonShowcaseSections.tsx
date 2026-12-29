import { BadgeCheck, Trophy } from 'lucide-react';

import { formatDesignerPlace } from '../../../data/designers';
import {
  FINALIST_SHOWCASE,
  WINNER_PROFILES,
  WINNING_CREATIONS,
} from '../../../data/styleathonShowcase';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';

/** 04: Finalist Showcase. */
export function FinalistShowcaseSection() {
  return (
    <section
      id="finalist-showcase"
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="finalist-showcase-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="finalist-showcase-heading"
          kicker="Shortlisted & Celebrated"
          title="Finalist Showcase"
          description="The shortlisted entries that came close: work honoured by the judging panels for craft, clarity and a distinct point of view."
          action={
            <SectionLink href="/collections">Browse Collections</SectionLink>
          }
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {FINALIST_SHOWCASE.map((finalist) => (
            <article
              key={finalist.slug}
              className="person-card flex flex-col overflow-hidden rounded-[1.5rem] border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-xl"
            >
              <div
                className={`relative flex h-32 items-end bg-gradient-to-br p-5 ${finalist.tone}`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-0 font-display text-8xl leading-none text-white/20"
                >
                  {finalist.mark}
                </span>
                <span className="grid size-14 flex-none place-items-center rounded-2xl border border-white/25 bg-black/20 font-display text-lg text-white backdrop-blur-sm">
                  {finalist.mark}
                </span>
                <span className="ml-auto rounded-full bg-black/25 px-3 py-1 text-[.58rem] font-semibold uppercase tracking-[.14em] text-white backdrop-blur-sm">
                  {finalist.placement} · {finalist.year}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="inline-flex items-center gap-1.5 text-[.62rem] font-semibold uppercase tracking-[.16em] text-[#800020]">
                  {finalist.challenge}
                </p>
                <h3 className="mt-2 font-display text-2xl leading-snug">
                  {finalist.project}
                </h3>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-stone-600">
                  <a
                    href={finalist.profileHref}
                    className="font-medium hover:text-[#800020]"
                  >
                    {finalist.name}
                  </a>
                  {finalist.verified ? (
                    <BadgeCheck
                      aria-hidden="true"
                      className="size-4 shrink-0 fill-[#800020] text-white"
                    />
                  ) : null}
                </p>
                <p className="mt-0.5 text-xs text-stone-500">
                  {finalist.specialisation} · {finalist.city},{' '}
                  {finalist.country}
                </p>
                <p className="mt-4 flex-1 text-sm leading-6 text-stone-600">
                  {finalist.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-5">
                  <a className="section-link" href={finalist.profileHref}>
                    View Profile
                  </a>
                  <a className="section-link" href={finalist.workHref}>
                    {finalist.workLabel}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 05: Winning Creations. */
export function WinningCreationsSection() {
  return (
    <section
      id="winning-creations"
      className="section-space"
      aria-labelledby="winning-creations-heading"
    >
      <SectionHeading
        headingId="winning-creations-heading"
        kicker="Work That Took the Honour"
        title="Winning Creations"
        description="Individual pieces that earned top honours across Styleathon and Spotlight, each one carrying a verified design passport."
        action={
          <SectionLink href="/collections">Explore Collections</SectionLink>
        }
      />

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {WINNING_CREATIONS.map((creation, index) => (
          <a
            key={creation.slug}
            href={creation.href}
            className="collection-card group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-xl"
          >
            <div
              className={`collection-art relative bg-gradient-to-br ${creation.tone}`}
            >
              <span className="collection-shape" />
              <span
                aria-hidden="true"
                className="absolute inset-0 grid place-items-center font-display text-5xl text-white/65"
              >
                {creation.mark}
              </span>
              <span className="absolute left-4 top-4 z-[2] inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] text-white backdrop-blur-sm">
                <Trophy aria-hidden="true" className="size-3.5" />
                {creation.placement}
              </span>
              <span className="collection-number">
                {String(index + 1).padStart(2, '0')} /{' '}
                {String(WINNING_CREATIONS.length).padStart(2, '0')}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <p className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-[#800020]">
                {creation.challenge} · {creation.year}
              </p>
              <p className="mt-1 text-[.6rem] uppercase tracking-[.14em] text-stone-400">
                {creation.project}
              </p>
              <h3 className="mt-2 font-display text-2xl leading-snug">
                {creation.name}
              </h3>
              <p className="mt-1 text-sm text-stone-500">
                By {creation.designerName} · {creation.collectionName}
              </p>
              <p className="mt-3 text-sm leading-6 text-stone-600">
                {creation.description}
              </p>
              <p className="mt-4 border-l-2 border-[#c6a76d] pl-3 text-sm italic leading-6 text-stone-600">
                {creation.citation}
              </p>
              <p className="mt-3 text-xs text-stone-500">
                {creation.type} · {creation.edition} · {creation.season}
              </p>
              <p className="mt-1 text-xs text-stone-500">
                {creation.materials}
              </p>

              <div className="mt-auto flex items-center justify-between gap-3 border-t border-stone-100 pt-4">
                <span className="text-[.58rem] uppercase tracking-[.14em] text-stone-400">
                  {creation.passportId}
                </span>
                <span className="inline-flex items-center gap-1 text-[.64rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                  View Piece
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

/** 06: Winner Profiles. */
export function WinnerProfilesSection() {
  return (
    <section
      id="winner-profiles"
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="winner-profiles-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="winner-profiles-heading"
          kicker="Meet the Winners"
          title="Winner Profiles"
          description="The designers behind the winning entries: their practice, their prize and the work that earned the judges’ attention."
          action={
            <SectionLink href="/designers">Explore Designers</SectionLink>
          }
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {WINNER_PROFILES.map((winner) => (
            <article
              key={winner.id}
              className="person-card flex flex-col overflow-hidden rounded-[1.5rem] border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-xl"
            >
              <div
                className={`relative flex h-44 items-end bg-gradient-to-br p-5 ${winner.designer.tone}`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-0 font-display text-8xl leading-none text-white/20"
                >
                  {winner.designer.mark}
                </span>
                <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3 py-1 text-[.58rem] font-semibold uppercase tracking-[.14em] text-white backdrop-blur-sm">
                  <Trophy aria-hidden="true" className="size-3.5" />
                  {winner.placement}
                </span>
                <span className="absolute right-5 top-5 rounded-full bg-black/25 px-3 py-1 text-[.58rem] font-semibold uppercase tracking-[.14em] text-white backdrop-blur-sm">
                  {winner.year}
                </span>
                <span className="grid size-14 flex-none place-items-center rounded-2xl border border-white/25 bg-black/20 font-display text-lg text-white backdrop-blur-sm">
                  {winner.designer.mark}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-[#800020]">
                  {winner.competition} · {winner.challenge}
                </p>
                <h3 className="mt-2 flex items-center gap-1.5 font-display text-2xl leading-snug">
                  <a
                    href={winner.profileHref}
                    className="truncate hover:text-[#800020]"
                  >
                    {winner.designer.name}
                  </a>
                  {winner.designer.verified ? (
                    <BadgeCheck
                      aria-hidden="true"
                      className="size-4 shrink-0 fill-[#800020] text-white"
                    />
                  ) : null}
                </h3>
                <p className="mt-1 text-sm text-stone-500">
                  {winner.designer.specialisation} ·{' '}
                  {formatDesignerPlace(winner.designer)}
                </p>
                <p className="mt-3 text-[.6rem] uppercase tracking-[.14em] text-stone-400">
                  Winning project · {winner.projectTitle}
                </p>
                <blockquote className="mt-4 border-l-2 border-[#c6a76d] pl-4 text-sm italic leading-6 text-stone-600">
                  {winner.quote}
                </blockquote>
                <p className="mt-4 text-sm leading-7 text-stone-600">
                  {winner.description}
                </p>
                <p className="mt-4 text-[.64rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                  {winner.prize}
                </p>

                <div className="mt-auto pt-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-5">
                    <a className="section-link" href={winner.profileHref}>
                      View Winner Profile
                    </a>
                    {winner.collectionHref && winner.collectionName ? (
                      <a className="section-link" href={winner.collectionHref}>
                        Explore {winner.collectionName}
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
