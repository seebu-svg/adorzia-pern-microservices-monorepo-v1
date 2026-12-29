import { BadgeCheck } from 'lucide-react';

import {
  EMERGING_TALENTS,
  FASHION_GRADUATES,
  FASHION_STUDENTS,
  FEATURED_EMERGING_DESIGNERS,
  INDEPENDENT_DESIGNERS,
} from '../../../../data/emergingTalent';
import { appUrls } from '../../../../utils/env';

const studioUrl = appUrls.studio;
const HERO_PREVIEW = FEATURED_EMERGING_DESIGNERS[0] ?? EMERGING_TALENTS[0];

/** 01: Hero and page introduction for Emerging Talent. */
export function EmergingTalentHero() {
  const stats = [
    { label: 'Emerging talents', value: EMERGING_TALENTS.length },
    { label: 'Independent studios', value: INDEPENDENT_DESIGNERS.length },
    { label: 'Fashion students', value: FASHION_STUDENTS.length },
    { label: 'New graduates', value: FASHION_GRADUATES.length },
  ];

  return (
    <section
      className="emerging-talent-hero hero-main hero-panel overflow-hidden rounded-[2rem] p-5 text-white sm:p-7 lg:p-8"
      aria-labelledby="emerging-hero-heading"
    >
      <div className="grid h-full items-center gap-6 lg:grid-cols-[1.15fr_.85fr] lg:gap-8">
        <div>
          <p className="eyebrow hero-kicker hero-kicker-gold">
            Emerging Talent
          </p>
          <h1
            id="emerging-hero-heading"
            className="editorial-heading mt-2 max-w-2xl text-2xl leading-[1.02] sm:text-3xl lg:text-4xl xl:text-5xl"
          >
            The Next Generation of Fashion Talent.
          </h1>
          <span
            aria-hidden="true"
            className="mt-3 block h-px w-16 bg-gradient-to-r from-[#e2c992] to-transparent"
          />
          <p className="mt-3 max-w-xl line-clamp-2 text-xs leading-5 text-white/70 sm:text-sm sm:leading-6 lg:line-clamp-3">
            Meet the emerging designers, independent creatives, fashion students
            and new graduates shaping what comes next. Explore their debut
            collections, original sketches, creative portfolios and the
            recognition they are gathering along the way.
          </p>

          <div className="mt-4 flex flex-wrap gap-2.5">
            <a className="cta-light" href="#emerging-talent-directory">
              Explore the Directory
            </a>
            <a className="cta-outline" href={`${studioUrl}/join`}>
              Join as Designer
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
            href={`/designers/${HERO_PREVIEW.slug}`}
            className="group hidden overflow-hidden rounded-[1.75rem] border border-white/15 bg-white/5 p-2.5 backdrop-blur-sm transition duration-300 hover:border-[#c6a76d]/70 hover:bg-white/[0.07] lg:block"
          >
            <div
              className={`portrait-art portrait-art-hero relative overflow-hidden rounded-[1.35rem] bg-gradient-to-br ${HERO_PREVIEW.tone}`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 z-[1] border border-white/15"
              />
              <span className="portrait-initials">{HERO_PREVIEW.mark}</span>
              <span className="portrait-index">
                01 / {String(EMERGING_TALENTS.length).padStart(2, '0')}
              </span>
              <span className="absolute right-4 top-4 z-[2] inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] text-white backdrop-blur-sm">
                Emerging talent
              </span>
            </div>
            <div className="px-2 pb-1 pt-3">
              <p className="flex items-center gap-1.5 font-display text-xl text-white transition group-hover:text-[#e2c992]">
                {HERO_PREVIEW.name}
                {HERO_PREVIEW.verified ? (
                  <BadgeCheck
                    aria-hidden="true"
                    className="size-4 fill-[#e2c992] text-[#1c1c1c]"
                  />
                ) : null}
              </p>
              <p className="mt-1 text-xs text-white/60">
                {HERO_PREVIEW.specialisation} · {HERO_PREVIEW.city},{' '}
                {HERO_PREVIEW.country}
              </p>
            </div>
          </a>
        ) : null}
      </div>
    </section>
  );
}
