import { BadgeCheck } from 'lucide-react';

import type { CollaborationProfile } from '../../../../data/collaborationProfiles';
import type { CollaborationRecord } from '../../../../data/collaborations';
import {
  SectionHeading,
  SectionLink,
} from '../../../landing/components/SectionHeading';

/** 09: Contributor credits. */
export function CollaborationCreditsSection({
  profile,
}: {
  profile: CollaborationProfile;
}) {
  return (
    <section
      id="collaboration-contributors"
      className="section-space scroll-mt-24 border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="collaboration-contributors-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="collaboration-contributors-heading"
          kicker="Who Made It"
          title="Contributor Credits"
          description={`Every role behind ${profile.title}, credited openly and linked to the people and studios responsible.`}
        />

        <ul className="mt-8 grid gap-3">
          {profile.credits.map((credit) => (
            <li
              key={credit.role}
              className="flex items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-white px-5 py-4 sm:px-6"
            >
              <span>
                <span className="block text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                  {credit.role}
                </span>
                <a
                  href={credit.href}
                  className="mt-1 inline-block font-display text-2xl underline-offset-4 transition hover:text-[#800020] hover:underline"
                >
                  {credit.name}
                </a>
              </span>
              <span className="flex items-center gap-3 text-right">
                <span className="hidden text-xs text-stone-500 sm:block">
                  {credit.note}
                </span>
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-12">
          <p className="eyebrow">Creative Contributors</p>
          <h3 className="editorial-heading mt-2 text-3xl leading-tight">
            The wider circle
          </h3>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
                <h4 className="mt-4 font-display text-2xl">
                  {contributor.name}
                </h4>
                <p className="mt-1 text-[.65rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                  {contributor.role}
                </p>
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  {contributor.craft}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** 10: Digital design passports. */
export function CollaborationPassportsSection({
  profile,
}: {
  profile: CollaborationProfile;
}) {
  return (
    <section
      className="dark-feature"
      aria-labelledby="collaboration-passports-heading"
    >
      <div className="mx-auto max-w-6xl py-16 sm:py-20">
        <SectionHeading
          tone="dark"
          headingId="collaboration-passports-heading"
          kicker="Creative Attribution"
          title="Digital Design Passports"
          description={`Every piece from ${profile.title} is recorded with a Digital Design Passport noting its origin, materials and creative contributors.`}
          action={
            <SectionLink tone="dark" href="/design-passport">
              Explore Digital Design Passports
            </SectionLink>
          }
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {profile.passports.map((passport) => (
            <article key={passport.id} className="passport-card rounded-2xl">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-logo text-xl tracking-[.18em] text-stone-900">
                    ADORZIA
                  </p>
                  <p className="mt-1 text-[.6rem] uppercase tracking-[.18em] text-stone-500">
                    Digital Design Passport
                  </p>
                </div>
                <BadgeCheck
                  aria-hidden="true"
                  className="size-5 fill-[#800020] text-white"
                />
              </div>
              <p className="mt-8 font-display text-3xl leading-tight text-stone-900">
                {passport.piece}
              </p>
              <p className="mt-1 text-sm text-stone-500">
                {passport.collection}
              </p>
              <dl className="mt-6 grid gap-2 text-xs text-stone-500">
                <div className="flex justify-between gap-3">
                  <dt className="uppercase tracking-[.14em]">Passport</dt>
                  <dd>
                    <a
                      href={`/design-passport/${passport.id}`}
                      className="font-mono text-stone-800 underline-offset-4 transition hover:text-[#800020] hover:underline"
                    >
                      {passport.id}
                    </a>
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="uppercase tracking-[.14em]">Issued</dt>
                  <dd className="text-stone-800">{passport.issued}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="uppercase tracking-[.14em]">Status</dt>
                  <dd className="font-semibold text-[#800020]">
                    {passport.status}
                  </dd>
                </div>
              </dl>
              <a href="/verify" className="section-link mt-6">
                Verify this Design
              </a>
              <span className="passport-stamp" aria-hidden="true">
                ADZ
                <span>
                  {passport.status === 'Verified' ? 'Verified' : 'Review'}
                </span>
              </span>
            </article>
          ))}
        </div>

        <div className="mt-8">
          <a href="/verify" className="cta-outline">
            Verify a Design
          </a>
        </div>
      </div>
    </section>
  );
}

/** 11: Behind the scenes. */
export function CollaborationBehindScenesSection({
  profile,
}: {
  profile: CollaborationProfile;
}) {
  return (
    <section
      className="section-space scroll-mt-24"
      aria-labelledby="collaboration-behind-scenes-heading"
    >
      <SectionHeading
        headingId="collaboration-behind-scenes-heading"
        kicker="In the Studio"
        title="Behind the Scenes"
        description={`Sketches, toiles and quiet studio moments from the making of ${profile.title}.`}
      />

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {profile.behindScenes.map((entry) => (
          <article
            key={entry.title}
            className="overflow-hidden rounded-2xl border border-stone-200 bg-white"
          >
            <div
              className={`relative flex h-40 items-end bg-gradient-to-br p-4 ${entry.tone}`}
            >
              <span
                aria-hidden="true"
                className="absolute right-4 top-0 font-logo text-7xl leading-none text-white/15"
              >
                {profile.brandIdentity.mark}
              </span>
              <span className="relative z-10 rounded-full bg-black/25 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] text-white backdrop-blur-sm">
                {entry.stage}
              </span>
            </div>
            <div className="p-5 sm:p-6">
              <p className="eyebrow">{entry.medium}</p>
              <h3 className="mt-2 font-display text-2xl leading-snug">
                {entry.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                {entry.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/** 12: Related collaborations. */
export function RelatedCollaborationsSection({
  collaborations,
}: {
  collaborations: readonly CollaborationRecord[];
}) {
  return (
    <section
      className="section-space scroll-mt-24 border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="collaboration-related-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="collaboration-related-heading"
          kicker="Continue Discovering"
          title="Related Collaborations"
          description="Creative partnerships with a shared partner, format or season, chosen to keep the discovery going."
          action={
            <SectionLink href="/collaborations">
              Explore All Collaborations
            </SectionLink>
          }
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {collaborations.map((collaboration) => (
            <a
              key={collaboration.slug}
              href={`/collaborations/${collaboration.slug}`}
              className="collab-panel group block overflow-hidden rounded-[1.75rem] p-6 text-white"
            >
              <span aria-hidden="true" className="collab-orb collab-orb-one" />
              <span aria-hidden="true" className="collab-orb collab-orb-two" />
              <span className="relative z-10 flex h-full flex-col">
                <span className="flex items-center justify-between gap-3">
                  <span className="text-[.6rem] uppercase tracking-[.16em] text-[#e2c992]">
                    {collaboration.year} · {collaboration.kind}
                  </span>
                </span>
                <span className="mt-4 block font-display text-2xl leading-tight">
                  {collaboration.title}
                </span>
                <span className="mt-3 block flex-1 text-sm leading-6 text-white/70">
                  {collaboration.description}
                </span>
                <span className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
                  <span className="text-[.62rem] uppercase tracking-[.14em] text-white/50">
                    {collaboration.outcome}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#e2c992]">
                    View collaboration
                  </span>
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Fallback content for unknown /collaborations/:slug routes. */
export function CollaborationNotFound({ slug }: { slug: string }) {
  return (
    <section
      className="section-space"
      aria-labelledby="collaboration-not-found-heading"
    >
      <div className="mx-auto max-w-2xl rounded-[2rem] border border-stone-200 bg-white p-10 text-center sm:p-16">
        <p className="eyebrow">Collaboration Not Found</p>
        <h1
          id="collaboration-not-found-heading"
          className="editorial-heading mt-3 text-4xl leading-tight sm:text-5xl"
        >
          We couldn’t find “{slug}”.
        </h1>
        <p className="mt-4 text-sm leading-7 text-stone-600">
          The collaboration you’re looking for may have moved, changed its
          address or not been published yet. Explore the collaborations
          directory to discover brand and designer partnerships on Adorzia.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="/collaborations" className="cta-primary">
            Explore All Collaborations
          </a>
          <a href="/" className="cta-secondary">
            Back to Home
          </a>
        </div>
      </div>
    </section>
  );
}
