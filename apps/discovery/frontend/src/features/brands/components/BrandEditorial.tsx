import { ArrowRight, ArrowUpRight, BadgeCheck } from 'lucide-react';

import {
  BRAND_COLLABORATIONS,
  BRAND_COLLECTIONS,
  BRANDS_SEEKING_DESIGNERS,
  formatBrandPlace,
} from '../../../data/brands';
import { appUrls } from '../../../utils/env';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';

const brandsUrl = appUrls.brands;

/** 09 — Latest brand collections. */
export function LatestBrandCollectionsSection() {
  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="brand-collections-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="brand-collections-heading"
          kicker="New From the Houses"
          title="Latest Brand Collections"
          description="The newest collections published by fashion brands on Adorzia, each with its creative credits attached."
          action={<SectionLink href="/collections">Explore Collections</SectionLink>}
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BRAND_COLLECTIONS.map((collection, index) => (
            <a
              key={collection.slug}
              href={`/collections/${collection.slug}`}
              className="collection-card group"
            >
              <div
                className={`collection-art relative bg-gradient-to-br ${collection.tone}`}
              >
                <span className="collection-shape" />
                <span className="absolute left-4 top-4 z-[2] rounded-full bg-black/25 px-3 py-1 text-[.6rem] uppercase tracking-[.16em] text-white backdrop-blur-sm">
                  {collection.season}
                </span>
                <span className="collection-number">
                  COLLECTION 0{index + 1}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="absolute right-5 top-5 z-[2] size-5 text-white/80"
                />
              </div>
              <div className="pt-4">
                <p className="font-display text-2xl">{collection.name}</p>
                <p className="mt-1 text-sm text-stone-500">
                  {collection.brand} · {collection.season}
                </p>
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  {collection.description}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 10 — Featured brand × designer collaborations. */
export function BrandCollaborationsSection() {
  return (
    <section
      className="section-space"
      aria-labelledby="brand-collaborations-heading"
    >
      <SectionHeading
        headingId="brand-collaborations-heading"
        kicker="Made Together"
        title="Featured Brand × Designer Collaborations"
        description="Limited capsules and ongoing partnerships pairing fashion houses with designers on Adorzia."
        action={
          <SectionLink href="/collaborations">Explore Collaborations</SectionLink>
        }
      />

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {BRAND_COLLABORATIONS.map((collaboration) => (
          <a
            key={collaboration.slug}
            href={`/collaborations/${collaboration.slug}`}
            className="collab-panel group block overflow-hidden rounded-[1.75rem] p-7 text-white"
          >
            <span aria-hidden="true" className="collab-orb collab-orb-one" />
            <span aria-hidden="true" className="collab-orb collab-orb-two" />
            <span className="relative z-10 flex h-full min-h-64 flex-col">
              <span className="flex items-center justify-between gap-3">
                <span className="text-[.6rem] uppercase tracking-[.16em] text-[#e2c992]">
                  {collaboration.year} · Brand × Designer
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 text-white/60 transition group-hover:text-[#e2c992]"
                />
              </span>
              <span className="mt-4 block font-display text-2xl leading-tight">
                {collaboration.title}
              </span>
              <span className="mt-3 flex-1 text-sm leading-6 text-white/70">
                {collaboration.description}
              </span>
              <span className="mt-5 block border-t border-white/15 pt-4 text-[.62rem] uppercase tracking-[.16em] text-white/45">
                {collaboration.brand}
                <span className="mt-1 block normal-case tracking-normal text-white">
                  {collaboration.designer}
                </span>
              </span>
              <span className="mt-4 inline-flex items-center gap-1 text-[.64rem] font-semibold uppercase tracking-[.14em] text-[#e2c992]">
                View collaboration
                <ArrowRight
                  aria-hidden="true"
                  className="size-3.5 transition group-hover:translate-x-0.5"
                />
              </span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

/** 11 — Brands seeking designers. */
export function BrandsSeekingDesignersSection() {
  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="brands-seeking-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="brands-seeking-heading"
          kicker="Open Briefs"
          title="Brands Seeking Designers"
          description="Houses currently looking for creative partners across design, craft and collaboration."
          action={
            <SectionLink href="/opportunities">Explore Opportunities</SectionLink>
          }
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BRANDS_SEEKING_DESIGNERS.map((brand) => (
            <a
              key={brand.slug}
              href={`/brands/${brand.slug}`}
              className="group flex flex-col rounded-2xl border border-stone-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-lg"
            >
              <div className="flex items-start justify-between gap-3">
                <span
                  className={`grid size-12 flex-none place-items-center rounded-full bg-gradient-to-br font-display text-lg text-white ${brand.tone}`}
                >
                  {brand.mark}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 shrink-0 text-stone-400 transition group-hover:text-[#800020]"
                />
              </div>
              <h3 className="mt-4 font-display text-2xl">{brand.name}</h3>
              <p className="mt-1 text-sm text-stone-500">
                {formatBrandPlace(brand)}
              </p>
              <p className="mt-3 text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                Looking for
              </p>
              <p className="mt-1 flex-1 text-sm leading-6 text-stone-600">
                {brand.seekingFor}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 13 — Join as Brand call to action. */
export function JoinBrandCta() {
  return (
    <section
      id="join-as-brand"
      className="section-space"
      aria-labelledby="join-brand-heading"
    >
      <div className="community-brand relative overflow-hidden rounded-[2rem] p-8 text-white sm:p-12 lg:p-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 size-[26rem] rounded-full border border-white/10"
        />

        <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <p className="eyebrow text-[#e2c992]">Join as Brand</p>
            <h2
              id="join-brand-heading"
              className="editorial-heading mt-3 text-4xl leading-tight sm:text-5xl"
            >
              Find the Creative Talent Behind Your Next Collection.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/70">
              Discover emerging and established designers in one directory,
              share your collections and build credited collaborations on
              Adorzia.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="cta-light" href={`${brandsUrl}/join`}>
                Join as Brand
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
              <a className="cta-outline" href="/opportunities">
                Explore Opportunities
              </a>
            </div>
          </div>

          <ul className="grid gap-3">
            {[
              'A public brand profile with your collections and team',
              'Access to designers open to collaborations and commissions',
              'Verified creative attribution for every piece you publish',
            ].map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-white/80 backdrop-blur-sm"
              >
                <BadgeCheck
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-[#e2c992]"
                />
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
