import { ArrowRight, ArrowUpRight } from 'lucide-react';

import {
  EMERGING_DESIGNERS,
  OPPORTUNITY_TYPES,
  STYLEATHON_STEPS,
  styleathonChallengesHref,
  styleathonHref,
} from '../../../data/landing';
import { SectionLink } from './SectionHeading';

/** 05 — Brand × designer collaborations. */
export function CollaborationsSection() {
  return (
    <section className="section-space" aria-labelledby="collaborations-heading">
      <div className="grid items-center gap-10 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <p className="eyebrow">Creativity Without Boundaries</p>
          <h2
            id="collaborations-heading"
            className="editorial-heading mt-3 text-5xl leading-[1.03] sm:text-6xl"
          >
            Where Creative Visions Meet.
          </h2>
          <p className="mt-5 max-w-lg leading-7 text-stone-600">
            Discover collaborations that bring exceptional design talent and
            ambitious fashion brands together, transforming shared ideas into
            extraordinary creations.
          </p>
          <SectionLink href="/collaborations" className="mt-7">
            Discover Collaborations
          </SectionLink>
        </div>

        <a href="/collaborations/featured" className="collab-panel group">
          <div className="collab-orb collab-orb-one" />
          <div className="collab-orb collab-orb-two" />
          <div className="relative z-10 flex h-full flex-col justify-between p-8 text-white sm:p-10">
            <span className="eyebrow text-[#e2c992]">
              Featured collaboration · 2026
            </span>
            <div>
              <p className="font-display text-4xl sm:text-5xl">
                Vela Studio <span className="text-[#c6a76d]">×</span> Amara
                Okafor
              </p>
              <p className="mt-3 max-w-md text-sm leading-6 text-white/70">
                A study in material, memory and the beauty of making by hand.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium">
                Discover the story
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition group-hover:translate-x-1"
                />
              </span>
            </div>
          </div>
        </a>
      </div>
    </section>
  );
}

/** 06 — Emerging fashion talent. */
export function EmergingTalentSection() {
  return (
    <section className="dark-feature" aria-labelledby="emerging-heading">
      <div className="mx-auto max-w-6xl py-16 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-[#c6a76d]">The Next Generation</p>
            <h2
              id="emerging-heading"
              className="editorial-heading mt-3 max-w-3xl text-5xl leading-tight text-white sm:text-6xl"
            >
              Tomorrow's Visionaries. Today.
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-white/60">
              Discover emerging designers, independent creatives and rising
              fashion talent challenging conventions and shaping the future of
              the industry.
            </p>
            <p className="mt-4 font-display text-xl italic text-[#e2c992] sm:text-2xl">
              Every established name was once an undiscovered talent.
            </p>
          </div>
          <a href="/designers/emerging-talent" className="cta-light w-fit">
            Discover Emerging Talent
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {EMERGING_DESIGNERS.map((person, index) => (
            <a
              key={person.name}
              href="/designers/emerging-talent"
              className="emerging-card group"
            >
              <span className={`emerging-avatar emerging-avatar-${index + 1}`}>
                {person.initials}
              </span>
              <span>
                <span className="block font-display text-2xl text-white">
                  {person.name}
                </span>
                <span className="mt-1 block text-xs text-white/55">
                  {person.focus} · {person.location}
                </span>
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="ml-auto size-4 text-white/55 transition group-hover:text-[#c6a76d]"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 10 — Open collaboration opportunities. */
export function OpportunitiesSection() {
  return (
    <section className="section-space" aria-labelledby="opportunities-heading">
      <div className="grid items-center gap-10 lg:grid-cols-[.85fr_1.15fr]">
        <div>
          <p className="eyebrow">Your Next Creative Chapter</p>
          <h2
            id="opportunities-heading"
            className="editorial-heading mt-3 text-5xl leading-[1.03] sm:text-6xl"
          >
            Talent Meets Opportunity.
          </h2>
          <p className="mt-5 max-w-lg leading-7 text-stone-600">
            Discover professional opportunities that connect fashion designers
            with brands seeking original ideas, exceptional craftsmanship and
            fresh creative perspectives.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="cta-primary" href="/opportunities">
              Explore Opportunities
              <ArrowRight aria-hidden="true" className="size-4" />
            </a>
            <a className="cta-secondary" href="/designers">
              Find Creative Talent
            </a>
          </div>
        </div>

        <ul className="grid gap-3 sm:grid-cols-2">
          {OPPORTUNITY_TYPES.map((item, index) => (
            <li
              key={item.title}
              className={`flex min-h-28 flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 transition duration-300 hover:-translate-y-0.5 hover:border-[#c6a76d] hover:shadow-lg ${
                index === 0 ? 'sm:col-span-2' : ''
              }`}
            >
              <span className="text-[.62rem] uppercase tracking-[.18em] text-stone-400">
                0{index + 1}
              </span>
              <div className="mt-3">
                <p className="font-display text-2xl">{item.title}</p>
                <p className="mt-1 text-sm leading-6 text-stone-500">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** 12 — Adorzia Styleathon. */
export function StyleathonSection() {
  return (
    <section className="section-space" aria-labelledby="styleathon-heading">
      <div className="styleathon-panel relative overflow-hidden rounded-[2rem] p-8 text-white sm:p-12 lg:p-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 size-[26rem] rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-1/3 size-[22rem] rounded-full bg-[#800020]/30 blur-3xl"
        />

        <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <p className="eyebrow text-[#e2c992]">
              The Arena of Fashion Creativity
            </p>
            <h2
              id="styleathon-heading"
              className="editorial-heading mt-3 text-5xl leading-[1.02] sm:text-6xl"
            >
              Create. Compete. Rise.
            </h2>
            <p className="mt-5 max-w-xl leading-7 text-white/70">
              Enter a world where fashion creativity meets competition. Take on
              curated design challenges, demonstrate your creative abilities and
              compete for industry recognition.
            </p>
            <p className="mt-4 font-display text-2xl text-[#e2c992]">
              Your imagination is your greatest advantage.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="cta-light" href={styleathonHref}>
                Explore Styleathon
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
              <a className="cta-outline" href={styleathonChallengesHref}>
                Discover Challenges
              </a>
            </div>
          </div>

          <ol className="grid gap-3">
            {STYLEATHON_STEPS.map((step) => (
              <li
                key={step.number}
                className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm"
              >
                <span className="font-display text-3xl text-[#e2c992]">
                  {step.number}
                </span>
                <span>
                  <span className="block font-display text-xl text-white">
                    {step.title}
                  </span>
                  <span className="mt-1 block text-sm leading-6 text-white/60">
                    {step.description}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
