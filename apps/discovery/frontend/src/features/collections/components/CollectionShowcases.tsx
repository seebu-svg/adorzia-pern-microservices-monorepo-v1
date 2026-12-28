import { ArrowUpRight } from 'lucide-react';

import {
  BRIDAL_COLLECTIONS,
  COUTURE_COLLECTIONS,
  FEATURED_COLLECTIONS,
  LATEST_COLLECTIONS,
  LUXURY_PRET_COLLECTIONS,
  MENSWEAR_COLLECTIONS,
  READY_TO_WEAR_COLLECTIONS,
  SEASONAL_COLLECTIONS,
  TEXTILE_DESIGN_COLLECTIONS,
  TRENDING_COLLECTIONS,
  collectionCategoryHref,
  formatCollectionHouse,
  type CollectionCategory,
  type DirectoryCollection,
} from '../../../data/collections';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';

export interface CollectionCardProps {
  collection: DirectoryCollection;
  index?: number;
}

/** Shared editorial card used across the collection showcases. */
export function CollectionCard({ collection, index = 0 }: CollectionCardProps) {
  return (
    <a
      href={`/collections/${collection.slug}`}
      className="collection-card group"
    >
      <div
        className={`collection-art relative bg-gradient-to-br ${collection.tone}`}
      >
        <span className="collection-shape" />
        <span className="absolute left-4 top-4 z-[2] rounded-full bg-black/25 px-3 py-1 text-[.6rem] uppercase tracking-[.16em] text-white backdrop-blur-sm">
          {collection.category}
        </span>
        <span className="collection-number">COLLECTION 0{index + 1}</span>
        <ArrowUpRight
          aria-hidden="true"
          className="absolute right-5 top-5 z-[2] size-5 text-white/80"
        />
      </div>
      <div className="pt-4">
        <p className="font-display text-2xl">{collection.name}</p>
        <p className="mt-1 text-sm text-stone-500">
          {formatCollectionHouse(collection)}
          <span className="px-1">·</span>
          {collection.season}
        </p>
        <p className="mt-2 text-sm leading-6 text-stone-600">
          {collection.description}
        </p>
        <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[.64rem] uppercase tracking-[.14em] text-stone-400">
          <span>{collection.lookCount} looks</span>
          {collection.independent ? (
            <span className="text-[#800020]">Independent designer</span>
          ) : null}
          {collection.collaborative ? (
            <span className="text-[#800020]">Brand × Designer</span>
          ) : null}
        </p>
      </div>
    </a>
  );
}

/* -------------------------------------------------------------------------- */
/* 03–06 — Curated showcases                                                  */
/* -------------------------------------------------------------------------- */

