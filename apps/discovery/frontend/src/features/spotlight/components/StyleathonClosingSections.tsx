import { CheckCircle2 } from 'lucide-react';

import { styleathonHref } from '../../../data/landing';
import {
  ENTER_COMPETITION,
  PREVIOUS_EDITIONS,
  VISIT_STYLEATHON,
} from '../../../data/styleathonShowcase';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';

/** 07: Previous Editions. */
export function PreviousEditionsSection() {
  return (
    <section
      id="previous-editions"
      className="section-space"
      aria-labelledby="previous-editions-heading"
    >
      <SectionHeading
        headingId="previous-editions-heading"
        kicker="A Look Back"
        title="Previous Editions"
        description="Every Styleathon edition leaves a record: the themes, the briefs and the designers who carried them forward."
        action={
          <SectionLink href={styleathonHref}>Visit Styleathon</SectionLink>
        }
      />

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {PREVIOUS_EDITIONS.map((edition) => (
          <article
            key={edition.id}
            className="flex flex-col rounded-[1.5rem] border border-stone-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-lg sm:p-7"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                  {edition.season}
                </p>
                <p className="mt-1 font-display text-5xl leading-none text-[#800020]">
                  {edition.year}
                </p>
              </div>
              <span className="rounded-full border border-[#c6a76d]/50 bg-[#f8f5ef] px-3 py-1 text-[.6rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                {edition.theme}
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl leading-snug">
              {edition.title}
            </h3>
            <p className="mt-2 text-sm leading-7 text-stone-600">
              {edition.description}
            </p>

            <dl className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[#f8f5ef] p-3.5">
                <dt className="text-[.58rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                  Entries
                </dt>
                <dd className="mt-1 font-display text-xl text-stone-800">
                  {edition.entries}
                </dd>
              </div>
              <div className="rounded-2xl bg-[#f8f5ef] p-3.5">
                <dt className="text-[.58rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                  Challenges
                </dt>
                <dd className="mt-1 font-display text-xl text-stone-800">
                  {edition.challengeCount}{' '}
                  {edition.challengeCount === 1 ? 'challenge' : 'challenges'}
                </dd>
              </div>
            </dl>

            <div className="mt-5">
              <p className="text-[.6rem] font-semibold uppercase tracking-[.18em] text-stone-400">
                Edition winners
              </p>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {edition.winners.map((winner) => (
                  <li key={winner.slug}>
                    <a
                      href={winner.href}
                      className="inline-flex rounded-full border border-stone-200 px-2.5 py-1 text-xs text-stone-600 transition hover:border-[#c6a76d] hover:text-[#800020]"
                    >
                      {winner.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5">
              <p className="text-[.6rem] font-semibold uppercase tracking-[.18em] text-stone-400">
                Briefs &amp; highlights
              </p>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {edition.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="rounded-full bg-[#f8f5ef] px-2.5 py-1 text-[.68rem] uppercase tracking-[.08em] text-stone-500"
                  >
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-auto pt-6">
              <div className="flex items-center justify-between gap-3 border-t border-stone-100 pt-5">
                <SectionLink href={edition.href}>
                  Explore the Edition
                </SectionLink>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/** 08: Visit Styleathon. */
export function VisitStyleathonSection() {
  return (
    <section
      id="visit-styleathon"
      className="section-space"
      aria-labelledby="visit-styleathon-heading"
    >
      <div className="styleathon-panel relative overflow-hidden rounded-[2rem] p-8 text-white sm:p-12 lg:p-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 size-[30rem] rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 left-1/4 size-[26rem] rounded-full bg-[#800020]/25 blur-3xl"
        />

        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <SectionHeading
              headingId="visit-styleathon-heading"
              kicker={VISIT_STYLEATHON.eyebrow}
              title={VISIT_STYLEATHON.title}
              description={VISIT_STYLEATHON.description}
              tone="dark"
            />

            <div className="mt-8 flex flex-wrap gap-3">
              <a className="cta-light" href={VISIT_STYLEATHON.primaryHref}>
                {VISIT_STYLEATHON.primaryLabel}
              </a>
              <a className="cta-outline" href={VISIT_STYLEATHON.secondaryHref}>
                {VISIT_STYLEATHON.secondaryLabel}
              </a>
            </div>
          </div>

          <div>
            <ul className="space-y-3">
              {VISIT_STYLEATHON.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition duration-300 hover:border-[#c6a76d]/70 hover:bg-white/10"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 size-4 flex-none text-[#e2c992]"
                  />
                  <span className="text-sm leading-6 text-white/70">
                    {highlight}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mt-5 grid grid-cols-2 gap-3">
              {VISIT_STYLEATHON.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-black/20 p-4"
                >
                  <dt className="text-[.58rem] font-semibold uppercase tracking-[.16em] text-white/45">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 font-display text-3xl text-[#e2c992]">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

/** 09: Enter Competition. */
export function EnterCompetitionSection() {
  return (
    <section
      id="enter-competition"
      className="section-space"
      aria-labelledby="enter-competition-heading"
    >
      <div className="spotlight-hero relative overflow-hidden rounded-[2rem] p-8 text-white sm:p-12 lg:p-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 size-[30rem] rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 left-1/4 size-[26rem] rounded-full bg-[#800020]/25 blur-3xl"
        />

        <div className="relative z-10">
          <SectionHeading
            headingId="enter-competition-heading"
            kicker={ENTER_COMPETITION.eyebrow}
            title={ENTER_COMPETITION.title}
            description={ENTER_COMPETITION.description}
            tone="dark"
            action={
              <SectionLink href="/spotlight" tone="dark">
                Back to Spotlight
              </SectionLink>
            }
          />

          <div className="mt-8 flex flex-wrap gap-3">
            <a className="cta-light" href={ENTER_COMPETITION.primaryHref}>
              {ENTER_COMPETITION.primaryLabel}
            </a>
            <a className="cta-outline" href={ENTER_COMPETITION.secondaryHref}>
              {ENTER_COMPETITION.secondaryLabel}
            </a>
          </div>
          <p className="mt-4 text-sm text-white/50">{ENTER_COMPETITION.note}</p>

          <ol className="mt-10 grid gap-4 sm:grid-cols-2">
            {ENTER_COMPETITION.steps.map((step) => (
              <li
                key={step.number}
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 transition duration-300 hover:border-[#c6a76d]/70 hover:bg-white/10"
              >
                <span className="font-display text-3xl leading-none text-[#e2c992]">
                  {step.number}
                </span>
                <span>
                  <h3 className="font-display text-2xl text-white">
                    {step.title}
                  </h3>
                  <span className="mt-1.5 block text-sm leading-6 text-white/60">
                    {step.description}
                  </span>
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-8 border-t border-white/10 pt-6">
            <p className="text-[.6rem] font-semibold uppercase tracking-[.18em] text-white/40">
              Before you enter
            </p>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
              {ENTER_COMPETITION.checklist.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-6 text-white/70"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 size-4 flex-none text-[#e2c992]"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
