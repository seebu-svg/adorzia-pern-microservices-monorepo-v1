import { BadgeCheck, Crown } from 'lucide-react';

import { formatDesignerPlace } from '../../../data/designers';
import { DESIGNER_OF_THE_MONTH, RISING_STARS } from '../../../data/spotlight';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';

/** 02: Designer of the Month. */
export function DesignerOfTheMonthSection() {
  const honouree = DESIGNER_OF_THE_MONTH.designer;

  return (
    <section
      id="designer-of-the-month"
      className="section-space"
      aria-labelledby="designer-of-the-month-heading"
    >
      <SectionHeading
        headingId="designer-of-the-month-heading"
        kicker={DESIGNER_OF_THE_MONTH.eyebrow}
        title="Designer of the Month"
        description="Each month Adorzia celebrates one designer whose craft, point of view and contribution to the community deserve a wider stage."
        action={<SectionLink href="/designers">Meet All Designers</SectionLink>}
      />

      <article className="mt-10 grid items-stretch gap-8 lg:grid-cols-[.9fr_1.1fr]">
        <a
          href={DESIGNER_OF_THE_MONTH.profileHref}
          className="person-card group overflow-hidden rounded-[2rem] border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-xl"
        >
          <div
            className={`portrait-art relative bg-gradient-to-br ${honouree.tone}`}
          >
            <span className="portrait-initials">{honouree.mark}</span>
            <span className="portrait-index">
              Spotlight · {DESIGNER_OF_THE_MONTH.month}
            </span>
            <span className="absolute right-5 top-5 z-[2] inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] text-white backdrop-blur-sm">
              <Crown aria-hidden="true" className="size-3.5" />
              Designer of the Month
            </span>
          </div>
          <div className="p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="flex items-center gap-1.5 font-display text-3xl">
                  {honouree.name}
                  {honouree.verified ? (
                    <BadgeCheck
                      aria-hidden="true"
                      className="size-5 fill-[#800020] text-white"
                    />
                  ) : null}
                </p>
                <p className="mt-1 text-sm text-stone-500">
                  {honouree.specialisation} · {formatDesignerPlace(honouree)}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-7 text-stone-600">
              {honouree.tagline}
            </p>
            <p className="mt-5 border-t border-stone-100 pt-4 text-[.64rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
              View full profile
            </p>
          </div>
        </a>

        <div className="flex flex-col rounded-[2rem] border border-stone-200 bg-[#f8f5ef] p-7 sm:p-9">
          <p className="eyebrow text-[#800020]">
            {DESIGNER_OF_THE_MONTH.month}
          </p>
          <h3 className="editorial-heading mt-2 text-3xl leading-tight sm:text-4xl">
            Why {honouree.name}?
          </h3>
          <p className="mt-4 text-base leading-7 text-stone-700">
            {DESIGNER_OF_THE_MONTH.citation}
          </p>

          <blockquote className="mt-6 border-l-2 border-[#c6a76d] pl-4 font-display text-2xl leading-snug text-[#800020]">
            “{DESIGNER_OF_THE_MONTH.quote}”
          </blockquote>

          <p className="mt-5 text-sm leading-7 text-stone-600">
            {DESIGNER_OF_THE_MONTH.spotlightNote}
          </p>

          <div className="mt-7">
            <p className="text-[.62rem] font-semibold uppercase tracking-[.18em] text-stone-400">
              What caught the panel’s eye
            </p>
            <ul className="mt-3 space-y-2.5">
              {DESIGNER_OF_THE_MONTH.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2.5 text-sm leading-6 text-stone-700"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 flex-none rounded-full bg-[#800020]"
                  />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-stone-200 pt-6 sm:grid-cols-4">
            {DESIGNER_OF_THE_MONTH.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-[.58rem] uppercase tracking-[.16em] text-stone-400">
                  {stat.label}
                </dt>
                <dd className="mt-1 font-display text-2xl text-stone-800">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-auto flex flex-wrap gap-3 pt-8">
            <a className="cta-primary" href={DESIGNER_OF_THE_MONTH.profileHref}>
              View Designer Profile
            </a>
            <a
              className="cta-secondary"
              href={DESIGNER_OF_THE_MONTH.collectionHref}
            >
              Explore {DESIGNER_OF_THE_MONTH.collection.name}
            </a>
            <a
              className="cta-secondary"
              href={DESIGNER_OF_THE_MONTH.editorialHref}
            >
              Read the Story
            </a>
            <a
              className="cta-secondary"
              href="/spotlight/designer-of-the-month"
            >
              Full Spotlight Feature
            </a>
          </div>
        </div>
      </article>
    </section>
  );
}

/** 03: Rising Stars. */
export function RisingStarsSection() {
  return (
    <section
      id="rising-stars"
      className="dark-feature"
      aria-labelledby="rising-stars-heading"
    >
      <div className="mx-auto max-w-6xl py-16 sm:py-20">
        <SectionHeading
          headingId="rising-stars-heading"
          kicker="Ones to Watch Next"
          title="Rising Stars"
          description="Emerging designers gathering momentum across the Adorzia community, selected for originality, craft and the clarity of their creative point of view."
          tone="dark"
          action={
            <SectionLink href="/designers/emerging-talent" tone="dark">
              Discover Emerging Talent
            </SectionLink>
          }
        />

        <ol className="mt-8 grid gap-4 sm:grid-cols-2">
          {RISING_STARS.map((star) => (
            <li key={star.slug}>
              <a
                href={`/designers/${star.slug}`}
                className="emerging-card group"
              >
                <span className="font-display text-3xl text-[#e2c992]">
                  {String(star.rank).padStart(2, '0')}
                </span>
                <span
                  className={`grid size-14 flex-none place-items-center rounded-full bg-gradient-to-br font-display text-xl text-white ${star.tone}`}
                >
                  {star.mark}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5 font-display text-2xl text-white">
                    <span className="truncate">{star.name}</span>
                    {star.verified ? (
                      <BadgeCheck
                        aria-hidden="true"
                        className="size-4 shrink-0 fill-[#e2c992] text-[#1c1c1c]"
                      />
                    ) : null}
                  </span>
                  <span className="mt-0.5 block text-xs text-white/55">
                    {star.specialisation} · {star.city}, {star.country}
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-white/45">
                    {star.note}
                  </span>
                </span>
                <span className="self-start rounded-full border border-[#c6a76d]/40 px-2.5 py-1 text-[.58rem] uppercase tracking-[.14em] text-[#e2c992]">
                  Rising #{star.rank}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
