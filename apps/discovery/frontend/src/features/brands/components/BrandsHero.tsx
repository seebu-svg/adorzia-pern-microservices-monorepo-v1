import { ArrowRight, ArrowUpRight, BadgeCheck } from 'lucide-react';

import {
  BRAND_CATEGORIES,
  BRAND_DIRECTORY,
  BRAND_LOCATIONS,
  formatBrandPlace,
} from '../../../data/brands';
import { appUrls } from '../../../utils/env';

const brandsUrl = appUrls.brands;
const HERO_PREVIEW = BRAND_DIRECTORY[0];

/** 01 — Hero and page introduction for Discover Brands. */
export function BrandsHero() {
  const stats = [
    { label: 'Brands', value: BRAND_DIRECTORY.length },
    { label: 'Categories', value: BRAND_CATEGORIES.length },
    { label: 'Cities', value: BRAND_LOCATIONS.length },
    {
      label: 'Verified',
      value: BRAND_DIRECTORY.filter((brand) => brand.verified).length,
    },
  ];

  return (
    <section
      className="brands-hero relative overflow-hidden rounded-[2rem] p-8 text-white sm:p-12 lg:p-16"
      aria-labelledby="brands-hero-heading"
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
          <p className="eyebrow text-[#e2c992]">Discover Brands</p>
          <h1
            id="brands-hero-heading"
            className="editorial-heading mt-3 max-w-2xl text-5xl leading-[1.02] sm:text-6xl lg:text-7xl"
          >
            Discover the Houses Behind the Fashion.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/70">
            Explore established fashion houses, emerging labels and independent
            studios — their creative identities, latest collections, featured
            collaborations and the designers who bring their vision to life.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a className="cta-light" href="#all-brands">
              Explore the Directory
              <ArrowRight aria-hidden="true" className="size-4" />
            </a>
            <a className="cta-outline" href={`${brandsUrl}/join`}>
              Join as Brand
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
          href={`/brands/${HERO_PREVIEW.slug}`}
          className="group block overflow-hidden rounded-[1.75rem] border border-white/15 bg-white/5 p-3 backdrop-blur-sm transition duration-300 hover:border-[#c6a76d]/70"
        >
          <div
            className={`relative flex h-56 items-end overflow-hidden rounded-[1.35rem] bg-gradient-to-br ${HERO_PREVIEW.tone} p-5`}
          >
            <span
              aria-hidden="true"
              className="absolute right-4 top-0 font-display text-8xl leading-none text-white/20"
            >
              {HERO_PREVIEW.mark}
            </span>
            <span className="relative z-10 inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] text-white backdrop-blur-sm">
              {HERO_PREVIEW.verified ? (
                <BadgeCheck aria-hidden="true" className="size-3.5" />
              ) : null}
              {HERO_PREVIEW.category}
            </span>
          </div>
          <div className="flex items-start justify-between gap-4 px-3 pb-2 pt-4">
            <div>
              <p className="font-display text-2xl text-white">
                {HERO_PREVIEW.name}
              </p>
              <p className="mt-1 text-sm text-white/60">
                {formatBrandPlace(HERO_PREVIEW)}
              </p>
            </div>
            <ArrowUpRight
              aria-hidden="true"
              className="mt-1.5 size-5 shrink-0 text-white/50 transition group-hover:text-[#e2c992]"
            />
          </div>
        </a>
      </div>
    </section>
  );
}
