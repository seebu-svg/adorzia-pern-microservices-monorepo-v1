import { ArrowRight, ArrowUpRight, BadgeCheck } from 'lucide-react';

import {
  COLLECTION_CATEGORIES,
  COLLECTION_DIRECTORY,
  COLLECTION_SEASONS,
  formatCollectionHouse,
} from '../../../data/collections';

const HERO_PREVIEW =
  COLLECTION_DIRECTORY.find((collection) => collection.featured) ??
  COLLECTION_DIRECTORY[0];

/** 01 — Hero and page introduction for Discover Collections. */
export function CollectionsHero() {
  const stats = [
    { label: 'Collections', value: COLLECTION_DIRECTORY.length },
    { label: 'Categories', value: COLLECTION_CATEGORIES.length },
    { label: 'Seasons', value: COLLECTION_SEASONS.length },
    {
      label: 'Verified',
      value: COLLECTION_DIRECTORY.filter((collection) => collection.verified)
        .length,
    },
  ];

  return (
    <section
      className="collections-hero relative overflow-hidden rounded-[2rem] p-8 text-white sm:p-12 lg:p-16"
      aria-labelledby="collections-hero-heading"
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
          <p className="eyebrow text-[#e2c992]">Discover Collections</p>
          <h1
            id="collections-hero-heading"
            className="editorial-heading mt-3 max-w-2xl text-5xl leading-[1.02] sm:text-6xl lg:text-7xl"
          >
            Discover the Collections Shaping Fashion.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/70">
            Explore couture, bridal, luxury pret, ready-to-wear, menswear and
            textile design collections from fashion houses and independent
            designers — each with its seasons, creative credits and the people
            who made it.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a className="cta-light" href="#all-collections">
              Explore the Directory
              <ArrowRight aria-hidden="true" className="size-4" />
            </a>
            <a className="cta-outline" href="/brands">
              Explore Fashion Brands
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

        {HERO_PREVIEW ? (
          <a
            href={`/collections/${HERO_PREVIEW.slug}`}
            className="group block overflow-hidden rounded-[1.75rem] border border-white/15 bg-white/5 p-3 backdrop-blur-sm transition duration-300 hover:border-[#c6a76d]/70"
          >
            <div
              className={`relative flex h-56 items-end overflow-hidden rounded-[1.35rem] bg-gradient-to-br ${HERO_PREVIEW.tone} p-5`}
            >
              <span
                aria-hidden="true"
                className="absolute right-4 top-0 font-logo text-8xl leading-none text-white/20"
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
                  {formatCollectionHouse(HERO_PREVIEW)} · {HERO_PREVIEW.season}
                </p>
              </div>
              <ArrowUpRight
                aria-hidden="true"
                className="mt-1.5 size-5 shrink-0 text-white/50 transition group-hover:text-[#e2c992]"
              />
            </div>
          </a>
        ) : null}
      </div>
    </section>
  );
}
