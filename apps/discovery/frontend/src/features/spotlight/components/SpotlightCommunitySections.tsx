import {
  CalendarDays,
  MapPin,
  Handshake,
} from 'lucide-react';

import { STYLEATHON_STEPS } from '../../../data/landing';
import {
  SPOTLIGHT_SPONSORS_PARTNERS,
  UPCOMING_FASHION_EVENTS,
  styleathonChallengesHref,
  styleathonHref,
} from '../../../data/spotlight';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';

/** 09: Upcoming Fashion Events. */
export function UpcomingFashionEventsSection() {
  return (
    <section
      id="upcoming-fashion-events"
      className="section-space"
      aria-labelledby="upcoming-fashion-events-heading"
    >
      <SectionHeading
        headingId="upcoming-fashion-events-heading"
        kicker="On the Calendar"
        title="Upcoming Fashion Events"
        description="Showcases, exhibitions, open studios and live briefs bringing the Spotlight community together: in person and online."
        action={<SectionLink href="/editorial">Read Event Stories</SectionLink>}
      />

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {UPCOMING_FASHION_EVENTS.map((event) => (
          <article
            key={event.id}
            className="flex flex-col rounded-[1.5rem] border border-stone-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-xl sm:p-7"
          >
            <div className="flex items-start gap-4">
              <div className="flex size-16 flex-none flex-col items-center justify-center rounded-2xl bg-[#800020] text-white">
                <span className="font-display text-2xl leading-none">
                  {event.day}
                </span>
                <span className="mt-1 text-[.58rem] uppercase tracking-[.16em] text-white/75">
                  {event.month}
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[#c6a76d]/50 bg-[#f8f5ef] px-2.5 py-1 text-[.58rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                    {event.type}
                  </span>
                  <span className="text-[.6rem] uppercase tracking-[.14em] text-stone-400">
                    {event.status}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl leading-snug">
                  {event.title}
                </h3>
                <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-stone-500">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays
                      aria-hidden="true"
                      className="size-3.5 text-[#c6a76d]"
                    />
                    {event.dateLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin
                      aria-hidden="true"
                      className="size-3.5 text-[#c6a76d]"
                    />
                    {event.city}, {event.country}
                  </span>
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-7 text-stone-600">
              {event.description}
            </p>
            <p className="mt-3 text-[.64rem] uppercase tracking-[.14em] text-stone-400">
              {event.venue}
            </p>

            <div className="mt-auto border-t border-stone-100 pt-5">
              <a className="section-link" href={event.href}>
                {event.ctaLabel}
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/** 10: Sponsors & Partners. */
export function SponsorsPartnersSection() {
  return (
    <section
      id="sponsors-and-partners"
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="sponsors-and-partners-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="sponsors-and-partners-heading"
          kicker="Powered Together"
          title="Sponsors & Partners"
          description="The houses, institutions and labs whose support makes Adorzia Spotlight and Styleathon possible."
          action={
            <SectionLink href="/partnerships">Become a Partner</SectionLink>
          }
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SPOTLIGHT_SPONSORS_PARTNERS.map((partner) => (
            <a
              key={partner.id}
              href={partner.href}
              className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-xl"
            >
              <div
                className={`flex items-center gap-4 bg-gradient-to-br p-5 ${partner.tone}`}
              >
                <span className="grid size-14 flex-none place-items-center rounded-2xl border border-white/25 bg-black/20 font-display text-lg text-white backdrop-blur-sm">
                  {partner.mark}
                </span>
                <div className="min-w-0">
                  <p className="text-[.58rem] uppercase tracking-[.16em] text-white/70">
                    {partner.type}
                  </p>
                  <p className="mt-0.5 font-display text-2xl leading-tight text-white">
                    {partner.name}
                  </p>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#c6a76d]/40 bg-[#f8f5ef] px-3 py-1 text-[.58rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                  <Handshake aria-hidden="true" className="size-3.5" />
                  {partner.tier}
                </span>
                <p className="mt-3 text-sm leading-6 text-stone-600">
                  {partner.description}
                </p>

                <div className="mt-4 border-t border-stone-100 pt-3">
                  <p className="text-[.58rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                    Spotlight contribution
                  </p>
                  <p className="mt-1.5 text-sm leading-6 text-stone-700">
                    {partner.contribution}
                  </p>
                </div>

                <div className="mt-auto flex items-center justify-between border-t border-stone-100 pt-4 text-[.64rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                  <span>
                    {partner.href === '/partnerships'
                      ? 'Partnership Opportunities'
                      : 'View Partner'}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 11: Explore Styleathon. */
export function ExploreStyleathonSection() {
  return (
    <section
      id="explore-styleathon"
      className="section-space"
      aria-labelledby="explore-styleathon-heading"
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
              headingId="explore-styleathon-heading"
              kicker="The Creative Arena"
              title="Explore Styleathon"
              description="Styleathon is Adorzia’s ongoing creative competition: open to designers at every stage, judged by industry voices and built to turn original thinking into visible recognition."
              tone="dark"
            />

            <div className="mt-8 flex flex-wrap gap-3">
              <a className="cta-light" href={styleathonHref}>
                Explore Styleathon
              </a>
              <a className="cta-outline" href={styleathonChallengesHref}>
                Discover Challenges
              </a>
              <a className="cta-outline" href="/spotlight/styleathon">
                Styleathon Showcase
              </a>
            </div>
          </div>

          <ol className="space-y-4">
            {STYLEATHON_STEPS.map((step) => (
              <li
                key={step.number}
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 transition duration-300 hover:border-[#c6a76d]/70 hover:bg-white/10"
              >
                <span className="font-display text-3xl leading-none text-[#e2c992]">
                  {step.number}
                </span>
                <span>
                  <span className="block font-display text-2xl text-white">
                    {step.title}
                  </span>
                  <span className="mt-1.5 block text-sm leading-6 text-white/60">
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