/** 03 — Featured collections. */
export function FeaturedCollectionsSection() {
  return (
    <section
      className="section-space"
      aria-labelledby="featured-collections-heading"
    >
      <SectionHeading
        headingId="featured-collections-heading"
        kicker="Curated Highlights"
        title="Featured Collections"
        description="Standout collections selected by the Adorzia editorial team — from hand-finished couture to independent ready-to-wear and textile experiments."
        action={
          <SectionLink href="#all-collections">
            Explore All Collections
          </SectionLink>
        }
      />

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURED_COLLECTIONS.map((collection, index) => (
          <CollectionCard
            key={collection.slug}
            collection={collection}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}

/** 04 — Latest collections. */
export function LatestCollectionsSection() {
  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="latest-collections-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="latest-collections-heading"
          kicker="Fresh From the Atelier"
          title="Latest Collections"
          description="The newest collections published by fashion houses and independent designers on Adorzia — each with its creative credits attached."
          action={
            <SectionLink href="/collections?sort=newest#all-collections">
              Browse Newest First
            </SectionLink>
          }
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {LATEST_COLLECTIONS.map((collection, index) => (
            <CollectionCard
              key={collection.slug}
              collection={collection}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/** 05 — Trending collections. */
export function TrendingCollectionsSection() {
  return (
    <section
      className="section-space"
      aria-labelledby="trending-collections-heading"
    >
      <SectionHeading
        headingId="trending-collections-heading"
        kicker="Making Waves"
        title="Trending Collections"
        description="Collections gathering attention across the community — saved, shared and studied by designers, stylists and fashion lovers."
        action={
          <SectionLink href="/collections?sort=looks#all-collections">
            View Most Looks
          </SectionLink>
        }
      />

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {TRENDING_COLLECTIONS.map((collection, index) => (
          <CollectionCard
            key={collection.slug}
            collection={collection}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}

/** 06 — Seasonal collections. */
export function SeasonalCollectionsSection() {
  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="seasonal-collections-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="seasonal-collections-heading"
          kicker="This Season"
          title="Seasonal Collections"
          description="Spring / Summer 2026 and Resort 2026 releases — the current season as imagined by fashion houses and independent studios."
          action={
            <SectionLink href="#all-collections">
              Browse All Seasons
            </SectionLink>
          }
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SEASONAL_COLLECTIONS.map((collection, index) => (
            <CollectionCard
              key={collection.slug}
              collection={collection}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 07–12 — Collections by discipline                                          */
/* -------------------------------------------------------------------------- */

interface CategoryCollectionSectionProps {
  headingId: string;
  kicker: string;
  title: string;
  description: string;
  category: CollectionCategory;
  collections: readonly DirectoryCollection[];
  muted?: boolean;
}

function CategoryCollectionSection({
  headingId,
  kicker,
  title,
  description,
  category,
  collections,
  muted = false,
}: CategoryCollectionSectionProps) {
  const content = (
    <>
      <SectionHeading
        headingId={headingId}
        kicker={kicker}
        title={title}
        description={description}
        action={
          <SectionLink href={collectionCategoryHref(category)}>
            View all {title.replace(' Collections', '').toLowerCase()}{' '}
            collections
          </SectionLink>
        }
      />

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {collections.map((collection, index) => (
          <CollectionCard
            key={collection.slug}
            collection={collection}
            index={index}
          />
        ))}
      </div>
    </>
  );

  return (
    <section
      className={`section-space ${
        muted ? 'border-y border-stone-200 bg-[#f7f4ef]' : ''
      }`}
      aria-labelledby={headingId}
    >
      {muted ? <div className="mx-auto max-w-6xl">{content}</div> : content}
    </section>
  );
}

/** 07 — Bridal collections. */
export function BridalCollectionsSection() {
  return (
    <CategoryCollectionSection
      headingId="bridal-collections-heading"
      kicker="Walk Down the Aisle"
      title="Bridal Collections"
      description="Ceremonial and wedding collections with a contemporary signature — from hand-embroidered veils to sculpted gowns."
      category="Bridal"
      collections={BRIDAL_COLLECTIONS}
    />
  );
}

/** 08 — Couture collections. */
export function CoutureCollectionsSection() {
  return (
    <CategoryCollectionSection
      headingId="couture-collections-heading"
      kicker="The Highest Craft"
      title="Couture Collections"
      description="Hand-finished, made-to-measure pieces built around the individual — the pinnacle of atelier craft on Adorzia."
      category="Couture"
      collections={COUTURE_COLLECTIONS}
      muted
    />
  );
}

/** 09 — Luxury pret collections. */
export function LuxuryPretCollectionsSection() {
  return (
    <CategoryCollectionSection
      headingId="luxury-pret-collections-heading"
      kicker="Everyday Occasion"
      title="Luxury Pret Collections"
      description="Elevated occasion and everyday dressing in limited runs — embroidery, drape and modern modest luxury."
      category="Luxury Pret"
      collections={LUXURY_PRET_COLLECTIONS}
    />
  );
}

/** 10 — Ready-to-wear collections. */
export function ReadyToWearCollectionsSection() {
  return (
    <CategoryCollectionSection
      headingId="ready-to-wear-collections-heading"
      kicker="Made for Every Day"
      title="Ready-to-Wear Collections"
      description="Considered wardrobes for the rhythm of real life — tailoring, separates and quiet essentials from houses and independent studios."
      category="Ready-to-Wear"
      collections={READY_TO_WEAR_COLLECTIONS}
      muted
    />
  );
}

/** 11 — Menswear collections. */
export function MenswearCollectionsSection() {
  return (
    <CategoryCollectionSection
      headingId="menswear-collections-heading"
      kicker="The Modern Wardrobe"
      title="Menswear Collections"
      description="Tailoring, modern silhouettes and a distinct house signature — from structured suiting to experimental proportion studies."
      category="Menswear"
      collections={MENSWEAR_COLLECTIONS}
    />
  );
}

/** 12 — Textile design collections. */
export function TextileDesignCollectionsSection() {
  return (
    <CategoryCollectionSection
      headingId="textile-design-collections-heading"
      kicker="Material & Craft"
      title="Textile Design Collections"
      description="Material-led collections rooted in handwork, natural dye and living weaving traditions."
      category="Textile Design"
      collections={TEXTILE_DESIGN_COLLECTIONS}
      muted
    />
  );
}
