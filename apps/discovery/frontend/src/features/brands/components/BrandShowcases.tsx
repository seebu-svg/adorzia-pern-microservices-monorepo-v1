import { ArrowUpRight, BadgeCheck } from 'lucide-react';

import {
  BRAND_CATEGORY_SUMMARIES,
  BRAND_DIRECTORY,
  BRAND_LOCATIONS,
  EMERGING_BRANDS,
  ESTABLISHED_BRANDS,
  INDEPENDENT_LABELS,
  formatBrandPlace,
  type DirectoryBrand,
} from '../../../data/brands';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';

const FEATURED_BRANDS = BRAND_DIRECTORY.filter((brand) => brand.featured);

function BrandCard({ brand }: { brand: DirectoryBrand }) {
  return (
    <a
      href={`/brands/${brand.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-xl"
    >
      <div
        className={`relative flex min-h-36 items-end bg-gradient-to-br p-5 ${brand.tone}`}
      >
        <span
          aria-hidden="true"
          className="absolute right-4 top-0 font-logo text-7xl leading-none text-white/15"
        >
          {brand.mark}
        </span>
        <span className="relative z-10 rounded-full bg-black/25 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] text-white backdrop-blur-sm">
          {brand.category}
        </span>
        {brand.verified ? (
          <span className="absolute right-4 top-4 z-[2] inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] text-white backdrop-blur-sm">
            <BadgeCheck aria-hidden="true" className="size-3.5" />
            Verified
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-2xl">{brand.name}</h3>
          <ArrowUpRight
            aria-hidden="true"
            className="mt-1 size-4 shrink-0 text-stone-400 transition group-hover:text-[#800020]"
          />
        </div>
        <p className="mt-1 text-sm text-stone-500">
          {formatBrandPlace(brand)}
        </p>
        <p className="mt-3 flex-1 text-sm leading-6 text-stone-600">
          {brand.tagline}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {brand.featured ? (
            <span className="rounded-full bg-[#f4ece2] px-2.5 py-1 text-[.58rem] font-semibold uppercase tracking-[.12em] text-[#800020]">
              Featured
            </span>
          ) : null}
          {brand.emerging ? (
            <span className="rounded-full bg-[#f7f4ef] px-2.5 py-1 text-[.58rem] font-semibold uppercase tracking-[.12em] text-stone-600">
              Emerging brand
            </span>
          ) : null}
          {brand.established ? (
            <span className="rounded-full border border-stone-200 px-2.5 py-1 text-[.58rem] font-semibold uppercase tracking-[.12em] text-stone-600">
              Established house
            </span>
          ) : null}
          {brand.independentLabel ? (
            <span className="rounded-full border border-stone-200 px-2.5 py-1 text-[.58rem] font-semibold uppercase tracking-[.12em] text-stone-600">
              Independent label
            </span>
          ) : null}
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3 text-[.64rem] uppercase tracking-[.14em] text-stone-400">
          <span>Since {brand.foundedYear}</span>
          <span>{brand.collections} collections</span>
        </div>
      </div>
    </a>
  );
}

interface BrandShowcaseSectionProps {
  headingId: string;
  kicker: string;
  title: string;
  description: string;
  brands: readonly DirectoryBrand[];
  dark?: boolean;
  actionHref?: string;
  actionLabel?: string;
}

function BrandShowcaseSection({
  headingId,
  kicker,
  title,
  description,
  brands,
  dark = false,
  actionHref,
  actionLabel,
}: BrandShowcaseSectionProps) {
  return (
    <section
      className={
        dark
          ? 'section-space border-y border-stone-200 bg-[#f7f4ef]'
          : 'section-space'
      }
      aria-labelledby={headingId}
    >
      {dark ? (
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            headingId={headingId}
            kicker={kicker}
            title={title}
            description={description}
            action={
              actionHref && actionLabel ? (
                <SectionLink href={actionHref}>{actionLabel}</SectionLink>
              ) : undefined
            }
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {brands.map((brand) => (
              <BrandCard key={brand.slug} brand={brand} />
            ))}
          </div>
        </div>
      ) : (
        <>
          <SectionHeading
            headingId={headingId}
            kicker={kicker}
            title={title}
            description={description}
            action={
              actionHref && actionLabel ? (
                <SectionLink href={actionHref}>{actionLabel}</SectionLink>
              ) : undefined
            }
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {brands.map((brand) => (
              <BrandCard key={brand.slug} brand={brand} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

/** 03 — Featured fashion brands. */
export function FeaturedBrandsSection() {
  return (
    <BrandShowcaseSection
      headingId="featured-brands-heading"
      kicker="House Spotlight"
      title="Featured Fashion Brands"
      description="Established houses and independent labels hand-picked by the Adorzia editorial team."
      brands={FEATURED_BRANDS}
      actionHref="/brands?sort=featured#all-brands"
      actionLabel="View all brands"
    />
  );
}

/** 04 — Established fashion houses. */
export function EstablishedHousesSection() {
  return (
    <BrandShowcaseSection
      headingId="established-houses-heading"
      kicker="The Houses"
      title="Established Fashion Houses"
      description="Houses with a proven archive, a distinct signature and a long record of credited collections."
      brands={ESTABLISHED_BRANDS}
      dark
    />
  );
}

/** 05 — Emerging fashion brands. */
export function EmergingBrandsSection() {
  return (
    <BrandShowcaseSection
      headingId="emerging-brands-heading"
      kicker="Rising Labels"
      title="Emerging Fashion Brands"
      description="New houses building a distinct point of view, one considered collection at a time."
      brands={EMERGING_BRANDS}
    />
  );
}

/** 06 — Independent designer labels. */
export function IndependentLabelsSection() {
  return (
    <BrandShowcaseSection
      headingId="independent-labels-heading"
      kicker="Independent Spirit"
      title="Independent Designer Labels"
      description="Designer-led labels with a hands-on studio practice and an independent point of view."
      brands={INDEPENDENT_LABELS}
      dark
    />
  );
}

/** 07 — Brands by category. */
export function BrandCategoriesSection() {
  return (
    <section
      className="section-space"
      aria-labelledby="brand-categories-heading"
    >
      <SectionHeading
        headingId="brand-categories-heading"
        kicker="By Discipline"
        title="Brands by Category"
        description="Explore fashion houses by their discipline, from couture and bridal to heritage craft and accessories."
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {BRAND_CATEGORY_SUMMARIES.map((summary) => (
          <a
            key={summary.category}
            href={summary.href}
            className="group flex flex-col rounded-2xl border border-stone-200 bg-white p-6 transition duration-300 hover:-translate-y-0.5 hover:border-[#c6a76d] hover:shadow-md"
          >
            <span className="flex items-center justify-between gap-3">
              <span className="font-display text-2xl">{summary.category}</span>
              <span className="rounded-full bg-[#f4ece2] px-2.5 py-1 text-[.6rem] font-semibold uppercase tracking-[.12em] text-[#800020]">
                {summary.count}
              </span>
            </span>
            <span className="mt-2 flex-1 text-sm leading-6 text-stone-600">
              {summary.description}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

/** 08 — Brands by location. */
export function BrandLocationsSection() {
  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="brand-locations-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="brand-locations-heading"
          kicker="Around the World"
          title="Brands by Location"
          description="Discover fashion houses by the city they call home."
        />

        <div className="mt-8 flex flex-wrap gap-3">
          {BRAND_LOCATIONS.map((location) => (
            <a
              key={location.city}
              href={location.href}
              className="group inline-flex items-center gap-4 rounded-2xl border border-stone-200 bg-white px-5 py-3.5 transition duration-300 hover:-translate-y-0.5 hover:border-[#c6a76d] hover:shadow-md"
            >
              <span>
                <span className="block font-display text-xl">
                  {location.city}
                </span>
                <span className="block text-xs text-stone-500">
                  {location.country}
                </span>
              </span>
              <span className="rounded-full bg-[#f4ece2] px-2.5 py-1 text-[.6rem] font-semibold uppercase tracking-[.12em] text-[#800020]">
                {location.count} {location.count === 1 ? 'brand' : 'brands'}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
