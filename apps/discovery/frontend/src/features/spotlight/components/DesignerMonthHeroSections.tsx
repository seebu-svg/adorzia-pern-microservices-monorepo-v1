import { BadgeCheck, Crown } from 'lucide-react';

import {
  CREATIVE_JOURNEY,
  DESIGNER_BIOGRAPHY,
  DESIGNER_PORTRAIT,
} from '../../../data/designerOfTheMonth';
import { formatDesignerPlace } from '../../../data/designers';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';

/** 01: Designer Portrait. */
export function DesignerPortraitSection() {
  const portrait = DESIGNER_PORTRAIT;
  const designer = portrait.designer;

  return (
    <section
      id="designer-portrait"
      className="pt-6 sm:pt-8"
      aria-labelledby="designer-portrait-heading"
    >
      <div className="spotlight-hero hero-panel overflow-hidden rounded-[2rem] p-5 text-white sm:p-8 lg:p-10">
        <div>
          <SectionHeading
            headingId="designer-portrait-heading"
            kicker={`${portrait.eyebrow} · ${portrait.month}`}
            title="Designer Portrait"
            description={portrait.description}
            tone="dark"
            action={
              <SectionLink href="/spotlight" tone="dark">
                Back to Spotlight
              </SectionLink>
            }
          />

          <div className="mt-6 grid items-stretch gap-5 lg:mt-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-6">
            <div className="overflow-hidden rounded-[1.75rem] border border-white/15 bg-white/5 p-2.5 backdrop-blur-sm">
              <div
                className={`portrait-art portrait-art-portrait relative overflow-hidden rounded-[1.35rem] bg-gradient-to-br ${designer.tone}`}
              >
                <span className="portrait-initials">{designer.mark}</span>
                <span className="portrait-index">{portrait.month}</span>
                <span className="absolute right-4 top-4 z-[2] inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] text-white backdrop-blur-sm">
                  <Crown aria-hidden="true" className="size-3.5" />
                  Designer of the Month
                </span>
              </div>
              <div className="px-2.5 pb-1.5 pt-3">
                <p className="text-[.58rem] uppercase tracking-[.18em] text-white/45">
                  Spotlight citation
                </p>
                <p className="mt-1.5 text-xs leading-5 text-white/70">
                  {portrait.citation}
                </p>
              </div>
            </div>

            <div className="flex flex-col rounded-[1.75rem] border border-white/15 bg-white/5 p-5 backdrop-blur-sm sm:p-7">
              <p className="eyebrow text-[#e2c992]">
                {portrait.eyebrow} · {portrait.edition}
              </p>
              <h1 className="editorial-heading mt-2 text-3xl leading-tight text-white sm:text-4xl">
                {designer.name}
                {designer.verified ? (
                  <BadgeCheck
                    aria-hidden="true"
                    className="ml-2 inline size-6 fill-[#e2c992] text-[#1c1c1c]"
                  />
                ) : null}
              </h1>
              <p className="mt-2 text-sm text-white/60">
                {designer.specialisation} · {formatDesignerPlace(designer)}
              </p>
              <p className="mt-3 text-sm leading-6 text-white/70">
                {designer.tagline}
              </p>

              <blockquote className="mt-4 border-l-2 border-[#c6a76d] pl-4 font-display text-xl italic leading-snug text-[#e2c992]">
                “{portrait.quote}”
              </blockquote>

              <p className="mt-3 text-xs leading-6 text-white/60 sm:text-sm">
                {portrait.spotlightNote}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {portrait.badges.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] text-white/70"
                  >
                    {badge}
                  </span>
                ))}
              </div>

              <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-white/10 pt-4 sm:grid-cols-4">
                {portrait.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="text-[.58rem] uppercase tracking-[.16em] text-white/50">
                      {stat.label}
                    </dt>
                    <dd className="mt-1 font-display text-2xl text-[#e2c992]">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-auto flex flex-wrap gap-3 pt-5">
                <a className="cta-light" href={portrait.profileHref}>
                  View Designer Profile
                </a>
                <a className="cta-outline" href={portrait.collectionHref}>
                  Explore {portrait.collectionName}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** 02: Designer Biography. */
export function DesignerBiographySection() {
  const biography = DESIGNER_BIOGRAPHY;
  const designer = DESIGNER_PORTRAIT.designer;

  return (
    <section
      id="designer-biography"
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="designer-biography-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="designer-biography-heading"
          kicker="The Story Behind the Work"
          title="Designer Biography"
          description={`Who ${designer.name} is, how the practice took shape and the ideas that guide every collection.`}
          action={
            <SectionLink href="/designers">Explore Designers</SectionLink>
          }
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <div className="space-y-5 text-base leading-8 text-stone-600">
              {biography.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <blockquote className="mt-8 border-l-2 border-[#c6a76d] pl-5">
              <p className="font-display text-2xl italic leading-snug text-stone-800">
                “{biography.quote}”
              </p>
              <footer className="mt-2 text-xs uppercase tracking-[.16em] text-stone-500">
                {designer.name}
              </footer>
            </blockquote>

            <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-6">
              <p className="eyebrow text-[#800020]">Spotlight citation</p>
              <p className="mt-3 text-base leading-7 text-stone-700">
                {biography.spotlightNote}
              </p>
              <p className="mt-5 text-[.62rem] font-semibold uppercase tracking-[.18em] text-stone-400">
                What caught the panel’s eye
              </p>
              <ul className="mt-3 space-y-2.5">
                {biography.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm leading-6 text-stone-700"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 flex-none rounded-full bg-[#800020]"
                    />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="h-fit space-y-5">
            <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
              <p className="eyebrow">At a Glance</p>
              <dl className="mt-5 grid gap-3 text-sm">
                {biography.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-start justify-between gap-4 border-b border-stone-100 pb-3 last:border-b-0 last:pb-0"
                  >
                    <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                      {fact.label}
                    </dt>
                    <dd className="text-right font-medium text-stone-800">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
              <p className="eyebrow">Signature Style</p>
              <dl className="mt-5 space-y-5">
                {biography.pillars.map((pillar) => (
                  <div
                    key={pillar.label}
                    className="border-b border-stone-100 pb-4 last:border-b-0 last:pb-0"
                  >
                    <dt className="text-[.6rem] font-semibold uppercase tracking-[.16em] text-[#800020]">
                      {pillar.label}
                    </dt>
                    <dd className="mt-2 font-display text-xl leading-7 text-stone-800">
                      {pillar.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

/** 03: Creative Journey. */
export function CreativeJourneySection() {
  const designer = DESIGNER_PORTRAIT.designer;

  return (
    <section
      id="creative-journey"
      className="section-space"
      aria-labelledby="creative-journey-heading"
    >
      <SectionHeading
        headingId="creative-journey-heading"
        kicker="Milestones & Chapters"
        title="Creative Journey"
        description={`The path from first studio to the Spotlight stage: the collections, collaborations and moments that shaped ${designer.name}’s practice.`}
        action={
          <SectionLink href={DESIGNER_PORTRAIT.profileHref}>
            View Full Profile
          </SectionLink>
        }
      />

      <ol className="mt-10 grid gap-5 sm:grid-cols-2">
        {CREATIVE_JOURNEY.map((entry) => (
          <li
            key={`${entry.year}-${entry.title}`}
            className="flex gap-5 rounded-[1.5rem] border border-stone-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-lg"
          >
            <span className="flex-none border-r border-stone-100 pr-5 text-center">
              <span className="block font-display text-3xl leading-none text-[#800020]">
                {entry.year}
              </span>
              <span className="mt-2 block max-w-24 text-[.56rem] font-semibold uppercase leading-4 tracking-[.14em] text-stone-400">
                {entry.stage}
              </span>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-display text-2xl leading-snug">
                {entry.title}
              </span>
              <span className="mt-2 block text-sm leading-6 text-stone-600">
                {entry.description}
              </span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
