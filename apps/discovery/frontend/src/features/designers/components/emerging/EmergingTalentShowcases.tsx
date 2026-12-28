import { ArrowRight, ArrowUpRight, BadgeCheck, Sparkles } from 'lucide-react';

import {
  CREATIVE_PORTFOLIOS,
  DEBUT_COLLECTIONS,
  DESIGN_CONCEPTS,
  EMERGING_STORIES,
  FASHION_GRADUATES,
  FASHION_STUDENTS,
  FEATURED_EMERGING_DESIGNERS,
  INDEPENDENT_DESIGNERS,
  RISING_EMERGING_TALENT,
  STYLEATHON_DISCOVERIES,
  styleathonChallengesHref,
  styleathonHref,
} from '../../../../data/emergingTalent';
import { formatDesignerPlace } from '../../../../data/designers';
import { appUrls } from '../../../../utils/env';
import {
  SectionHeading,
  SectionLink,
} from '../../../landing/components/SectionHeading';

const studioUrl = appUrls.studio;

/** 02 — Featured emerging designers. */
export function FeaturedEmergingSection() {
  return (
    <section
      className="section-space"
      aria-labelledby="featured-emerging-heading"
    >
      <SectionHeading
        headingId="featured-emerging-heading"
        kicker="Ones to Watch"
        title="Featured Emerging Designers"
        description="Emerging voices selected by Adorzia for their originality, craft and clear creative point of view."
        action={
          <SectionLink href="/designers">Browse All Designers</SectionLink>
        }
      />

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURED_EMERGING_DESIGNERS.map((talent, index) => (
          <a
            key={talent.slug}
            href={`/designers/${talent.slug}`}
            className="person-card group"
          >
            <div
              className={`portrait-art portrait-art-compact bg-gradient-to-br ${talent.tone}`}
            >
              <span className="portrait-initials">{talent.mark}</span>
              <span className="portrait-index">
                0{index + 1} / 0{FEATURED_EMERGING_DESIGNERS.length}
              </span>
              <span className="absolute right-4 top-4 z-[2] inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] text-white backdrop-blur-sm">
                <Sparkles aria-hidden="true" className="size-3.5" />
                Emerging
              </span>
            </div>
            <div className="flex items-start justify-between px-1 pt-4">
              <div>
                <p className="flex items-center gap-1.5 font-display text-2xl">
                  {talent.name}
                  {talent.verified ? (
                    <BadgeCheck
                      aria-hidden="true"
                      className="size-4 fill-[#800020] text-white"
                    />
                  ) : null}
                </p>
                <p className="mt-1 text-sm text-stone-500">
                  {talent.specialisation} · {formatDesignerPlace(talent)}
                </p>
                <p className="mt-2 text-xs leading-5 text-stone-500">
                  {talent.focus}
                </p>
              </div>
              <ArrowUpRight
                aria-hidden="true"
                className="mt-1 size-4 shrink-0 text-stone-400 transition group-hover:text-[#800020]"
              />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

/** 03 — Rising fashion talent. */
export function RisingTalentSection() {
  return (
    <section className="dark-feature" aria-labelledby="rising-talent-heading">
      <div className="mx-auto max-w-6xl py-16 sm:py-20">
        <SectionHeading
          headingId="rising-talent-heading"
          kicker="Momentum This Season"
          title="Rising Fashion Talent"
          description="Emerging designers gathering attention across the Adorzia community — ranked by the momentum of their work."
          tone="dark"
          action={
            <SectionLink
              href="/designers?sort=collections#all-designers"
              tone="dark"
            >
              Browse All Designers
            </SectionLink>
          }
        />

        <ol className="mt-8 grid gap-4 sm:grid-cols-2">
          {RISING_EMERGING_TALENT.map((talent, index) => (
            <li key={talent.slug}>
              <a
                href={`/designers/${talent.slug}`}
                className="emerging-card group"
              >
                <span className="font-display text-3xl text-[#e2c992]">
                  0{index + 1}
                </span>
                <span
                  className={`grid size-14 flex-none place-items-center rounded-full bg-gradient-to-br font-display text-xl text-white ${talent.tone}`}
                >
                  {talent.mark}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5 font-display text-2xl text-white">
                    <span className="truncate">{talent.name}</span>
                    {talent.verified ? (
                      <BadgeCheck
                        aria-hidden="true"
                        className="size-4 shrink-0 fill-[#e2c992] text-[#1c1c1c]"
                      />
                    ) : null}
                  </span>
                  <span className="mt-0.5 block text-xs text-white/55">
                    {talent.focus} · {talent.city}
                  </span>
                </span>
                <span className="rounded-full border border-[#c6a76d]/40 px-2.5 py-1 text-[.58rem] uppercase tracking-[.14em] text-[#e2c992]">
                  Rising #{talent.risingRank}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** 04 — Independent designers. */
export function IndependentDesignersSection() {
  return (
    <section
      className="section-space"
      aria-labelledby="independent-designers-heading"
    >
      <SectionHeading
        headingId="independent-designers-heading"
        kicker="Studios of Their Own"
        title="Independent Designers"
        description="Self-directed creatives building their own labels, materials and signatures outside the traditional house system."
        action={
          <SectionLink href="/designers?available=1#all-designers">
            Browse the Directory
          </SectionLink>
        }
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {INDEPENDENT_DESIGNERS.map((talent) => (
          <a
            key={talent.slug}
            href={`/designers/${talent.slug}`}
            className="group flex flex-col rounded-2xl border border-stone-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-lg"
          >
            <div className="flex items-start justify-between gap-3">
              <span
                className={`grid size-14 flex-none place-items-center rounded-full bg-gradient-to-br font-display text-xl text-white ${talent.tone}`}
              >
                {talent.mark}
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="mt-1 size-4 shrink-0 text-stone-400 transition group-hover:text-[#800020]"
              />
            </div>
            <h3 className="mt-4 font-display text-2xl">{talent.name}</h3>
            <p className="mt-1 text-sm text-stone-500">
              {talent.specialisation} · {formatDesignerPlace(talent)}
            </p>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[.14em] text-[#800020]">
              {talent.affiliation}
            </p>
            <p className="mt-2 flex-1 text-sm leading-6 text-stone-600">
              {talent.tagline}
            </p>
            <p className="mt-4 border-t border-stone-100 pt-3 text-[.62rem] uppercase tracking-[.14em] text-stone-400">
              {talent.focus}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}

/** 05 — Fashion students. */
export function FashionStudentsSection() {
  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="fashion-students-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="fashion-students-heading"
          kicker="Learning the Craft"
          title="Fashion Students"
          description="Emerging talent currently studying fashion design — sharing work-in-progress collections, material research and first sketches."
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FASHION_STUDENTS.map((talent) => (
            <a
              key={talent.slug}
              href={`/designers/${talent.slug}`}
              className="group flex flex-col rounded-2xl border border-stone-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-lg"
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`grid size-12 flex-none place-items-center rounded-full bg-gradient-to-br font-display text-lg text-white ${talent.tone}`}
                >
                  {talent.mark}
                </span>
                <span className="rounded-full bg-[#f4ece2] px-3 py-1 text-[.6rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                  Student
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl">{talent.name}</h3>
              <p className="mt-1 text-sm text-stone-500">
                {talent.affiliation}
              </p>
              <p className="mt-3 text-sm font-medium text-stone-800">
                {talent.focus}
              </p>
              <p className="mt-2 flex-1 text-sm leading-6 text-stone-600">
                {talent.tagline}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 border-t border-stone-100 pt-3 text-[.64rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                View profile
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 06 — Fashion graduates. */
export function FashionGraduatesSection() {
  return (
    <section
      className="section-space"
      aria-labelledby="fashion-graduates-heading"
    >
      <SectionHeading
        headingId="fashion-graduates-heading"
        kicker="Fresh From the Studio"
        title="Fashion Graduates"
        description="New graduates stepping out of fashion programmes with their first fully realised collections and a clear design identity."
        action={
          <SectionLink href="/collections">Explore Collections</SectionLink>
        }
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FASHION_GRADUATES.map((talent) => (
          <a
            key={talent.slug}
            href={`/designers/${talent.slug}`}
            className="group flex flex-col rounded-2xl border border-stone-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-lg"
          >
            <div className="flex items-center justify-between gap-3">
              <span
                className={`grid size-12 flex-none place-items-center rounded-full bg-gradient-to-br font-display text-lg text-white ${talent.tone}`}
              >
                {talent.mark}
              </span>
              <span className="rounded-full bg-[#1c1c1c] px-3 py-1 text-[.6rem] font-semibold uppercase tracking-[.14em] text-[#e2c992]">
                Graduate
              </span>
            </div>
            <h3 className="mt-4 font-display text-2xl">{talent.name}</h3>
            <p className="mt-1 text-sm text-stone-500">{talent.affiliation}</p>
            <p className="mt-3 text-sm font-medium text-stone-800">
              {talent.focus}
            </p>
            <p className="mt-2 flex-1 text-sm leading-6 text-stone-600">
              {talent.tagline}
            </p>
            <span className="mt-4 inline-flex items-center gap-1 border-t border-stone-100 pt-3 text-[.64rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
              View profile
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

/** 07 — Debut collections. */
export function DebutCollectionsSection() {
  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="debut-collections-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="debut-collections-heading"
          kicker="First Full Statements"
          title="Debut Collections"
          description="The first complete collection from each emerging designer — published on Adorzia for discovery, attribution and recognition."
          action={
            <SectionLink href="/collections">Explore Collections</SectionLink>
          }
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {DEBUT_COLLECTIONS.map((collection, index) => (
            <a
              key={collection.slug}
              href={`/collections/${collection.slug}`}
              className="collection-card group overflow-hidden rounded-2xl border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-xl"
            >
              <div
                className={`collection-art bg-gradient-to-br ${collection.tone}`}
              >
                <span className="collection-shape" />
                <span className="collection-number">
                  0{index + 1} / 0{DEBUT_COLLECTIONS.length}
                </span>
              </div>
              <div className="p-5">
                <p className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-[#800020]">
                  {collection.season}
                </p>
                <h3 className="mt-2 font-display text-2xl">
                  {collection.name}
                </h3>
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  {collection.description}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3 text-[.64rem] uppercase tracking-[.14em] text-stone-400">
                  <span>By {collection.designer}</span>
                  <span>
                    {collection.lookCount}{' '}
                    {collection.lookCount === 1 ? 'look' : 'looks'}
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

/** 08 — Original sketches and design concepts. */
export function DesignConceptsSection() {
  return (
    <section
      className="section-space"
      aria-labelledby="original-sketches-heading"
    >
      <SectionHeading
        headingId="original-sketches-heading"
        kicker="From the Sketchbook"
        title="Original Sketches & Design Concepts"
        description="Early drawings, material studies and concept boards shared directly by emerging designers — the raw first step behind every finished piece."
        action={
          <SectionLink href={`${studioUrl}/join`}>
            Share Your Sketches
          </SectionLink>
        }
      />

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {DESIGN_CONCEPTS.map((concept, index) => (
          <a
            key={concept.slug}
            href={`/designs/${concept.slug}`}
            className="group overflow-hidden rounded-2xl border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-lg"
          >
            <div className={`sketch-art sketch-art-${(index % 3) + 1}`}>
              <span>{concept.stage}</span>
            </div>
            <div className="p-5">
              <p className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                {concept.medium}
              </p>
              <h3 className="mt-2 flex items-start justify-between gap-3 font-display text-2xl">
                {concept.title}
                <ArrowUpRight
                  aria-hidden="true"
                  className="mt-1.5 size-4 shrink-0 text-stone-400 transition group-hover:text-[#800020]"
                />
              </h3>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                {concept.description}
              </p>
              <p className="mt-4 border-t border-stone-100 pt-3 text-[.64rem] uppercase tracking-[.14em] text-[#800020]">
                {concept.designer}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

/** 09 — Creative portfolios. */
export function CreativePortfoliosSection() {
  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="creative-portfolios-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="creative-portfolios-heading"
          kicker="The Work So Far"
          title="Creative Portfolios"
          description="A snapshot of each emerging designer’s public portfolio — selected pieces, material direction and design focus."
          action={
            <SectionLink href="/designers">Explore All Designers</SectionLink>
          }
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CREATIVE_PORTFOLIOS.map((talent) => (
            <a
              key={talent.slug}
              href={`/designers/${talent.slug}`}
              className="group flex flex-col rounded-2xl border border-stone-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-lg"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`grid size-12 flex-none place-items-center rounded-full bg-gradient-to-br font-display text-lg text-white ${talent.tone}`}
                >
                  {talent.mark}
                </span>
                <div className="min-w-0">
                  <h3 className="truncate font-display text-2xl">
                    {talent.name}
                  </h3>
                  <p className="truncate text-xs text-stone-500">
                    {talent.specialisation} · {talent.city}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm font-medium text-stone-800">
                {talent.focus}
              </p>
              <ul className="mt-4 flex flex-1 flex-wrap gap-2">
                {talent.portfolioHighlights.map((piece) => (
                  <li
                    key={piece}
                    className="rounded-full border border-stone-200 bg-[#faf8f4] px-3 py-1 text-xs text-stone-600"
                  >
                    {piece}
                  </li>
                ))}
              </ul>
              <span className="mt-5 inline-flex items-center gap-1 border-t border-stone-100 pt-3 text-[.64rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                View portfolio
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 10 — Styleathon discoveries. */
export function StyleathonDiscoveriesSection() {
  return (
    <section
      className="section-space"
      aria-labelledby="styleathon-discoveries-heading"
    >
      <div className="styleathon-panel relative overflow-hidden rounded-[2rem] p-8 text-white sm:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 size-[26rem] rounded-full border border-white/10"
        />

        <div className="relative z-10">
          <SectionHeading
            headingId="styleathon-discoveries-heading"
            kicker="Found in the Arena"
            title="Styleathon Discoveries"
            description="Designers first spotted through Adorzia Styleathon challenges — where raw imagination meets live creative briefs."
            tone="dark"
            action={
              <SectionLink href={styleathonHref} tone="dark">
                Explore Styleathon
              </SectionLink>
            }
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {STYLEATHON_DISCOVERIES.map((entry) => (
              <a
                key={`${entry.slug}-${entry.challenge}`}
                href={`/designers/${entry.slug}`}
                className="group rounded-2xl border border-white/10 bg-white/5 p-5 transition duration-300 hover:border-[#c6a76d]/70 hover:bg-white/10"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#e2c992] px-3 py-1 text-[.6rem] font-semibold uppercase tracking-[.14em] text-[#1c1c1c]">
                    {entry.placement}
                  </span>
                  <span className="text-xs uppercase tracking-[.16em] text-white/50">
                    {entry.year}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-2xl text-white">
                  {entry.challenge}
                </h3>
                <p className="mt-1 text-sm text-[#e2c992]">{entry.talent}</p>
                <p className="mt-2 text-sm leading-6 text-white/65">
                  {entry.description}
                </p>
                <span className="section-link-on-dark mt-4 inline-flex items-center gap-1 text-[.64rem] font-semibold uppercase tracking-[.14em]">
                  View profile
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </span>
              </a>
            ))}
          </div>

          <a className="cta-light mt-8 w-fit" href={styleathonChallengesHref}>
            Discover Challenges
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

/** 11 — Emerging designer stories. */
export function EmergingStoriesSection() {
  return (
    <section
      className="section-space"
      aria-labelledby="emerging-stories-heading"
    >
      <SectionHeading
        headingId="emerging-stories-heading"
        kicker="In Their Own Words"
        title="Emerging Designer Stories"
        description="Interviews, studio visits and first-person stories from the designers behind the next wave of fashion."
        action={<SectionLink href="/editorial">Read All Stories</SectionLink>}
      />

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {EMERGING_STORIES.map((story, index) => (
          <a
            key={story.slug}
            href={`/editorial/${story.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-lg"
          >
            <div className={`story-art story-art-${(index % 3) + 1}`}>
              <span>{story.type}</span>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-display text-xl leading-snug">
                {story.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-stone-600">
                {story.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-[.64rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                Read the story
                <ArrowRight
                  aria-hidden="true"
                  className="size-3.5 transition group-hover:translate-x-0.5"
                />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
