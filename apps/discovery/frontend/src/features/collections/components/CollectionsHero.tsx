import {
  COLLECTION_CATEGORIES,
  COLLECTION_DIRECTORY,
  COLLECTION_SEASONS,
  formatCollectionHouse,
  getCollectionBySlug,
} from '../../../data/collections';
import { HERO_IMAGES } from '../../../data/heroImages';

const HERO_PREVIEW =
  COLLECTION_DIRECTORY.find((collection) => collection.featured) ??
  COLLECTION_DIRECTORY[0];

const LOOK_PREVIEWS = [
  {
    collection: getCollectionBySlug('atelier-no-9') ?? HERO_PREVIEW,
    image: HERO_IMAGES.collectionsLooks[0],
    alt: 'Model in a tailored burgundy evening dress backstage',
  },
  {
    collection: getCollectionBySlug('the-quiet-form') ?? HERO_PREVIEW,
    image: HERO_IMAGES.collectionsLooks[1],
    alt: 'Model in a charcoal double-breasted suit in a gallery',
  },
] as const;

/** 01: Immersive lookbook hero for Discover Collections. */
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
      className="hero-bleed hero-panel bg-[#141110]"
      aria-labelledby="collections-hero-heading"
    >
      <div className="hero-main grid grid-cols-1 grid-rows-1 overflow-hidden text-white">
        <img
          src={HERO_IMAGES.collectionsCover}
          alt="Model in a sculptural dark brown and champagne tulle gown in a concrete hall"
          className="col-start-1 row-start-1 size-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="col-start-1 row-start-1 bg-gradient-to-r from-[#121212]/75 via-[#121212]/40 to-[#121212]/5"
        />
        <div
          aria-hidden="true"
          className="col-start-1 row-start-1 bg-gradient-to-t from-[#121212]/60 via-transparent to-[#121212]/10"
        />

        <div className="col-start-1 row-start-1 mx-auto flex w-full max-w-[90rem] flex-col justify-center gap-5 px-6 py-6 sm:px-10 sm:py-7 lg:flex-row lg:items-end lg:justify-between lg:px-14 lg:py-8 2xl:px-16">
          <div className="flex max-w-2xl flex-col justify-end border-l border-[#c6a76d]/45 pl-5 sm:pl-6">
            <p className="eyebrow hero-kicker hero-kicker-gold">
              Discover Collections
            </p>
            <h1
              id="collections-hero-heading"
              className="editorial-heading mt-3 text-3xl leading-[1.02] text-white sm:text-4xl lg:text-5xl xl:text-6xl"
            >
              Discover the Collections Shaping Fashion.
            </h1>
            <p className="mt-3 max-w-xl line-clamp-2 text-xs leading-5 text-white/75 sm:text-sm sm:leading-6 lg:line-clamp-3">
              Explore couture, bridal, luxury pret, ready-to-wear, menswear and
              textile design collections from fashion houses and independent
              designers, each with its seasons, creative credits and the people
              who made it.
            </p>

            <div className="mt-4 flex flex-wrap gap-2.5">
              <a className="cta-light" href="#all-collections">
                Explore the Directory
              </a>
              <a className="cta-outline" href="/brands">
                Explore Fashion Brands
              </a>
            </div>

            <dl className="mt-4 hidden max-w-xl grid-cols-4 gap-4 border-t border-white/15 pt-3 sm:grid">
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

          <div className="hidden shrink-0 gap-4 lg:flex">
            {LOOK_PREVIEWS.map((look, index) =>
              look.collection ? (
                <a
                  key={look.collection.slug}
                  href={`/collections/${look.collection.slug}`}
                  className="group block w-36"
                >
                  <div className="grid aspect-[3/4] grid-cols-1 grid-rows-1 overflow-hidden rounded-[1.1rem] border border-[#c6a76d]/30 bg-[#1c1c1c] p-1 transition-colors duration-300 group-hover:border-[#e2c992]/70">
                    <img
                      src={look.image}
                      alt={look.alt}
                      loading="lazy"
                      className="col-start-1 row-start-1 size-full rounded-[.85rem] object-cover object-center transition duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </div>
                  <p className="mt-2 text-[.58rem] uppercase tracking-[.16em] text-[#e2c992]">
                    Look 0{index + 1} · {look.collection.category}
                  </p>
                  <p className="mt-1 font-display text-base text-white">
                    {look.collection.name}
                  </p>
                  <p className="text-xs text-white/55">
                    {formatCollectionHouse(look.collection)}
                  </p>
                </a>
              ) : null,
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
