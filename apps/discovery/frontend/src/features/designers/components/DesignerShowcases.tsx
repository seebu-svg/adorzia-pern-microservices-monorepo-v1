import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  ShieldCheck,
  Star,
} from 'lucide-react';

import {
  DESIGNER_DIRECTORY,
  DESIGNER_LOCATIONS,
  SPECIALISATION_SUMMARIES,
  formatDesignerPlace,
} from '../../../data/designers';
import { appUrls } from '../../../utils/env';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';

const studioUrl = appUrls.studio;

const FEATURED_DESIGNERS = DESIGNER_DIRECTORY.filter(
  (designer) => designer.featured,
);

const TRENDING_DESIGNERS = DESIGNER_DIRECTORY.filter(
  (designer) => designer.trendingRank !== null,
).sort((a, b) => (a.trendingRank ?? 0) - (b.trendingRank ?? 0));

const VERIFIED_DESIGNERS = DESIGNER_DIRECTORY.filter(
  (designer) => designer.verified,
);

const EMERGING_TALENT = DESIGNER_DIRECTORY.filter(
  (designer) => designer.emerging,
);

const COLLABORATION_READY = DESIGNER_DIRECTORY.filter(
  (designer) => designer.availableForCollaboration,
);

/** 03 — Featured designers. */
export function FeaturedDesignersShowcase() {
  return (
    <section
      className="section-space"
      aria-labelledby="featured-designers-heading"
    >
      <SectionHeading
        headingId="featured-designers-heading"
        kicker="The Creative Minds"
        title="Featured Designers"
        description="Discover the designers whose imagination, craftsmanship and distinctive perspectives are shaping the identity of fashion."
        action={
          <SectionLink href="#all-designers">Explore All Designers</SectionLink>
        }
      />

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURED_DESIGNERS.map((designer, index) => (
          <a
            href={`/designers/${designer.slug}`}
            key={designer.slug}
            className="person-card group"
          >
            <div className={`portrait-art bg-gradient-to-br ${designer.tone}`}>
              <span className="portrait-initials">{designer.mark}</span>
              <span className="portrait-index">
                0{index + 1} / 0{FEATURED_DESIGNERS.length}
              </span>
            </div>
            <div className="flex items-start justify-between px-1 pt-4">
              <div>
                <p className="font-display text-2xl">
                  {designer.name}
                  {designer.verified ? (
                    <BadgeCheck
                      aria-hidden="true"
                      className="ml-2 inline size-4 fill-[#800020] text-white"
                    />
                  ) : null}
                </p>
                <p className="mt-1 text-sm text-stone-500">
                  {designer.specialisation} · {formatDesignerPlace(designer)}
                </p>
              </div>
              <ArrowUpRight
                aria-hidden="true"
                className="mt-1 size-4 text-stone-400 transition group-hover:text-[#800020]"
              />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

/** 04 — Trending designers. */
export function TrendingDesignersSection() {
  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="trending-designers-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="trending-designers-heading"
          kicker="Rising This Season"
          title="Trending Designers"
          description="The designers gathering attention across the Adorzia community right now — ranked by the momentum of their work."
          action={
            <SectionLink href="/designers?sort=collections#all-designers">
              Browse the Directory
            </SectionLink>
          }
        />

        <ol className="mt-8 grid gap-3">
          {TRENDING_DESIGNERS.map((designer, index) => (
            <li key={designer.slug}>
              <a
                href={`/designers/${designer.slug}`}
                className="group flex flex-wrap items-center gap-4 rounded-2xl border border-stone-200 bg-white p-4 transition duration-300 hover:border-[#c6a76d] hover:shadow-lg sm:flex-nowrap sm:gap-6 sm:p-5"
              >
                <span className="flex w-12 flex-none items-center gap-1 font-display text-3xl text-[#c6a76d]">
                  <Star aria-hidden="true" className="size-4 fill-current" />0
                  {index + 1}
                </span>
                <span
                  className={`grid size-14 flex-none place-items-center rounded-full bg-gradient-to-br font-display text-xl text-white ${designer.tone}`}
                >
                  {designer.mark}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5 font-display text-2xl">
                    {designer.name}
                    {designer.verified ? (
                      <BadgeCheck
                        aria-hidden="true"
                        className="size-4 fill-[#800020] text-white"
                      />
                    ) : null}
                  </span>
                  <span className="mt-0.5 block text-sm text-stone-500">
                    {designer.specialisation} · {formatDesignerPlace(designer)}
                  </span>
                </span>
                <span className="hidden max-w-xs text-sm leading-6 text-stone-500 xl:block">
                  {designer.tagline}
                </span>
                <span className="ml-auto inline-flex items-center gap-1 text-[.68rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                  View profile
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** 05 — Verified designers. */
export function VerifiedDesignersSection() {
  return (
    <section
      className="section-space"
      aria-labelledby="verified-designers-heading"
    >
      <SectionHeading
        headingId="verified-designers-heading"
        kicker="Identity, Confirmed"
        title="Verified Designers"
        description="Verified designers have confirmed their identity, portfolio and creative attribution with Adorzia — so every credit leads back to a real creative."
        action={
          <SectionLink href="/how-it-works">How Verification Works</SectionLink>
        }
      />

      <div className="mt-8 rounded-2xl border border-stone-200 bg-[#faf8f4] p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-3 text-sm text-stone-600">
          <span className="inline-flex size-10 items-center justify-center rounded-full bg-[#800020] text-white">
            <ShieldCheck aria-hidden="true" className="size-5" />
          </span>
          <p>
            <span className="font-semibold text-stone-900">
              {VERIFIED_DESIGNERS.length} verified designers
            </span>{' '}
            across {SPECIALISATION_SUMMARIES.length} specialisations and{' '}
            {DESIGNER_LOCATIONS.length} cities.
          </p>
        </div>

        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {VERIFIED_DESIGNERS.map((designer) => (
            <li key={designer.slug}>
              <a
                href={`/designers/${designer.slug}`}
                className="group flex items-center gap-3 rounded-xl border border-stone-200 bg-white p-4 transition duration-300 hover:border-[#c6a76d] hover:shadow-md"
              >
                <span
                  className={`grid size-11 flex-none place-items-center rounded-full bg-gradient-to-br font-display text-lg text-white ${designer.tone}`}
                >
                  {designer.mark}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5 font-medium">
                    <span className="truncate">{designer.name}</span>
                    <BadgeCheck
                      aria-hidden="true"
                      className="size-4 shrink-0 fill-[#800020] text-white"
                    />
                  </span>
                  <span className="mt-0.5 block truncate text-xs text-stone-500">
                    {designer.specialisation} · {designer.city}
                  </span>
                </span>
                <span className="text-[.6rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                  Verified
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** 06 — Emerging fashion talent. */
export function EmergingDesignersSection() {
  return (
    <section
      className="dark-feature"
      aria-labelledby="emerging-designers-heading"
    >
      <div className="mx-auto max-w-6xl py-16 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-[#c6a76d]">The Next Generation</p>
            <h2
              id="emerging-designers-heading"
              className="editorial-heading mt-3 max-w-3xl text-5xl leading-tight text-white sm:text-6xl"
            >
              Emerging Fashion Talent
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
          <div className="flex flex-wrap gap-3">
            <a href="/designers/emerging-talent" className="cta-light w-fit">
              Discover Emerging Talent
              <ArrowRight aria-hidden="true" className="size-4" />
            </a>
            <a href="#all-designers" className="cta-outline w-fit">
              Explore All Designers
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EMERGING_TALENT.map((designer, index) => (
            <a
              key={designer.slug}
              href={`/designers/${designer.slug}`}
              className="emerging-card group"
            >
              <span
                className={`emerging-avatar emerging-avatar-${(index % 3) + 1}`}
              >
                {designer.mark}
              </span>
              <span>
                <span className="block font-display text-2xl text-white">
                  {designer.name}
                </span>
                <span className="mt-1 block text-xs text-white/55">
                  {designer.specialisation} · {designer.city}
                </span>
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="ml-auto size-4 shrink-0 text-white/55 transition group-hover:text-[#c6a76d]"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 07 — Designers by specialisation. */
export function SpecialisationsSection() {
  return (
    <section
      className="section-space"
      aria-labelledby="specialisations-heading"
    >
      <SectionHeading
        headingId="specialisations-heading"
        kicker="By Craft & Discipline"
        title="Designers by Specialisation"
        description="Explore designers grouped by their craft — from hand-finished couture to circular, material-led practices."
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SPECIALISATION_SUMMARIES.map((item) => (
          <a
            key={item.specialisation}
            href={item.href}
            className="group flex min-h-44 flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-lg"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-2xl">{item.specialisation}</h3>
              <ArrowUpRight
                aria-hidden="true"
                className="mt-1 size-4 shrink-0 text-stone-400 transition group-hover:text-[#800020]"
              />
            </div>
            <div className="mt-4">
              <p className="text-sm leading-6 text-stone-500">
                {item.description}
              </p>
              <p className="mt-3 text-[.65rem] font-semibold uppercase tracking-[.16em] text-[#800020]">
                {item.count} {item.count === 1 ? 'designer' : 'designers'}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

/** 08 — Designers by location. */
export function LocationsSection() {
  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="locations-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="locations-heading"
          kicker="Around the World"
          title="Designers by Location"
          description="Discover creative communities across the world — from Lagos and Accra to Paris, Seoul and beyond."
        />

        <div className="mt-8 flex flex-wrap gap-3">
          {DESIGNER_LOCATIONS.map((location) => (
            <a
              key={location.city}
              href={location.href}
              className="group inline-flex items-center gap-4 rounded-2xl border border-stone-200 bg-white px-5 py-3.5 transition duration-300 hover:-translate-y-0.5 hover:border-[#c6a76d] hover:shadow-md"
            >
              <span>
                <span className="block font-display text-xl">
                  {location.city}
                </span>
                <span className="block text-xs text-stone-500">
                  {location.country}
                </span>
              </span>
              <span className="rounded-full bg-[#f4ece2] px-2.5 py-1 text-[.6rem] font-semibold uppercase tracking-[.12em] text-[#800020]">
                {location.count}{' '}
                {location.count === 1 ? 'designer' : 'designers'}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 09 — Designers available for collaboration. */
export function CollaborationReadySection() {
  return (
    <section
      className="section-space"
      aria-labelledby="collaboration-designers-heading"
    >
      <SectionHeading
        headingId="collaboration-designers-heading"
        kicker="Open to Partnerships"
        title="Designers Available for Collaboration"
        description="Designers currently open to commissions, freelance projects and brand partnerships."
        action={
          <SectionLink href="/collaborations">
            Discover Collaborations
          </SectionLink>
        }
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {COLLABORATION_READY.map((designer) => (
          <a
            key={designer.slug}
            href={`/designers/${designer.slug}`}
            className="group flex items-start gap-4 rounded-2xl border border-stone-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-lg"
          >
            <span
              className={`grid size-14 flex-none place-items-center rounded-full bg-gradient-to-br font-display text-xl text-white ${designer.tone}`}
            >
              {designer.mark}
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-1.5 font-display text-xl">
                {designer.name}
                {designer.verified ? (
                  <BadgeCheck
                    aria-hidden="true"
                    className="size-4 shrink-0 fill-[#800020] text-white"
                  />
                ) : null}
              </span>
              <span className="mt-0.5 block text-sm text-stone-500">
                {designer.specialisation} · {formatDesignerPlace(designer)}
              </span>
              <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#f4ece2] px-2.5 py-1 text-[.6rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                Available for collaboration
              </span>
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 shrink-0 text-stone-400 transition group-hover:text-[#800020]"
            />
          </a>
        ))}
      </div>
    </section>
  );
}

/** 11 — Join as Designer call to action. */
export function JoinDesignerCta() {
  return (
    <section
      id="join-as-designer"
      className="section-space"
      aria-labelledby="join-designer-heading"
    >
      <div className="community-designer relative overflow-hidden rounded-[2rem] p-8 text-white sm:p-12 lg:p-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 size-[26rem] rounded-full border border-white/10"
        />

        <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <p className="eyebrow text-[#e2c992]">Join as Designer</p>
            <h2
              id="join-designer-heading"
              className="editorial-heading mt-3 text-4xl leading-tight sm:text-5xl"
            >
              Your Creativity Deserves Recognition.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/70">
              Build your professional identity, publish your portfolio and
              connect with fashion brands looking for original creative
              perspectives.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="cta-light" href={`${studioUrl}/join`}>
                Join as Designer
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
              <a className="cta-outline" href="/opportunities">
                Explore Opportunities
              </a>
            </div>
          </div>

          <ul className="grid gap-3">
            {[
              'A public profile and portfolio that carry your name',
              'Discoveries by brands looking for fresh creative talent',
              'Creative recognition through verified design attribution',
            ].map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-white/80 backdrop-blur-sm"
              >
                <BadgeCheck
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-[#e2c992]"
                />
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
