import { ArrowRight, ArrowUpRight, BadgeCheck } from 'lucide-react';

import type { BrandProfile } from '../../../../data/brandProfiles';
import {
  SectionHeading,
  SectionLink,
} from '../../../landing/components/SectionHeading';

/** 03 — Brand story and creative philosophy. */
export function BrandStorySection({ profile }: { profile: BrandProfile }) {
  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="brand-story-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="brand-story-heading"
          kicker="Inside the House"
          title="Brand Story & Creative Philosophy"
          description={`The ideas, rituals and beliefs that shape every ${profile.name} release.`}
        />

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <div className="space-y-5 text-base leading-8 text-stone-600">
              {profile.story.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <blockquote className="mt-8 border-l-2 border-[#c6a76d] pl-5">
              <p className="font-display text-2xl italic leading-snug text-stone-800">
                “{profile.philosophyQuote}”
              </p>
              <footer className="mt-2 text-xs uppercase tracking-[.16em] text-stone-500">
                — {profile.name}
              </footer>
            </blockquote>
          </div>

          <div className="grid gap-4">
            {profile.pillars.map((pillar) => (
              <article
                key={pillar.label}
                className="rounded-2xl border border-stone-200 bg-white p-6"
              >
                <p className="eyebrow">{pillar.label}</p>
                <p className="mt-3 font-display text-xl leading-7 text-stone-800">
                  {pillar.value}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** 04 — Creative director. */
export function CreativeDirectorSection({
  profile,
}: {
  profile: BrandProfile;
}) {
  const director = profile.creativeDirector;

  return (
    <section
      className="section-space"
      aria-labelledby="brand-creative-director-heading"
    >
      <SectionHeading
        headingId="brand-creative-director-heading"
        kicker="The Vision"
        title="Creative Director"
        description={`The creative lead shaping ${profile.name}'s collections and house codes.`}
        action={
          <SectionLink href="/designers">Explore All Designers</SectionLink>
        }
      />

      <article className="mt-8 grid overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white lg:grid-cols-[.4fr_.6fr]">
        <div
          className={`relative flex min-h-64 flex-col justify-between overflow-hidden bg-gradient-to-br p-6 text-white sm:p-8 ${director.tone}`}
        >
          <span
            aria-hidden="true"
            className="absolute -right-8 -top-10 font-logo text-[13rem] leading-none text-white/15"
          >
            {director.mark}
          </span>
          <span className="relative z-10 rounded-full bg-black/25 px-3 py-1 text-[.6rem] uppercase tracking-[.16em] text-white backdrop-blur-sm self-start">
            Creative Director
          </span>
          <div className="relative z-10">
            <span className="grid size-20 place-items-center rounded-2xl border border-white/40 bg-white/15 font-display text-3xl backdrop-blur-sm">
              {director.mark}
            </span>
            <p className="mt-4 text-sm text-white/70">
              {director.specialisation} · Leading since {director.since}
            </p>
          </div>
        </div>

        <div className="p-6 sm:p-10">
          <p className="eyebrow">Creative Director · Since {director.since}</p>
          <h3 className="editorial-heading mt-2 flex items-center gap-2 text-3xl leading-tight sm:text-4xl">
            {director.name}
            {director.verified ? (
              <BadgeCheck
                aria-hidden="true"
                className="size-5 shrink-0 fill-[#800020] text-white"
              />
            ) : null}
          </h3>
          <p className="mt-4 text-sm leading-7 text-stone-600">
            {director.bio}
          </p>
          <a href={`/designers/${director.slug}`} className="section-link mt-6">
            View designer profile
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </article>
    </section>
  );
}

/** 05 — Current design team. */
export function CurrentDesignTeamSection({
  profile,
}: {
  profile: BrandProfile;
}) {
  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="brand-team-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="brand-team-heading"
          kicker="The Atelier"
          title="Current Design Team"
          description={`The designers and atelier leads working with ${profile.creativeDirector.name} at ${profile.name}.`}
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {profile.team.map((member) => (
            <a
              key={member.slug}
              href={`/designers/${member.slug}`}
              className="group flex flex-col rounded-2xl border border-stone-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-lg"
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`grid size-14 flex-none place-items-center rounded-full bg-gradient-to-br font-display text-xl text-white ${member.tone}`}
                >
                  {member.mark}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 shrink-0 text-stone-400 transition group-hover:text-[#800020]"
                />
              </div>
              <h3 className="mt-4 flex items-center gap-1.5 font-display text-2xl">
                <span className="truncate">{member.name}</span>
                {member.verified ? (
                  <BadgeCheck
                    aria-hidden="true"
                    className="size-4 shrink-0 fill-[#800020] text-white"
                  />
                ) : null}
              </h3>
              <p className="mt-1 text-[.65rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                {member.role}
              </p>
              <p className="mt-2 text-sm text-stone-500">{member.focus}</p>
              <p className="mt-4 border-t border-stone-100 pt-3 text-[.64rem] uppercase tracking-[.14em] text-stone-400">
                At the house since {member.since}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 06 — Previous designers and creative credits. */
export function PreviousDesignersSection({
  profile,
}: {
  profile: BrandProfile;
}) {
  return (
    <section
      className="section-space"
      aria-labelledby="brand-previous-designers-heading"
    >
      <SectionHeading
        headingId="brand-previous-designers-heading"
        kicker="The Legacy"
        title="Previous Designers & Creative Credits"
        description={`Designers who shaped earlier chapters of ${profile.name}, with their verified credits.`}
        action={
          <SectionLink href="/designers">Browse All Designers</SectionLink>
        }
      />

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {profile.previousDesigners.map((designer) => (
          <article
            key={`${designer.slug}-${designer.role}`}
            className="flex flex-col rounded-2xl border border-stone-200 bg-white p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-2xl">{designer.name}</h3>
                <p className="mt-0.5 text-sm text-stone-500">{designer.role}</p>
              </div>
              <span className="rounded-full bg-[#f7f4ef] px-3 py-1 text-[.6rem] font-semibold uppercase tracking-[.12em] text-stone-500">
                {designer.period}
              </span>
            </div>

            <p className="mt-4 flex-1 text-sm leading-6 text-stone-600">
              {designer.contribution}
            </p>

            <div className="mt-5 border-t border-stone-100 pt-4">
              <p className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                Credit
              </p>
              <p className="mt-1 text-sm font-medium text-stone-800">
                {designer.credit}
              </p>
              <a
                href={`/design-passport/${designer.passportId}`}
                className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#f7f4ef] px-3 py-1 font-mono text-[.66rem] uppercase tracking-[.08em] text-stone-600 transition hover:text-[#800020]"
              >
                {designer.passportId}
                <ArrowRight aria-hidden="true" className="size-3" />
              </a>
            </div>

            <a
              href={`/designers/${designer.slug}`}
              className="section-link mt-4"
            >
              View designer profile
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
