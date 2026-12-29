import {
  ACTIVE_COLLABORATIONS,
  COLLABORATION_ARCHIVE,
  COLLABORATION_CAMPAIGNS,
  FEATURED_COLLABORATIONS,
  OPEN_COLLABORATION_OPPORTUNITIES,
} from '../../../data/collaborations';
import { HERO_IMAGES } from '../../../data/heroImages';

const HERO_PREVIEW = FEATURED_COLLABORATIONS[0] ?? ACTIVE_COLLABORATIONS[0];

/** 01: Dual-identity editorial hero for Collaborations. */
export function CollaborationsHero() {
  const stats = [
    { label: 'Live collaborations', value: ACTIVE_COLLABORATIONS.length },
    { label: 'Campaigns', value: COLLABORATION_CAMPAIGNS.length },
    { label: 'Open briefs', value: OPEN_COLLABORATION_OPPORTUNITIES.length },
    { label: 'Archive entries', value: COLLABORATION_ARCHIVE.length },
  ];

  return (
    <section
      className="hero-bleed hero-main hero-panel flex flex-col overflow-hidden bg-[#141112] text-white"
      aria-labelledby="collaborations-hero-heading"
    >
      <div className="mx-auto flex h-full w-full max-w-[90rem] flex-col px-5 py-4 sm:px-10 sm:py-4 lg:px-14 lg:py-5 2xl:px-16">
        <div className="grid min-h-0 flex-1 grid-cols-2 border border-white/10 lg:grid-cols-[minmax(0,1fr)_minmax(24rem,32rem)_minmax(0,1fr)]">
          {HERO_PREVIEW ? (
            <a
              href={HERO_PREVIEW.brand.href}
              className="group relative hidden min-h-0 grid-cols-1 grid-rows-1 overflow-hidden bg-[#1c1c1c] lg:grid"
            >
              <img
                src={HERO_IMAGES.collaborationsHouse}
                alt="Model in an ivory atelier suit at the entrance of a stone fashion house"
                className="col-start-1 row-start-1 size-full object-cover object-center transition duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              <div
                aria-hidden="true"
                className="col-start-1 row-start-1 bg-gradient-to-t from-[#141112]/90 via-transparent to-transparent"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 border border-[#e2c992]/30"
              />
              <div className="relative z-[2] col-start-1 row-start-1 flex flex-col justify-end p-5">
                <p className="text-[.58rem] uppercase tracking-[.18em] text-[#e2c992]">
                  The House
                </p>
                <p className="mt-1 font-display text-xl text-white">
                  {HERO_PREVIEW.brand.name}
                </p>
                <p className="mt-1 text-[.62rem] uppercase tracking-[.14em] text-white/60">
                  {HERO_PREVIEW.brand.role}
                </p>
              </div>
            </a>
          ) : null}

          <div className="order-first col-span-2 flex flex-col justify-center bg-[#1c1a19] p-5 sm:p-6 lg:order-none lg:col-span-1 lg:p-7 xl:p-8">
            <p className="eyebrow hero-kicker hero-kicker-gold">
              Collaborations
            </p>
            <h1
              id="collaborations-hero-heading"
              className="editorial-heading mt-2.5 text-3xl leading-[1.04] text-white sm:text-4xl xl:text-[2.75rem]"
            >
              Where Creative Visions Meet.
            </h1>
            <p className="mt-3 max-w-xl line-clamp-2 text-xs leading-5 text-white/70 sm:text-sm sm:leading-6">
              Discover the capsules, campaigns and creative partnerships formed
              between fashion brands, independent designers and emerging talent,
              each credited and kept in the public record.
            </p>

            <div className="mt-4 flex flex-wrap gap-2.5">
              <a className="cta-light" href="#featured-collaborations">
                Explore Featured Collaborations
              </a>
              <a className="cta-outline" href="#post-collaboration">
                Post a Collaboration
              </a>
            </div>

            <dl className="mt-4 hidden grid-cols-4 gap-4 border-t border-white/10 pt-3 lg:grid">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-[.6rem] uppercase tracking-[.18em] text-white/45">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 font-display text-xl text-[#e2c992] sm:text-2xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {HERO_PREVIEW ? (
            <a
              href={HERO_PREVIEW.designer.href}
              className="group relative hidden min-h-0 grid-cols-1 grid-rows-1 overflow-hidden bg-[#1c1c1c] lg:grid"
            >
              <img
                src={HERO_IMAGES.collaborationsDesigner}
                alt="Designer sketching and draping fabric in a sunlit loft studio"
                className="col-start-1 row-start-1 size-full object-cover object-center transition duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              <div
                aria-hidden="true"
                className="col-start-1 row-start-1 bg-gradient-to-t from-[#141112]/90 via-transparent to-transparent"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 border border-[#e2c992]/30"
              />
              <div className="relative z-[2] col-start-1 row-start-1 flex flex-col justify-end p-5">
                <p className="text-[.58rem] uppercase tracking-[.18em] text-[#e2c992]">
                  The Designer
                </p>
                <p className="mt-1 font-display text-xl text-white">
                  {HERO_PREVIEW.designer.name}
                </p>
                <p className="mt-1 text-[.62rem] uppercase tracking-[.14em] text-white/60">
                  {HERO_PREVIEW.designer.role}
                </p>
              </div>
            </a>
          ) : null}
        </div>

        {HERO_PREVIEW ? (
          <a
            href={`/collaborations/${HERO_PREVIEW.slug}`}
            className="group hidden gap-3 border border-t-0 border-white/10 bg-[#1c1a19] px-5 py-3 transition-colors duration-200 hover:border-[#c6a76d]/40 hover:bg-[#231f1e] sm:flex sm:items-center sm:justify-between sm:px-8 lg:px-10 motion-reduce:transition-none"
          >
            <div className="min-w-0 border-l-2 border-[#c6a76d] pl-4">
              <p className="text-[.6rem] uppercase tracking-[.18em] text-[#e2c992]">
                Featured · {HERO_PREVIEW.year} · {HERO_PREVIEW.kind}
              </p>
              <p className="mt-1 font-display text-lg text-white lg:text-xl">
                {HERO_PREVIEW.title}
              </p>
              <p className="hidden max-w-3xl text-xs leading-5 text-white/65 lg:line-clamp-1 lg:block">
                {HERO_PREVIEW.description}
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-2 text-[.66rem] font-semibold uppercase tracking-[.14em] text-[#e2c992] transition-colors group-hover:text-white">
              Explore the collaboration
            </span>
          </a>
        ) : null}
      </div>
    </section>
  );
}
