import { BadgeCheck, CalendarDays, Clock, Trophy } from 'lucide-react';

import {
  styleathonChallengesHref,
  styleathonHref,
} from '../../../data/landing';
import {
  FEATURED_CHALLENGES,
  FEATURED_PARTICIPANTS,
  UPCOMING_CHALLENGES,
  type StyleathonChallengeStatus,
} from '../../../data/styleathonShowcase';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';

const CHALLENGE_STATUS_STYLES: Record<StyleathonChallengeStatus, string> = {
  Open: 'bg-[#800020] text-white',
  Judging: 'bg-[#c6a76d] text-[#1c1c1c]',
  Upcoming: 'border border-white/20 bg-white/5 text-white/70',
};

/** 01: Featured Challenges. */
export function FeaturedChallengesSection() {
  return (
    <section
      id="featured-challenges"
      className="pt-6 sm:pt-8"
      aria-labelledby="featured-challenges-heading"
    >
      <div className="styleathon-panel hero-panel relative overflow-hidden rounded-[2rem] p-6 text-white sm:p-8 lg:p-10">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 border border-[#e2c992]/15"
        />

        <div className="relative z-10">
          <SectionHeading
            headingId="featured-challenges-heading"
            kicker="Live Creative Briefs"
            title="Featured Challenges"
            description="Open briefs from the Styleathon arena, designed to stretch your imagination, sharpen your craft and put your work in front of the industry."
            tone="dark"
            action={
              <SectionLink href="/spotlight" tone="dark">
                Back to Spotlight
              </SectionLink>
            }
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {FEATURED_CHALLENGES.map((challenge) => (
              <article
                key={challenge.id}
                className="flex flex-col rounded-[1.5rem] border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition duration-300 hover:border-[#c6a76d]/70 hover:bg-white/10"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-[.6rem] font-semibold uppercase tracking-[.14em] ${CHALLENGE_STATUS_STYLES[challenge.status]}`}
                  >
                    {challenge.status}
                  </span>
                  <span className="text-[.6rem] uppercase tracking-[.14em] text-white/45">
                    {challenge.entries}
                  </span>
                </div>

                <p className="mt-5 text-[.62rem] font-semibold uppercase tracking-[.16em] text-[#e2c992]">
                  {challenge.theme}
                </p>
                <h3 className="mt-2 font-display text-3xl leading-snug text-white">
                  {challenge.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-white/65">
                  {challenge.summary}
                </p>

                <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-[.58rem] font-semibold uppercase tracking-[.18em] text-white/40">
                    The brief
                  </p>
                  <p className="mt-2 text-sm leading-6 text-white/70">
                    {challenge.brief}
                  </p>
                </div>

                <dl className="mt-5 space-y-2.5 text-sm text-white/65">
                  <div className="flex items-start gap-2.5">
                    <dt className="mt-0.5 flex-none">
                      <Clock
                        aria-hidden="true"
                        className="size-4 text-[#e2c992]"
                      />
                      <span className="sr-only">Deadline</span>
                    </dt>
                    <dd>{challenge.deadline}</dd>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <dt className="mt-0.5 flex-none">
                      <Trophy
                        aria-hidden="true"
                        className="size-4 text-[#e2c992]"
                      />
                      <span className="sr-only">Prize</span>
                    </dt>
                    <dd>{challenge.prize}</dd>
                  </div>
                </dl>

                <div className="mt-auto flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <a
                    className="section-link section-link-on-dark"
                    href={challenge.href}
                  >
                    View Challenge
                  </a>
                  <span className="text-[.58rem] uppercase tracking-[.16em] text-white/40">
                    Styleathon
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a className="cta-light" href={styleathonChallengesHref}>
              Browse All Challenges
            </a>
            <a className="cta-outline" href={styleathonHref}>
              Visit Styleathon
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** 02: Upcoming Challenges. */
export function UpcomingChallengesSection() {
  return (
    <section
      id="upcoming-challenges"
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="upcoming-challenges-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="upcoming-challenges-heading"
          kicker="On the Horizon"
          title="Upcoming Challenges"
          description="Briefs opening next: register early, read the theme and prepare your response before the window opens."
          action={
            <SectionLink href={styleathonChallengesHref}>
              Browse All Challenges
            </SectionLink>
          }
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {UPCOMING_CHALLENGES.map((challenge) => (
            <article
              key={challenge.id}
              className="flex flex-col rounded-[1.5rem] border border-stone-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#c6a76d]/50 bg-[#f8f5ef] px-3 py-1 text-[.6rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                  <CalendarDays aria-hidden="true" className="size-3.5" />
                  {challenge.status}
                </span>
                <span className="text-[.6rem] uppercase tracking-[.14em] text-stone-400">
                  {challenge.entries}
                </span>
              </div>

              <p className="mt-5 text-[.62rem] font-semibold uppercase tracking-[.16em] text-[#800020]">
                {challenge.theme}
              </p>
              <h3 className="mt-2 font-display text-3xl leading-snug">
                {challenge.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-stone-600">
                {challenge.summary}
              </p>
              <p className="mt-3 text-sm leading-6 text-stone-500">
                {challenge.description}
              </p>

              <dl className="mt-5 space-y-2.5 border-t border-stone-100 pt-5 text-sm text-stone-600">
                <div className="flex items-start gap-2.5">
                  <dt className="mt-0.5 flex-none">
                    <CalendarDays
                      aria-hidden="true"
                      className="size-4 text-[#c6a76d]"
                    />
                    <span className="sr-only">Opens</span>
                  </dt>
                  <dd>{challenge.opens}</dd>
                </div>
                <div className="flex items-start gap-2.5">
                  <dt className="mt-0.5 flex-none">
                    <Clock
                      aria-hidden="true"
                      className="size-4 text-[#c6a76d]"
                    />
                    <span className="sr-only">Deadline</span>
                  </dt>
                  <dd>{challenge.deadline}</dd>
                </div>
                <div className="flex items-start gap-2.5">
                  <dt className="mt-0.5 flex-none">
                    <Trophy
                      aria-hidden="true"
                      className="size-4 text-[#c6a76d]"
                    />
                    <span className="sr-only">Prize</span>
                  </dt>
                  <dd>{challenge.prize}</dd>
                </div>
              </dl>

              <div className="mt-auto flex items-center justify-between gap-4 border-t border-stone-100 pt-5">
                <a className="section-link" href={challenge.href}>
                  View Brief
                </a>
                <span className="text-[.58rem] uppercase tracking-[.16em] text-stone-400">
                  Styleathon
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 03: Featured Participants. */
export function FeaturedParticipantsSection() {
  return (
    <section
      id="featured-participants"
      className="section-space"
      aria-labelledby="featured-participants-heading"
    >
      <SectionHeading
        headingId="featured-participants-heading"
        kicker="Faces of the Arena"
        title="Featured Participants"
        description="Designers whose Styleathon entries stood out: a snapshot of the talent competing across live and recent briefs."
        action={<SectionLink href="/designers">Explore Designers</SectionLink>}
      />

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {FEATURED_PARTICIPANTS.map((participant) => (
          <article
            key={participant.slug}
            className="person-card flex flex-col overflow-hidden rounded-[1.5rem] border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-xl"
          >
            <div
              className={`relative flex h-36 items-end bg-gradient-to-br p-5 ${participant.tone}`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-0 font-display text-8xl leading-none text-white/20"
              >
                {participant.mark}
              </span>
              <span className="grid size-14 flex-none place-items-center rounded-2xl border border-white/25 bg-black/20 font-display text-lg text-white backdrop-blur-sm">
                {participant.mark}
              </span>
              <span className="ml-auto rounded-full bg-black/25 px-3 py-1 text-[.58rem] font-semibold uppercase tracking-[.14em] text-white backdrop-blur-sm">
                {participant.placement} · {participant.year}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <p className="inline-flex items-center gap-1.5 text-[.62rem] font-semibold uppercase tracking-[.16em] text-[#800020]">
                {participant.challenge}
              </p>
              <h3 className="mt-2 flex items-center gap-1.5 font-display text-2xl leading-snug">
                <a
                  href={participant.profileHref}
                  className="truncate hover:text-[#800020]"
                >
                  {participant.name}
                </a>
                {participant.verified ? (
                  <BadgeCheck
                    aria-hidden="true"
                    className="size-4 shrink-0 fill-[#800020] text-white"
                  />
                ) : null}
              </h3>
              <p className="mt-1 text-sm text-stone-500">
                {participant.specialisation} · {participant.city},{' '}
                {participant.country}
              </p>
              <p className="mt-3 text-[.6rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                Project
              </p>
              <p className="mt-1 text-sm font-medium text-stone-800">
                {participant.project}
              </p>
              <p className="mt-3 flex-1 text-sm leading-6 text-stone-600">
                {participant.description}
              </p>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-stone-100 pt-5">
                <span className="text-[.58rem] uppercase tracking-[.16em] text-stone-400">
                  {participant.placement}
                </span>
                <a className="section-link" href={participant.profileHref}>
                  View Profile
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
