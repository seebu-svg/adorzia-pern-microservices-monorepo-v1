import { Clock, Trophy } from 'lucide-react';

import {
  COMPETITION_WINNERS,
  FEATURED_STYLEATHON_CHALLENGES,
  styleathonChallengesHref,
  styleathonHref,
  type StyleathonChallengeStatus,
} from '../../../data/spotlight';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';

const CHALLENGE_STATUS_STYLES: Record<StyleathonChallengeStatus, string> = {
  Open: 'bg-[#800020] text-white',
  Judging: 'bg-[#c6a76d] text-[#1c1c1c]',
  Upcoming: 'border border-stone-300 bg-white text-stone-600',
};

/** 07: Featured Styleathon Challenges. */
export function FeaturedStyleathonChallengesSection() {
  return (
    <section
      id="featured-styleathon-challenges"
      className="section-space"
      aria-labelledby="featured-styleathon-challenges-heading"
    >
      <SectionHeading
        headingId="featured-styleathon-challenges-heading"
        kicker="Live Creative Briefs"
        title="Featured Styleathon Challenges"
        description="Open briefs from the Styleathon arena, designed to stretch your imagination, sharpen your craft and put your work in front of the industry."
        action={
          <SectionLink href={styleathonChallengesHref}>
            Browse All Challenges
          </SectionLink>
        }
      />

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {FEATURED_STYLEATHON_CHALLENGES.map((challenge) => (
          <article
            key={challenge.id}
            className="flex flex-col rounded-[1.5rem] border border-stone-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`rounded-full px-3 py-1 text-[.6rem] font-semibold uppercase tracking-[.14em] ${CHALLENGE_STATUS_STYLES[challenge.status]}`}
              >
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

            <div className="mt-5 rounded-2xl bg-[#f8f5ef] p-4">
              <p className="text-[.58rem] font-semibold uppercase tracking-[.18em] text-stone-400">
                The brief
              </p>
              <p className="mt-2 text-sm leading-6 text-stone-700">
                {challenge.brief}
              </p>
            </div>

            <dl className="mt-5 space-y-2.5 text-sm text-stone-600">
              <div className="flex items-start gap-2.5">
                <dt className="mt-0.5 flex-none">
                  <Clock aria-hidden="true" className="size-4 text-[#c6a76d]" />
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
                View Challenge
              </a>
              <span className="text-[.58rem] uppercase tracking-[.16em] text-stone-400">
                Styleathon
              </span>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <a className="cta-primary" href={styleathonChallengesHref}>
          Discover Challenges
        </a>
        <a className="cta-secondary" href={styleathonHref}>
          Explore Styleathon
        </a>
      </div>
    </section>
  );
}

/** 08: Competition Winners. */
export function CompetitionWinnersSection() {
  return (
    <section
      id="competition-winners"
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="competition-winners-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="competition-winners-heading"
          kicker="Celebrated in the Arena"
          title="Competition Winners"
          description="Designers whose Styleathon and Spotlight entries stood out to the judging panels and the Adorzia community."
          action={
            <SectionLink href={styleathonHref}>Explore Styleathon</SectionLink>
          }
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {COMPETITION_WINNERS.map((winner) => {
            const isWinner = winner.placement === 'Winner';
            return (
              <a
                key={winner.id}
                href={winner.href}
                className="group flex gap-4 rounded-[1.5rem] border border-stone-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-xl sm:p-6"
              >
                <span
                  className={`grid size-16 flex-none place-items-center rounded-2xl bg-gradient-to-br font-display text-2xl text-white ${winner.tone}`}
                >
                  {winner.mark}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-1 text-[.58rem] font-semibold uppercase tracking-[.14em] ${
                        isWinner
                          ? 'bg-[#800020] text-white'
                          : 'bg-[#c6a76d] text-[#1c1c1c]'
                      }`}
                    >
                      {winner.placement}
                    </span>
                    <span className="text-[.6rem] uppercase tracking-[.14em] text-stone-400">
                      {winner.competition} · {winner.year}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl leading-snug">
                    {winner.projectTitle}
                  </h3>
                  <p className="mt-1 text-xs text-stone-500">
                    {winner.challenge} · by {winner.designer}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-stone-600">
                    {winner.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between gap-4 border-t border-stone-100 pt-4">
                    <span className="text-[.64rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                      {winner.prize}
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
