import {
  BRAND_CATEGORIES,
  BRAND_DIRECTORY,
  BRAND_LOCATIONS,
  formatBrandPlace,
} from '../../../data/brands';
import { HERO_IMAGES } from '../../../data/heroImages';
import { appUrls } from '../../../utils/env';

const brandsUrl = appUrls.brands;
const TRIPTYCH = BRAND_DIRECTORY.slice(0, 3);

const TRIPTYCH_ALTS = [
  'Model in a tailored ivory coat in a Milanese stone courtyard',
  'Hands weaving cream, ochre and burgundy threads on a wooden loom',
  'Champagne silk couture gown on a dress form in a Parisian atelier',
] as const;

/** 01: Centred editorial hero with an image triptych for Discover Brands. */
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
      className="hero-bleed hero-main hero-panel overflow-hidden bg-white"
      aria-labelledby="brands-hero-heading"
    >
      <div className="mx-auto flex h-full w-full max-w-[90rem] flex-col justify-center px-6 py-6 sm:px-10 sm:py-7 lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-10 lg:px-14 lg:py-8 2xl:px-16">
        <div className="mx-auto max-w-4xl text-center lg:mx-0 lg:text-left">
          <p className="eyebrow hero-kicker hero-kicker-center hero-kicker-burgundy mx-auto w-fit justify-center lg:mx-0 lg:justify-start">
            Discover Brands
          </p>
          <h1
            id="brands-hero-heading"
            className="editorial-heading mt-3 text-3xl leading-[1.02] text-brand-charcoal sm:text-4xl lg:text-5xl"
          >
            Discover the Houses Behind the Fashion.
          </h1>
          <span
            aria-hidden="true"
            className="mx-auto mt-3.5 block h-px w-14 bg-gradient-to-r from-transparent via-[#c6a76d] to-transparent lg:mx-0 lg:bg-gradient-to-r lg:from-[#c6a76d] lg:to-transparent"
          />
          <p className="mx-auto mt-3 max-w-2xl line-clamp-2 text-sm leading-6 text-stone-600 sm:text-base sm:leading-7 lg:mx-0">
            Explore established fashion houses, emerging labels and independent
            studios: their creative identities, latest collections, featured
            collaborations and the designers who bring their vision to life.
          </p>

          <div className="mt-4 flex flex-wrap justify-center gap-2.5 lg:justify-start">
            <a className="cta-primary" href="#all-brands">
              Explore the Directory
            </a>
            <a className="cta-secondary" href={`${brandsUrl}/join`}>
              Join as Brand
            </a>
          </div>

          <dl className="mx-auto mt-4 hidden max-w-2xl grid-cols-4 gap-4 border-t border-[#e6dfd5] pt-3 sm:grid lg:mx-0">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-[.62rem] uppercase tracking-[.18em] text-[#8b7562]">
                  {stat.label}
                </dt>
                <dd className="mt-1 font-display text-xl text-[#800020] sm:text-2xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hidden grid-cols-3 items-start gap-4 lg:grid">
          {TRIPTYCH.map((brand, index) => (
            <a
              key={brand.slug}
              href={`/brands/${brand.slug}`}
              className="group block"
            >
              <div className="relative grid aspect-[3/4] grid-cols-1 grid-rows-1 overflow-hidden bg-[#e9e2d8] p-1.5">
                <img
                  src={
                    HERO_IMAGES.brandsTriptych[index] ??
                    HERO_IMAGES.brandsTriptych[0]
                  }
                  alt={TRIPTYCH_ALTS[index] ?? ''}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  className="col-start-1 row-start-1 size-full rounded-[.85rem] object-cover object-center transition duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-1.5 z-[1] rounded-[.85rem] border border-[#e2c992]/45"
                />
                <span className="absolute left-3 top-3 z-[2] font-logo text-[10px] tracking-[0.2em] text-white/90">
                  0{index + 1}
                </span>
              </div>
              <p className="mt-2 text-[.6rem] uppercase tracking-[.16em] text-[#8b7562]">
                {brand.category}
              </p>
              <p className="mt-1 font-display text-base text-brand-charcoal transition-colors group-hover:text-brand-burgundy sm:text-lg lg:text-xl">
                {brand.name}
              </p>
              <p className="mt-1 text-xs text-stone-500">
                {formatBrandPlace(brand)}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
