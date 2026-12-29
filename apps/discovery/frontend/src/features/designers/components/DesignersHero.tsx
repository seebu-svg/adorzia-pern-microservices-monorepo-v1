import { BadgeCheck } from 'lucide-react';

import {
  DESIGNER_DIRECTORY,
  DESIGNER_LOCATIONS,
  DESIGNER_SPECIALISATIONS,
} from '../../../data/designers';
import { HERO_IMAGES } from '../../../data/heroImages';
import { appUrls } from '../../../utils/env';

const studioUrl = appUrls.studio;
const FEATURED_PREVIEW = DESIGNER_DIRECTORY[0];

/** 01: Split-screen editorial hero for Discover Designers. */
export function DesignersHero() {
  const stats = [
    { label: 'Designers', value: DESIGNER_DIRECTORY.length },
    {
      label: 'Specialisations',
      value: DESIGNER_SPECIALISATIONS.length,
    },
    { label: 'Cities', value: DESIGNER_LOCATIONS.length },
    {
      label: 'Verified',
      value: DESIGNER_DIRECTORY.filter((designer) => designer.verified).length,
    },
  ];

  return (
    <section
      className="hero-bleed hero-main hero-panel grid overflow-hidden bg-[#f7f4ef] md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]"
      aria-labelledby="designers-hero-heading"
    >
      <div className="flex flex-col justify-center px-6 py-6 sm:px-10 sm:py-7 lg:py-8 lg:pl-14 lg:pr-12 2xl:pl-20 2xl:pr-16">
        <p className="eyebrow hero-kicker hero-kicker-burgundy">
          Discover Designers
        </p>
        <h1
          id="designers-hero-heading"
          className="editorial-heading mt-3 max-w-xl text-3xl leading-[1.02] text-brand-charcoal sm:text-4xl lg:text-[2.75rem] xl:text-5xl"
        >
          Meet the Creative Minds Shaping Fashion.
        </h1>
        <span
          aria-hidden="true"
          className="mt-3.5 block h-px w-14 bg-gradient-to-r from-[#c6a76d] to-transparent"
        />
        <p className="mt-3 max-w-xl line-clamp-3 text-sm leading-6 text-stone-600 sm:text-base sm:leading-7 lg:line-clamp-2">
          Explore independent visionaries, emerging voices and verified creative
          portfolios from across the fashion world. Discover their work, their
          stories and the creative identities behind every collection.
        </p>

        <div className="mt-4 flex flex-wrap gap-2.5">
          <a className="cta-primary" href="#all-designers">
            Explore the Directory
          </a>
          <a className="cta-secondary" href={`${studioUrl}/join`}>
            Join as Designer
          </a>
        </div>

        <dl className="mt-5 hidden max-w-xl grid-cols-4 gap-x-5 border-t border-[#e3dbcf] pt-3 lg:grid">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="text-[.62rem] uppercase tracking-[.18em] text-[#8b7562]">
                {stat.label}
              </dt>
              <dd className="mt-1 font-display text-2xl text-[#800020]">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {FEATURED_PREVIEW ? (
        <a
          href={`/designers/${FEATURED_PREVIEW.slug}`}
          className="group relative hidden min-h-0 grid-cols-1 grid-rows-1 overflow-hidden bg-[#d9cfc3] md:grid"
        >
          <img
            src={HERO_IMAGES.designersPortrait}
            alt="Designer in an ivory blazer holding burgundy silk in her atelier"
            className="col-start-1 row-start-1 size-full object-cover object-top transition duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          <div
            aria-hidden="true"
            className="col-start-1 row-start-1 bg-gradient-to-t from-[#171312]/85 via-[#171312]/10 to-transparent"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 z-[2] border border-[#e2c992]/35"
          />
          <div className="relative z-[3] col-start-1 row-start-1 flex flex-col justify-end p-5 text-white sm:p-7">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] backdrop-blur-sm">
              {FEATURED_PREVIEW.verified ? (
                <BadgeCheck aria-hidden="true" className="size-3.5" />
              ) : null}
              Featured designer · 01 /{' '}
              {String(DESIGNER_DIRECTORY.length).padStart(2, '0')}
            </span>
            <p className="mt-3 font-display text-2xl text-white sm:text-3xl">
              {FEATURED_PREVIEW.name}
            </p>
            <p className="mt-1 text-sm text-white/75">
              {FEATURED_PREVIEW.specialisation} · {FEATURED_PREVIEW.city},{' '}
              {FEATURED_PREVIEW.country}
            </p>
          </div>
        </a>
      ) : null}
    </section>
  );
}
