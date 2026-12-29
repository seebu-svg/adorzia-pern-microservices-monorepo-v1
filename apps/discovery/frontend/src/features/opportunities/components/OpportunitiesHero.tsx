import { BadgeCheck } from 'lucide-react';

import {
  FEATURED_OPPORTUNITIES,
  OPPORTUNITY_DIRECTORY,
  OPPORTUNITY_TYPES,
  REMOTE_OPPORTUNITIES,
} from '../../../data/opportunities';

const HERO_PREVIEW = FEATURED_OPPORTUNITIES[0] ?? OPPORTUNITY_DIRECTORY[0];

/** 01: Hero and page introduction for Open Collaboration Opportunities. */
export function OpportunitiesHero() {
  const stats = [
    { label: 'Open opportunities', value: OPPORTUNITY_DIRECTORY.length },
    { label: 'Opportunity types', value: OPPORTUNITY_TYPES.length },
    { label: 'Remote roles', value: REMOTE_OPPORTUNITIES.length },
    { label: 'Featured', value: FEATURED_OPPORTUNITIES.length },
  ];

  return (
    <section
      className="opportunities-hero hero-main hero-panel overflow-hidden rounded-[2rem] p-5 text-white sm:p-7 lg:p-8"
      aria-labelledby="opportunities-hero-heading"
    >
      <div className="grid h-full items-center gap-6 lg:grid-cols-[1.15fr_.85fr] lg:gap-8">
        <div>
          <p className="eyebrow hero-kicker hero-kicker-gold">
            Open Collaboration Opportunities
          </p>
          <h1
            id="opportunities-hero-heading"
            className="editorial-heading mt-2 max-w-2xl text-2xl leading-[1.02] sm:text-3xl lg:text-4xl xl:text-5xl"
          >
            Where Designers Meet Their Next Opportunity.
          </h1>
          <span
            aria-hidden="true"
            className="mt-3 block h-px w-16 bg-gradient-to-r from-[#e2c992] to-transparent"
          />
          <p className="mt-3 max-w-xl line-clamp-2 text-xs leading-5 text-white/70 sm:text-sm sm:leading-6 lg:line-clamp-3">
            Discover paid design projects, freelance engagements, full-time
            positions, internships and design commissions from fashion houses
            and independent studios, including roles open to remote
            collaboration.
          </p>

          <div className="mt-4 flex flex-wrap gap-2.5">
            <a className="cta-light" href="#opportunity-search">
              Search Opportunities
            </a>
            <a className="cta-outline" href="#featured-opportunities">
              See Featured Opportunities
            </a>
          </div>

          <dl className="mt-4 hidden grid-cols-4 gap-4 border-t border-white/10 pt-3 sm:grid">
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

        {HERO_PREVIEW ? (
          <a
            href={`/opportunities/${HERO_PREVIEW.slug}`}
            className="group hidden overflow-hidden rounded-[1.75rem] border border-white/15 bg-white/5 p-2.5 backdrop-blur-sm transition duration-300 hover:border-[#c6a76d]/70 hover:bg-white/[0.07] lg:block"
          >
            <div
              className={`relative flex h-40 items-end overflow-hidden rounded-[1.35rem] bg-gradient-to-br ${HERO_PREVIEW.tone} p-4`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 border border-white/15"
              />
              <span className="relative z-[2] inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] text-white backdrop-blur-sm">
                <BadgeCheck aria-hidden="true" className="size-3.5" />
                Featured · {HERO_PREVIEW.type}
              </span>
            </div>
            <div className="px-2 pb-1 pt-3">
              <div>
                <p className="font-display text-xl text-white transition group-hover:text-[#e2c992]">
                  {HERO_PREVIEW.title}
                </p>
                <p className="mt-1 text-xs text-white/60">
                  {HERO_PREVIEW.organisation} · {HERO_PREVIEW.location}
                </p>
              </div>
              <p className="mt-2 text-xs leading-5 text-white/60">
                {HERO_PREVIEW.compensation} · {HERO_PREVIEW.commitment}
              </p>
            </div>
          </a>
        ) : null}
      </div>
    </section>
  );
}
