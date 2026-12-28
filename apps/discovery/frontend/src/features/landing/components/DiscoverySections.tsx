import { ArrowUpRight, BadgeCheck, MoveUpRight } from 'lucide-react';
import { useState } from 'react';

import {
  COLLECTION_CATEGORIES,
  FEATURED_BRANDS,
  FEATURED_DESIGNERS,
  LATEST_COLLECTIONS,
  type CollectionCategory,
} from '../../../data/landing';
import { SectionHeading, SectionLink } from './SectionHeading';

/** 03 — Featured fashion designers. */
export function FeaturedDesignersSection() {
  return (
    <section
      className="section-space"
      aria-labelledby="featured-designers-heading"
    >
      <SectionHeading
        headingId="featured-designers-heading"
        kicker="The Creative Minds"
        title="Meet the Visionaries."
        description="Discover the designers whose imagination, craftsmanship and distinctive perspectives are shaping the identity of fashion."
        action={
          <SectionLink href="/designers">Explore All Designers</SectionLink>
        }
      />
      <p className="mt-4 text-sm font-medium tracking-wide text-stone-500">
        Explore their work. Discover their stories. Know the creators.
      </p>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURED_DESIGNERS.map((person, index) => (
          <a
            href={`/designers/${person.slug}`}
            key={person.slug}
            className="person-card group"
          >
            <div className={`portrait-art bg-gradient-to-br ${person.tone}`}>
              <span className="portrait-initials">{person.mark}</span>
              <span className="portrait-index">
                0{index + 1} / 0{FEATURED_DESIGNERS.length}
              </span>
            </div>
            <div className="flex items-start justify-between px-1 pt-4">
              <div>
                <p className="font-display text-2xl">
                  {person.name}
                  <BadgeCheck
                    aria-hidden="true"
                    className="ml-2 inline size-4 fill-[#800020] text-white"
                  />
                </p>
                <p className="mt-1 text-sm text-stone-500">
                  {person.discipline} · {person.place}
                </p>
              </div>
              <ArrowUpRight
                aria-hidden="true"
                className="mt-1 size-4 text-stone-400 transition group-hover:text-[#800020]"
              />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

type CategoryFilter = 'All' | CollectionCategory;

/** 04 — Latest fashion collections with category filtering. */
export function CollectionsSection() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');

  const categories: readonly CategoryFilter[] = [
    'All',
    ...COLLECTION_CATEGORIES,
  ];
  const visibleCollections =
    activeCategory === 'All'
      ? LATEST_COLLECTIONS
      : LATEST_COLLECTIONS.filter((item) => item.category === activeCategory);

  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="collections-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="collections-heading"
          kicker="The Collection Edit"
          title="Fashion, With a Creative Signature."
          description="Explore remarkable collections from established fashion houses and independent designers. Discover not only what was created, but who created it."
          action={
            <SectionLink href="/collections">Explore Collections</SectionLink>
          }
        />

        <div
          className="mt-7 flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter collections by category"
        >
          {categories.map((category) => {
            const active = category === activeCategory;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  active
                    ? 'border-[#800020] bg-[#800020] text-white'
                    : 'border-stone-300 bg-white text-stone-600 hover:border-[#c6a76d] hover:text-[#800020]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCollections.map((item, index) => (
            <a
              href={`/collections/${item.slug}`}
              key={item.slug}
              className="collection-card group"
            >
              <div className={`collection-art bg-gradient-to-br ${item.tone}`}>
                <span className="collection-shape" />
                <span className="absolute left-4 top-4 z-[2] rounded-full bg-black/25 px-3 py-1 text-[.6rem] uppercase tracking-[.16em] text-white backdrop-blur-sm">
                  {item.category}
                </span>
                <span className="collection-number">
                  COLLECTION 0{index + 1}
                </span>
                <MoveUpRight
                  aria-hidden="true"
                  className="absolute right-5 top-5 size-5 text-white/80"
                />
              </div>
              <div className="pt-4">
                <p className="font-display text-2xl">{item.name}</p>
                <p className="mt-1 text-sm text-stone-500">
                  {item.label}
                  <span className="px-1">·</span>
                  {item.season}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 07 — Featured fashion brands. */
export function FeaturedBrandsSection() {
  return (
    <section
      className="section-space"
      aria-labelledby="featured-brands-heading"
    >
      <SectionHeading
        headingId="featured-brands-heading"
        kicker="The Fashion Houses"
        title="Beyond the Brand Name."
        description="Explore fashion houses and independent labels, their creative identities, remarkable collections and the designers behind their vision."
        action={
          <SectionLink href="/brands">Discover Fashion Brands</SectionLink>
        }
      />

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURED_BRANDS.map((brand) => (
          <a
            href={`/brands/${brand.slug}`}
            key={brand.slug}
            className="group block overflow-hidden rounded-2xl border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-xl"
          >
            <div
              className={`relative flex h-56 items-end overflow-hidden bg-gradient-to-br ${brand.tone} p-6`}
            >
              <span
                aria-hidden="true"
                className="absolute right-5 top-2 font-display text-8xl leading-none text-white/20"
              >
                {brand.initials}
              </span>
              <span className="relative z-10 rounded-full bg-white/15 px-3 py-1 text-[.62rem] uppercase tracking-[.16em] text-white backdrop-blur-sm">
                {brand.category}
              </span>
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-3xl">{brand.name}</h3>
                <ArrowUpRight
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-stone-400 transition group-hover:text-[#800020]"
                />
              </div>
              <p className="mt-1 text-sm text-stone-500">{brand.location}</p>
              <p className="mt-3 text-sm leading-6 text-stone-600">
                {brand.identity}
              </p>
              <p className="mt-4 text-[.65rem] uppercase tracking-[.16em] text-stone-400">
                Vision by{' '}
                <span className="font-medium normal-case tracking-normal text-[#800020]">
                  {brand.designer}
                </span>
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
