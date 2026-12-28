import { ArrowRight, ArrowUpRight, BadgeCheck, Sparkles } from 'lucide-react';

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

/** 01 — Hero and page introduction for Emerging Talent. */
export function EmergingTalentHero() {
  const stats = [
    { label: 'Emerging talents', value: EMERGING_TALENTS.length },
    { label: 'Independent studios', value: INDEPENDENT_DESIGNERS.length },
    { label: 'Fashion students', value: FASHION_STUDENTS.length },
    { label: 'New graduates', value: FASHION_GRADUATES.length },
  ];

  return (
    <section
      className="emerging-talent-hero relative overflow-hidden rounded-[2rem] p-8 text-white sm:p-12 lg:p-16"
      aria-labelledby="emerging-hero-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-32 size-[30rem] rounded-full border border-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/4 size-[26rem] rounded-full bg-[#c6a76d]/20 blur-3xl"
      />

      <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1.15fr_.85fr]">
        <div>
          <p className="eyebrow text-[#e2c992]">Emerging Talent</p>
          <h1
            id="emerging-hero-heading"
            className="editorial-heading mt-3 max-w-2xl text-5xl leading-[1.02] sm:text-6xl lg:text-7xl"
          >
            The Next Generation of Fashion Talent.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/70">
            Meet the emerging designers, independent creatives, fashion students
            and new graduates shaping what comes next. Explore their debut
            collections, original sketches, creative portfolios and the
            recognition they are gathering along the way.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a className="cta-light" href="#emerging-talent-directory">
              Explore the Directory
              <ArrowRight aria-hidden="true" className="size-4" />
            </a>
            <a className="cta-outline" href={`${studioUrl}/join`}>
              Join as Designer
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
            href={`/designers/${HERO_PREVIEW.slug}`}
            className="group block overflow-hidden rounded-[1.75rem] border border-white/15 bg-white/5 p-3 backdrop-blur-sm transition duration-300 hover:border-[#c6a76d]/70"
          >
            <div
              className={`portrait-art portrait-art-compact relative overflow-hidden rounded-[1.35rem] bg-gradient-to-br ${HERO_PREVIEW.tone}`}
            >
              <span className="portrait-initials">{HERO_PREVIEW.mark}</span>
              <span className="portrait-index">
                01 / {String(EMERGING_TALENTS.length).padStart(2, '0')}
              </span>
              <span className="absolute right-4 top-4 z-[2] inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] text-white backdrop-blur-sm">
                <Sparkles aria-hidden="true" className="size-3.5" />
                Emerging talent
              </span>
            </div>
            <div className="flex items-start justify-between gap-4 px-3 pb-2 pt-4">
              <div>
                <p className="flex items-center gap-1.5 font-display text-2xl text-white">
                  {HERO_PREVIEW.name}
                  {HERO_PREVIEW.verified ? (
                    <BadgeCheck
                      aria-hidden="true"
                      className="size-4 fill-[#e2c992] text-[#1c1c1c]"
                    />
                  ) : null}
                </p>
                <p className="mt-1 text-sm text-white/60">
                  {HERO_PREVIEW.specialisation} · {HERO_PREVIEW.city},{' '}
                  {HERO_PREVIEW.country}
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
