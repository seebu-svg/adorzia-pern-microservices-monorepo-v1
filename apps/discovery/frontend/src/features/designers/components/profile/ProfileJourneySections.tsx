import { ArrowRight } from 'lucide-react';

import type { DesignerProfile } from '../../../../data/designerProfiles';
import {
  SectionHeading,
  SectionLink,
} from '../../../landing/components/SectionHeading';

/** 10 — Creative career timeline. */
export function CareerTimelineSection({
  profile,
}: {
  profile: DesignerProfile;
}) {
  return (
    <section
      className="section-space"
      aria-labelledby="profile-timeline-heading"
    >
      <SectionHeading
        headingId="profile-timeline-heading"
        kicker="The Journey"
        title="Creative Career Timeline"
        description={`Key milestones in ${profile.name}'s creative path, from first collections to recent work.`}
      />

      <ol className="mt-8 grid gap-5 sm:grid-cols-2">
        {profile.timeline.map((entry) => (
          <li
            key={`${entry.year}-${entry.title}`}
            className="flex gap-5 rounded-2xl border border-stone-200 bg-white p-6"
          >
            <span className="flex-none border-r border-stone-100 pr-5 text-center">
              <span className="block font-display text-3xl leading-none text-[#800020]">
                {entry.year}
              </span>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-display text-2xl">{entry.title}</span>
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

/** 11 — Education and professional experience. */
export function EducationExperienceSection({
  profile,
}: {
  profile: DesignerProfile;
}) {
  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="profile-education-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="profile-education-heading"
          kicker="Training & Roles"
          title="Education & Professional Experience"
          description={`The training and professional roles that shaped ${profile.name}'s practice.`}
        />

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="font-display text-2xl">Education</h3>
            <ul className="mt-4 grid gap-4">
              {profile.education.map((item) => (
                <li
                  key={`${item.qualification}-${item.institution}`}
                  className="rounded-2xl border border-stone-200 bg-white p-5"
                >
                  <p className="font-display text-xl">{item.qualification}</p>
                  <p className="mt-1 text-sm text-stone-600">
                    {item.institution}
                  </p>
                  <p className="mt-2 text-[.64rem] uppercase tracking-[.14em] text-stone-400">
                    {item.period}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-2xl">Professional Experience</h3>
            <ul className="mt-4 grid gap-4">
              {profile.experience.map((item) => (
                <li
                  key={`${item.role}-${item.company}`}
                  className="rounded-2xl border border-stone-200 bg-white p-5"
                >
                  <p className="font-display text-xl">{item.role}</p>
                  <p className="mt-1 text-sm text-stone-600">{item.company}</p>
                  <p className="mt-2 text-[.64rem] uppercase tracking-[.14em] text-stone-400">
                    {item.period}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/** 12 — Awards and achievements. */
export function AwardsSection({ profile }: { profile: DesignerProfile }) {
  return (
    <section className="section-space" aria-labelledby="profile-awards-heading">
      <SectionHeading
        headingId="profile-awards-heading"
        kicker="Recognition"
        title="Awards & Achievements"
        description={`Awards and honours recognising ${profile.name}'s creative work.`}
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {profile.awards.map((award) => (
          <article
            key={`${award.year}-${award.title}`}
            className="flex gap-5 rounded-2xl border border-stone-200 bg-white p-6"
          >
            <span className="font-display text-3xl leading-none text-[#800020]">
              {award.year}
            </span>
            <span>
              <span className="block font-display text-2xl">
                {award.title}
              </span>
              <span className="mt-1 block text-sm text-stone-500">
                {award.organisation}
              </span>
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}

/** 13 — Styleathon recognition. */
export function StyleathonRecognitionSection({
  profile,
}: {
  profile: DesignerProfile;
}) {
  return (
    <section
      className="dark-feature"
      aria-labelledby="profile-styleathon-heading"
    >
      <div className="mx-auto max-w-6xl py-16 sm:py-20">
        <SectionHeading
          tone="dark"
          headingId="profile-styleathon-heading"
          kicker="Styleathon"
          title="Styleathon Recognition"
          description={`Challenges and placements from ${profile.name}'s Styleathon journey.`}
          action={
            <SectionLink tone="dark" href="/styleathon">
              Explore Styleathon
            </SectionLink>
          }
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {profile.styleathon.map((entry) => (
            <article
              key={`${entry.challenge}-${entry.year}`}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
            >
              <p className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-[#e2c992]">
                {entry.year} · {entry.placement}
              </p>
              <h3 className="mt-2 font-display text-2xl text-white">
                {entry.challenge}
              </h3>
              <p className="mt-3 text-sm leading-6 text-white/70">
                {entry.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 14 — Designer stories and interviews. */
export function DesignerStoriesSection({
  profile,
}: {
  profile: DesignerProfile;
}) {
  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="profile-stories-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="profile-stories-heading"
          kicker="In Their Words"
          title="Designer Stories & Interviews"
          description={`Interviews and features telling the story behind ${profile.name}'s work.`}
          action={<SectionLink href="/editorial">Explore Editorial</SectionLink>}
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {profile.stories.map((story) => (
            <a
              key={story.slug}
              href={`/editorial/${story.slug}`}
              className="group flex flex-col rounded-2xl border border-stone-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-lg"
            >
              <span className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-[#800020]">
                {story.type}
              </span>
              <span className="mt-2 block font-display text-2xl">
                {story.title}
              </span>
              <span className="mt-3 flex-1 text-sm leading-6 text-stone-600">
                {story.description}
              </span>
              <span className="mt-4 inline-flex items-center gap-1 text-[.64rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                Read story
                <ArrowRight
                  aria-hidden="true"
                  className="size-3.5 transition group-hover:translate-x-0.5"
                />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 15 — Fashion films. */
export function FashionFilmsSection({ profile }: { profile: DesignerProfile }) {
  return (
    <section className="section-space" aria-labelledby="profile-films-heading">
      <SectionHeading
        headingId="profile-films-heading"
        kicker="Fashion in Motion"
        title="Fashion Films"
        description={`Films capturing ${profile.name}'s collections, process and studio.`}
        action={
          <SectionLink href="/fashion-films">Watch Fashion Films</SectionLink>
        }
      />

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {profile.films.map((film, index) => (
          <article
            key={`${film.title}-${index}`}
            className="overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white"
          >
            <div
              className={`film-art ${
                index === 1 ? 'film-art-2' : ''
              } relative min-h-40 p-5`}
            >
              <span className="absolute left-4 top-4 z-[2] rounded-full bg-black/25 px-3 py-1 text-[.6rem] uppercase tracking-[.16em] text-white backdrop-blur-sm">
                {film.category}
              </span>
              <span className="absolute bottom-4 right-4 z-[2] rounded-full bg-black/30 px-3 py-1 text-xs text-white backdrop-blur-sm">
                {film.duration}
              </span>
            </div>
            <div className="p-6">
              <h3 className="font-display text-2xl">{film.title}</h3>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                {film.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
