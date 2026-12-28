import { ArrowRight, BadgeCheck } from 'lucide-react';

import {
  DESIGNER_DIRECTORY,
  DESIGNER_LOCATIONS,
  DESIGNER_SPECIALISATIONS,
} from '../../../data/designers';
import { appUrls } from '../../../utils/env';

const studioUrl = appUrls.studio;
const FEATURED_PREVIEW = DESIGNER_DIRECTORY[0];

/** 01 — Hero and page introduction for Discover Designers. */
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
      className="designers-hero relative overflow-hidden rounded-[2rem] p-8 text-white sm:p-12 lg:p-16"
      aria-labelledby="designers-hero-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-32 size-[30rem] rounded-full border border-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/4 size-[26rem] rounded-full bg-[#800020]/25 blur-3xl"
      />

      <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1.15fr_.85fr]">
        <div>
          <p className="eyebrow text-[#e2c992]">Discover Designers</p>
          <h1
            id="designers-hero-heading"
            className="editorial-heading mt-3 max-w-2xl text-5xl leading-[1.02] sm:text-6xl lg:text-7xl"
          >
            Meet the Creative Minds Shaping Fashion.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/70">
            Explore independent visionaries, emerging voices and verified
            creative portfolios from across the fashion world. Discover their
            work, their stories and the creative identities behind every
            collection.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a className="cta-light" href="#all-designers">
              Explore the Directory
              <ArrowRight aria-hidden="true" className="size-4" />
            </a>
            <a className="cta-outline" href={`${studioUrl}/join`}>
              Join as Designer
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-[.62rem] uppercase tracking-[.18em] text-white/50">
                  {stat.label}
                </dt>
                <dd className="mt-1 font-display text-4xl text-[#e2c992]">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <a
          href={`/designers/${FEATURED_PREVIEW.slug}`}
          className="group block overflow-hidden rounded-[1.75rem] border border-white/15 bg-white/5 p-3 backdrop-blur-sm transition duration-300 hover:border-[#c6a76d]/70"
        >
          <div
            className={`portrait-art relative overflow-hidden rounded-[1.35rem] bg-gradient-to-br ${FEATURED_PREVIEW.tone}`}
          >
            <span className="portrait-initials">{FEATURED_PREVIEW.mark}</span>
            <span className="portrait-index">
              01 / {String(DESIGNER_DIRECTORY.length).padStart(2, '0')}
            </span>
            <span className="absolute right-4 top-4 z-[2] inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] text-white backdrop-blur-sm">
              <BadgeCheck aria-hidden="true" className="size-3.5" />
              Verified
            </span>
          </div>
          <div className="flex items-start justify-between gap-4 px-3 pb-2 pt-4">
            <div>
              <p className="font-display text-2xl text-white">
                {FEATURED_PREVIEW.name}
              </p>
              <p className="mt-1 text-sm text-white/60">
                {FEATURED_PREVIEW.specialisation} · {FEATURED_PREVIEW.city},{' '}
                {FEATURED_PREVIEW.country}
              </p>
            </div>
            <ArrowRight
              aria-hidden="true"
              className="mt-1.5 size-5 shrink-0 text-white/50 transition group-hover:translate-x-1 group-hover:text-[#e2c992]"
            />
          </div>
        </a>
      </div>
    </section>
  );
}
