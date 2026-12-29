import { BadgeCheck } from 'lucide-react';

import { formatDesignerPlace } from '../../../data/designers';
import { HERO_IMAGES } from '../../../data/heroImages';
import {
  DESIGNER_OF_THE_MONTH,
  FEATURED_CREATIVE_ACHIEVEMENTS,
  FEATURED_STYLEATHON_CHALLENGES,
  RISING_STARS,
  SPOTLIGHT_EDITION,
  UPCOMING_FASHION_EVENTS,
  styleathonHref,
} from '../../../data/spotlight';

const honouree = DESIGNER_OF_THE_MONTH.designer;

/** Spotlight page: dramatic feature-story hero and introduction. */
export function SpotlightHero() {
  const stats = [
    { label: 'Spotlight honourees', value: 1 + RISING_STARS.length },
    {
      label: 'Creative achievements',
      value: FEATURED_CREATIVE_ACHIEVEMENTS.length,
    },
    {
      label: 'Styleathon challenges',
      value: FEATURED_STYLEATHON_CHALLENGES.length,
    },
    { label: 'Upcoming events', value: UPCOMING_FASHION_EVENTS.length },
  ];

  return (
    <section
      id="spotlight-hero"
      className="hero-bleed hero-main hero-panel overflow-hidden bg-[#141112] text-white"
      aria-labelledby="spotlight-hero-heading"
    >
      <div className="grid h-full grid-cols-1 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div className="flex flex-col justify-center px-6 py-5 sm:px-10 sm:py-6 lg:pl-14 lg:pr-12 xl:pl-16 2xl:pl-24">
          <p className="eyebrow hero-kicker hero-kicker-gold">
            {SPOTLIGHT_EDITION.eyebrow} · {SPOTLIGHT_EDITION.season} ·{' '}
            {SPOTLIGHT_EDITION.year}
          </p>
          <h1
            id="spotlight-hero-heading"
            className="editorial-heading mt-3 max-w-2xl text-3xl leading-[1.02] text-white sm:text-4xl lg:text-5xl xl:text-[3.25rem] xl:leading-[1]"
          >
            {SPOTLIGHT_EDITION.title}
          </h1>
          <p className="mt-3 max-w-xl line-clamp-2 text-xs leading-5 text-white/70 sm:text-sm sm:leading-6">
            {SPOTLIGHT_EDITION.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-2.5">
            <a className="cta-light" href="#designer-of-the-month">
              Meet the Honourees
            </a>
            <a className="cta-outline" href={styleathonHref}>
              Explore Styleathon
            </a>
          </div>

          <div className="mt-3 hidden flex-wrap gap-2 sm:flex">
            <span className="rounded-full border border-[#c6a76d]/35 bg-[#c6a76d]/10 px-3 py-1 text-[.62rem] uppercase tracking-[.16em] text-[#e2c992]">
              {SPOTLIGHT_EDITION.theme}
            </span>
            <span className="rounded-full border border-[#c6a76d]/35 bg-[#c6a76d]/10 px-3 py-1 text-[.62rem] uppercase tracking-[.16em] text-[#e2c992]">
              Showcase · {SPOTLIGHT_EDITION.showcaseDate}
            </span>
            <span className="rounded-full border border-[#c6a76d]/35 bg-[#c6a76d]/10 px-3 py-1 text-[.62rem] uppercase tracking-[.16em] text-[#e2c992]">
              {SPOTLIGHT_EDITION.prizePool}
            </span>
          </div>

          <dl className="mt-4 hidden grid-cols-4 gap-4 border-t border-white/10 pt-3 lg:grid">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-[.62rem] uppercase tracking-[.18em] text-white/50">
                  {stat.label}
                </dt>
                <dd className="mt-1 font-display text-xl text-[#e2c992] sm:text-2xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <a
          href={DESIGNER_OF_THE_MONTH.profileHref}
          className="group relative hidden min-h-0 grid-cols-1 grid-rows-1 overflow-hidden bg-[#1c1a1a] md:grid"
        >
          <img
            src={HERO_IMAGES.spotlightFeature}
            alt="Honouree in a burgundy silk gown under a single golden spotlight"
            className="col-start-1 row-start-1 size-full object-cover object-center transition duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          <div
            aria-hidden="true"
            className="col-start-1 row-start-1 bg-gradient-to-t from-[#141112]/90 via-[#141112]/10 to-transparent"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 border border-[#e2c992]/35"
          />
          <div className="relative z-[3] col-start-1 row-start-1 flex flex-col justify-end p-5 text-white sm:p-7">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] backdrop-blur-sm">
              Designer of the Month · {DESIGNER_OF_THE_MONTH.month}
            </span>
            <p className="mt-3 flex items-center gap-1.5 font-display text-2xl text-white sm:text-3xl">
              {honouree.name}
              {honouree.verified ? (
                <BadgeCheck
                  aria-hidden="true"
                  className="size-4 fill-[#e2c992] text-[#1c1c1c]"
                />
              ) : null}
            </p>
            <p className="mt-1 text-sm text-white/75">
              {honouree.specialisation} · {formatDesignerPlace(honouree)}
            </p>
            <p className="mt-2 text-sm leading-6 text-white/60">
              {DESIGNER_OF_THE_MONTH.collection.name} ·{' '}
              {DESIGNER_OF_THE_MONTH.collection.season}
            </p>
          </div>
        </a>
      </div>
    </section>
  );
}
