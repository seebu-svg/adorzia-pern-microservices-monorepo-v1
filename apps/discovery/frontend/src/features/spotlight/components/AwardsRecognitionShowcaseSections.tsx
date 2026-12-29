import { Award, BadgeCheck } from 'lucide-react';

import {
  AWARD_CATEGORIES,
  AWARD_RECIPIENTS,
  FEATURED_AWARDS,
} from '../../../data/awardsRecognition';
import { formatDesignerPlace } from '../../../data/designers';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';

/** 01: Featured Awards. */
export function FeaturedAwardsSection() {
  return (
    <section
      id="featured-awards"
      className="pt-6 sm:pt-8"
      aria-labelledby="featured-awards-heading"
    >
      <div className="spotlight-hero hero-panel relative overflow-hidden rounded-[2rem] p-6 text-white sm:p-8 lg:p-10">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 border border-[#e2c992]/15"
        />

        <div className="relative z-10">
          <SectionHeading
            headingId="featured-awards-heading"
            kicker="Honours of the Season"
            title="Featured Awards"
            description="The season’s highest honours: citations, prizes and fellowships recognising the designers and collections moving fashion forward."
            tone="dark"
            action={
              <SectionLink href="/spotlight" tone="dark">
                Back to Spotlight
              </SectionLink>
            }
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {FEATURED_AWARDS.map((award) => (
              <article
                key={award.id}
                className="flex flex-col rounded-[1.5rem] border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition duration-300 hover:border-[#c6a76d]/70 hover:bg-white/10 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`grid size-14 flex-none place-items-center rounded-2xl bg-gradient-to-br font-display text-lg text-white ${award.tone}`}
                  >
                    {award.monogram}
                  </span>
                  <div className="flex flex-wrap justify-end gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-2.5 py-1 text-[.58rem] uppercase tracking-[.14em] text-white/70">
                      <Award aria-hidden="true" className="size-3.5" />
                      {award.category}
                    </span>
                    <span className="rounded-full bg-white/10 px-2.5 py-1 text-[.58rem] font-semibold uppercase tracking-[.14em] text-[#e2c992]">
                      {award.year}
                    </span>
                  </div>
                </div>

                <p className="mt-5 text-[.62rem] font-semibold uppercase tracking-[.16em] text-[#e2c992]">
                  {award.organisation}
                </p>
                <h3 className="mt-1 font-display text-2xl leading-snug text-white">
                  {award.name}
                </h3>
                <p className="mt-3 text-sm leading-7 text-white/65">
                  {award.description}
                </p>
                <blockquote className="mt-4 border-l-2 border-[#c6a76d] pl-4 text-sm italic leading-6 text-white/70">
                  {award.citation}
                </blockquote>

                <div className="mt-auto pt-6">
                  <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                    <div>
                      <p className="text-[.58rem] uppercase tracking-[.16em] text-white/40">
                        {award.scope}
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 font-display text-xl text-white">
                        {award.recipient}
                      </p>
                    </div>
                    <a
                      className="section-link section-link-on-dark shrink-0"
                      href={award.href}
                    >
                      View Honour
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** 02: Award Categories. */
export function AwardCategoriesSection() {
  return (
    <section
      id="award-categories"
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="award-categories-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="award-categories-heading"
          kicker="How Craft Is Honoured"
          title="Award Categories"
          description="Six lenses through which Adorzia and its partners recognise excellence, from handwork and heritage to circular innovation and live competition."
          action={
            <SectionLink href="/spotlight">Explore Spotlight</SectionLink>
          }
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AWARD_CATEGORIES.map((category, index) => (
            <a
              key={category.id}
              href={category.href}
              className="collection-card group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-xl"
            >
              <div
                className={`collection-art relative bg-gradient-to-br ${category.tone}`}
              >
                <span className="collection-shape" />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 grid place-items-center font-display text-5xl text-white/65"
                >
                  {category.mark}
                </span>
                <span className="collection-number">
                  {String(index + 1).padStart(2, '0')} /{' '}
                  {String(AWARD_CATEGORIES.length).padStart(2, '0')}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-[#800020]">
                  {category.count}{' '}
                  {category.count === 1 ? 'recognition' : 'recognitions'}
                </p>
                <h3 className="mt-2 font-display text-2xl">{category.name}</h3>
                <p className="mt-3 text-sm leading-6 text-stone-600">
                  {category.description}
                </p>
                <div className="mt-auto flex items-center justify-between border-t border-stone-100 pt-4">
                  <span className="text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-500">
                    {category.ctaLabel}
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

/** 03: Award Recipients. */
export function AwardRecipientsSection() {
  return (
    <section
      id="award-recipients"
      className="section-space"
      aria-labelledby="award-recipients-heading"
    >
      <SectionHeading
        headingId="award-recipients-heading"
        kicker="The People Behind the Honours"
        title="Award Recipients"
        description="The designers and ateliers holding this season’s awards, each recognised for a distinct body of work and a clear creative point of view."
        action={<SectionLink href="/designers">Explore Designers</SectionLink>}
      />

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {AWARD_RECIPIENTS.map((recipient) => (
          <article
            key={recipient.id}
            className="person-card flex flex-col overflow-hidden rounded-[1.5rem] border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-xl"
          >
            <div
              className={`relative flex h-36 items-end bg-gradient-to-br p-5 ${recipient.designer.tone}`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-0 font-display text-8xl leading-none text-white/20"
              >
                {recipient.designer.mark}
              </span>
              <span className="grid size-14 flex-none place-items-center rounded-2xl border border-white/25 bg-black/20 font-display text-lg text-white backdrop-blur-sm">
                {recipient.designer.mark}
              </span>
              <span className="ml-auto rounded-full bg-black/25 px-3 py-1 text-[.58rem] font-semibold uppercase tracking-[.14em] text-white backdrop-blur-sm">
                {recipient.year}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <p className="inline-flex items-center gap-1.5 text-[.62rem] font-semibold uppercase tracking-[.16em] text-[#800020]">
                {recipient.category}
              </p>
              <h3 className="mt-2 font-display text-2xl leading-snug">
                {recipient.award}
              </h3>
              <p className="mt-1 text-sm text-stone-500">
                {recipient.organisation}
              </p>
              <p className="mt-3 text-xs uppercase tracking-[.12em] text-stone-400">
                Recognised for {recipient.work}
              </p>
              <p className="mt-3 flex-1 text-sm leading-6 text-stone-600">
                {recipient.citation}
              </p>

              <div className="mt-5 flex items-end justify-between gap-3 border-t border-stone-100 pt-5">
                <div className="min-w-0">
                  <p className="flex items-center gap-1.5 font-display text-xl leading-snug">
                    <a
                      href={recipient.profileHref}
                      className="truncate hover:text-[#800020]"
                    >
                      {recipient.designer.name}
                    </a>
                    {recipient.designer.verified ? (
                      <BadgeCheck
                        aria-hidden="true"
                        className="size-4 shrink-0 fill-[#800020] text-white"
                      />
                    ) : null}
                  </p>
                  <p className="mt-0.5 text-xs text-stone-500">
                    {recipient.designer.specialisation} ·{' '}
                    {formatDesignerPlace(recipient.designer)}
                  </p>
                </div>
                <a
                  className="section-link shrink-0"
                  href={recipient.profileHref}
                >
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
