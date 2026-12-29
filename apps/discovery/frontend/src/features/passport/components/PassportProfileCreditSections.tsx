import {
  BadgeCheck,
  MapPin,
  ShieldCheck,
  Users,
} from 'lucide-react';

import type {
  PassportPerson,
  PassportProfile,
} from '../../../data/passportProfiles';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';
import { PASSPORT_SOURCE_LABELS } from './PassportProfileHeroSections';

/** 04: Brand information. */
export function PassportBrandSection({
  profile,
}: {
  profile: PassportProfile;
}) {
  const house = profile.house;
  const facts: [string, string][] = [
    ['House', house.name],
    ['Record type', house.label],
    ['Based in', `${house.city}, ${house.country}`],
    ['Verification', house.verified ? 'Verified house' : 'Review in progress'],
    ['On Adorzia since', String(house.since)],
    ['Passport source', PASSPORT_SOURCE_LABELS[profile.source]],
  ];

  return (
    <section
      id="passport-brand"
      className="section-space scroll-mt-24 border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="passport-brand-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="passport-brand-heading"
          kicker="The House Behind the Passport"
          title="Brand Information"
          description={`${house.name} registered ${profile.piece} and stands behind the origin, materials and credits recorded on this passport.`}
          action={<SectionLink href="/brands">Explore Brands</SectionLink>}
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
          <article className="flex flex-col overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white">
            <div
              className={`relative flex min-h-48 flex-col justify-between overflow-hidden bg-gradient-to-br p-6 text-white sm:p-8 ${house.tone}`}
            >
              <span
                aria-hidden="true"
                className="absolute -right-6 -top-10 font-logo text-[11rem] leading-none text-white/15"
              >
                {house.mark}
              </span>
              <span className="relative z-10 self-start rounded-full bg-black/25 px-3 py-1 text-[.6rem] uppercase tracking-[.16em] text-white backdrop-blur-sm">
                {house.label}
              </span>
              <div className="relative z-10">
                <h3 className="editorial-heading flex items-center gap-2 text-3xl leading-tight">
                  {house.name}
                  {house.verified ? (
                    <BadgeCheck
                      aria-hidden="true"
                      className="size-5 shrink-0 fill-[#800020] text-white"
                    />
                  ) : null}
                </h3>
                <p className="mt-2 flex items-center gap-1.5 text-[.65rem] uppercase tracking-[.14em] text-white/80">
                  <MapPin aria-hidden="true" className="size-3.5" />
                  {house.city}, {house.country}
                </p>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <p className="text-sm leading-7 text-stone-600">
                {house.tagline}
              </p>
              <p className="mt-4 text-sm leading-7 text-stone-600">
                {profile.piece} is held on this passport as a{' '}
                {profile.pieceType.toLowerCase()} from {profile.collection.name},
                produced under the {house.name} record.
              </p>
              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                <a href={house.href} className="cta-primary">
                  View house profile
                </a>
                {house.website ? (
                  <a
                    href={house.website}
                    target="_blank"
                    rel="noreferrer"
                    className="cta-secondary"
                  >
                    Official Website
                  </a>
                ) : null}
              </div>
            </div>
          </article>

          <article className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
            <p className="eyebrow">House Record</p>
            <h3 className="editorial-heading mt-2 text-3xl leading-tight">
              The label behind the design
            </h3>
            <dl className="mt-6 grid gap-3 text-sm">
              {facts.map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-start justify-between gap-4 border-b border-stone-100 pb-3 last:border-b-0 last:pb-0"
                >
                  <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                    {label}
                  </dt>
                  <dd className="text-right font-medium text-stone-800">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
            {house.website ? (
              <a
                href={house.website}
                target="_blank"
                rel="noreferrer"
                className="section-link mt-6"
              >
                {house.website.replace(/^https?:\/\//, '')}
              </a>
            ) : (
              <p className="mt-6 inline-flex items-center gap-2 text-xs text-stone-500">
                <ShieldCheck
                  aria-hidden="true"
                  className="size-4 text-[#800020]"
                />
                House profile verified on Adorzia
              </p>
            )}
          </article>
        </div>
      </div>
    </section>
  );
}

/** 05: Lead designer. */
export function PassportLeadDesignerSection({
  profile,
}: {
  profile: PassportProfile;
}) {
  const person = profile.leadDesigner;
  const facts: [string, string][] = [
    ['Role', person.role],
    ['Attribution', person.verified ? 'Verified designer' : 'In review'],
    ['Credited on', profile.piece],
    ['House', profile.house.name],
  ];

  return (
    <section
      id="passport-lead-designer"
      className="section-space scroll-mt-24"
      aria-labelledby="passport-lead-designer-heading"
    >
      <SectionHeading
        headingId="passport-lead-designer-heading"
        kicker="Designed By"
        title="Lead Designer"
        description={`${profile.piece} was led by ${person.name}, the designer credited first on this passport.`}
        action={<SectionLink href="/designers">Explore Designers</SectionLink>}
      />

      <article className="mt-8 overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white">
        <div className="grid lg:grid-cols-[.85fr_1.15fr]">
          <div
            className={`relative flex min-h-64 flex-col justify-between overflow-hidden bg-gradient-to-br p-6 text-white sm:p-8 ${person.tone}`}
          >
            <span
              aria-hidden="true"
              className="absolute -right-8 -top-10 font-logo text-[12rem] leading-none text-white/15"
            >
              {person.mark}
            </span>
            <span className="relative z-10 self-start rounded-full bg-black/25 px-3 py-1 text-[.6rem] uppercase tracking-[.16em] text-white backdrop-blur-sm">
              {person.role}
            </span>
            <div className="relative z-10 flex items-end gap-4">
              <span className="grid size-20 flex-none place-items-center rounded-2xl border border-white/40 bg-white/15 font-display text-3xl backdrop-blur-sm">
                {person.mark}
              </span>
              <div>
                <h3 className="editorial-heading flex items-center gap-2 text-3xl leading-tight">
                  {person.name}
                  {person.verified ? (
                    <BadgeCheck
                      aria-hidden="true"
                      className="size-5 shrink-0 fill-[#800020] text-white"
                    />
                  ) : null}
                </h3>
                <p className="mt-1 text-[.65rem] uppercase tracking-[.14em] text-white/80">
                  {person.note}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col p-6 sm:p-8">
            <p className="eyebrow">Lead Designer</p>
            <p className="mt-3 text-base leading-8 text-stone-600">
              {person.bio}
            </p>

            <dl className="mt-6 grid gap-3 border-t border-stone-100 pt-5 text-sm">
              {facts.map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-start justify-between gap-4 border-b border-stone-100 pb-3 last:border-b-0 last:pb-0"
                >
                  <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                    {label}
                  </dt>
                  <dd className="text-right font-medium text-stone-800">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-auto pt-6">
              <a href={person.href} className="cta-primary">
                View designer profile
              </a>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}

function PassportPersonCard({ person }: { person: PassportPerson }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white">
      <div
        className={`relative flex h-24 items-end overflow-hidden bg-gradient-to-br p-4 ${person.tone}`}
      >
        <span
          aria-hidden="true"
          className="absolute right-4 top-0 font-display text-7xl leading-none text-white/20"
        >
          {person.mark}
        </span>
        <span className="relative z-10 grid size-11 place-items-center rounded-xl border border-white/40 bg-white/15 font-display text-lg text-white backdrop-blur-sm">
          {person.mark}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[.6rem] font-semibold uppercase tracking-[.16em] text-[#800020]">
          {person.role}
        </p>
        <h3 className="mt-1 flex items-center gap-1.5 font-display text-2xl leading-snug">
          {person.name}
          {person.verified ? (
            <BadgeCheck
              aria-hidden="true"
              className="size-4 shrink-0 fill-[#800020] text-white"
            />
          ) : null}
        </h3>
        <p className="mt-1 text-[.64rem] uppercase tracking-[.14em] text-stone-400">
          {person.note}
        </p>
        <p className="mt-3 flex-1 text-sm leading-6 text-stone-600">
          {person.bio}
        </p>
        <a
          href={person.href}
          className="section-link mt-5 border-t border-stone-100 pt-4 text-xs"
        >
          View profile
        </a>
      </div>
    </article>
  );
}

/** 06: Co-designers. */
export function PassportCoDesignersSection({
  profile,
}: {
  profile: PassportProfile;
}) {
  const team = profile.coDesigners;

  return (
    <section
      id="passport-co-designers"
      className="section-space scroll-mt-24 border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="passport-co-designers-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="passport-co-designers-heading"
          kicker="Built Together"
          title="Co-Designers"
          description={`The designers who developed ${profile.piece} alongside ${profile.leadDesigner.name} at ${profile.house.name}.`}
          action={
            <SectionLink href="#passport-contributors">
              Contributors
            </SectionLink>
          }
        />

        {team.length > 0 ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((person) => (
              <PassportPersonCard
                key={`${person.name}-${person.role}`}
                person={person}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-stone-200 bg-white p-6">
            <Users
              aria-hidden="true"
              className="mt-0.5 size-5 flex-none text-[#800020]"
            />
            <p className="text-sm leading-7 text-stone-600">
              {profile.piece} is credited to {profile.leadDesigner.name} as sole
              designer, with the wider studio team listed under additional
              contributors.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

function PassportRoleSection({
  sectionId,
  headingId,
  kicker,
  title,
  description,
  person,
}: {
  sectionId: string;
  headingId: string;
  kicker: string;
  title: string;
  description: string;
  person: PassportPerson;
}) {
  return (
    <section
      id={sectionId}
      className="section-space scroll-mt-24"
      aria-labelledby={headingId}
    >
      <SectionHeading
        headingId={headingId}
        kicker={kicker}
        title={title}
        description={description}
        action={
          <SectionLink href="#passport-contributors">Contributors</SectionLink>
        }
      />

      <article className="mt-8 overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white">
        <div className="grid lg:grid-cols-[.7fr_1.3fr]">
          <div
            className={`relative flex min-h-56 flex-col justify-between overflow-hidden bg-gradient-to-br p-6 text-white sm:p-8 ${person.tone}`}
          >
            <span
              aria-hidden="true"
              className="absolute -right-8 -top-10 font-logo text-[11rem] leading-none text-white/15"
            >
              {person.mark}
            </span>
            <span className="relative z-10 self-start rounded-full bg-black/25 px-3 py-1 text-[.6rem] uppercase tracking-[.16em] text-white backdrop-blur-sm">
              {person.role}
            </span>
            <div className="relative z-10 flex items-end gap-4">
              <span className="grid size-16 flex-none place-items-center rounded-2xl border border-white/40 bg-white/15 font-display text-2xl backdrop-blur-sm">
                {person.mark}
              </span>
              <div>
                <h3 className="editorial-heading flex items-center gap-2 text-2xl leading-tight">
                  {person.name}
                  {person.verified ? (
                    <BadgeCheck
                      aria-hidden="true"
                      className="size-5 shrink-0 fill-[#800020] text-white"
                    />
                  ) : null}
                </h3>
                <p className="mt-1 text-[.65rem] uppercase tracking-[.14em] text-white/80">
                  {person.role}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col p-6 sm:p-8">
            <p className="eyebrow">On {title}</p>
            <p className="mt-3 text-base leading-8 text-stone-600">
              {person.bio}
            </p>
            <p className="mt-3 text-sm leading-7 text-stone-600">
              Credited role: {person.role} · {person.note}
            </p>
            <div className="mt-auto pt-6">
              <a href={person.href} className="cta-primary">
                View {person.name}
              </a>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}

/** 07: Textile designer. */
export function PassportTextileDesignerSection({
  profile,
}: {
  profile: PassportProfile;
}) {
  const person = profile.textileDesigner;
  return (
    <PassportRoleSection
      sectionId="passport-textile-designer"
      headingId="passport-textile-designer-heading"
      kicker="Cloth & Surface"
      title="Textile Designer"
      description={`${person.name} developed and sourced the cloths recorded for ${profile.piece} at ${profile.house.name}.`}
      person={person}
    />
  );
}

/** 08: Embroidery designer. */
export function PassportEmbroideryDesignerSection({
  profile,
}: {
  profile: PassportProfile;
}) {
  const person = profile.embroideryDesigner;
  return (
    <PassportRoleSection
      sectionId="passport-embroidery-designer"
      headingId="passport-embroidery-designer-heading"
      kicker="Embellishment & Handwork"
      title="Embroidery Designer"
      description={`${person.name} led the surface embellishment and hand embroidery applied to ${profile.piece}.`}
      person={person}
    />
  );
}

/** 09: Pattern maker. */
export function PassportPatternMakerSection({
  profile,
}: {
  profile: PassportProfile;
}) {
  const person = profile.patternMaker;
  return (
    <PassportRoleSection
      sectionId="passport-pattern-maker"
      headingId="passport-pattern-maker-heading"
      kicker="Fit & Construction"
      title="Pattern Maker"
      description={`${person.name} translated the design of ${profile.piece} into toiles, blocks and final patterns.`}
      person={person}
    />
  );
}

/** 10: Additional creative contributors. */
export function PassportContributorsSection({
  profile,
}: {
  profile: PassportProfile;
}) {
  return (
    <section
      id="passport-contributors"
      className="section-space scroll-mt-24 border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="passport-contributors-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="passport-contributors-heading"
          kicker="The Wider Studio"
          title="Additional Creative Contributors"
          description={`Specialists, artisans and studio roles who supported the making of ${profile.piece} beyond the named design leads.`}
        />

        {profile.contributors.length > 0 ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {profile.contributors.map((contributor) => (
              <article
                key={`${contributor.name}-${contributor.role}`}
                className="rounded-2xl border border-stone-200 bg-white p-6"
              >
                <span
                  className={`grid size-14 place-items-center rounded-full bg-gradient-to-br font-display text-lg text-white ${contributor.tone}`}
                >
                  {contributor.initials}
                </span>
                <h3 className="mt-4 font-display text-2xl">
                  {contributor.name}
                </h3>
                <p className="mt-1 text-[.65rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                  {contributor.role}
                </p>
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  {contributor.craft}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-stone-200 bg-white p-6">
            <Users
              aria-hidden="true"
              className="mt-0.5 size-5 flex-none text-[#800020]"
            />
            <p className="text-sm leading-7 text-stone-600">
              No additional contributors are recorded beyond the named design
              team on this passport.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
