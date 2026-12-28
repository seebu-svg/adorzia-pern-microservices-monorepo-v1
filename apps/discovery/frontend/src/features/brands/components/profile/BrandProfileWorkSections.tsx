import { ArrowRight, ArrowUpRight, BadgeCheck } from 'lucide-react';

import type { BrandProfile } from '../../../../data/brandProfiles';
import {
  SectionHeading,
  SectionLink,
} from '../../../landing/components/SectionHeading';

/** 07 — Latest collections. */
export function LatestCollectionsSection({
  profile,
}: {
  profile: BrandProfile;
}) {
  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="brand-latest-collections-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="brand-latest-collections-heading"
          kicker="New From the House"
          title="Latest Collections"
          description={`Recent collections published by ${profile.name}, each with its creative credits attached.`}
          action={
            <SectionLink href="/collections">Explore Collections</SectionLink>
          }
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {profile.latestCollections.map((collection, index) => (
            <a
              key={collection.slug}
              href={`/collections/${collection.slug}`}
              className="collection-card group"
            >
              <div
                className={`collection-art relative bg-gradient-to-br ${collection.tone}`}
              >
                <span className="collection-shape" />
                <span className="absolute left-4 top-4 z-[2] rounded-full bg-black/25 px-3 py-1 text-[.6rem] uppercase tracking-[.16em] text-white backdrop-blur-sm">
                  {collection.season}
                </span>
                <span className="collection-number">
                  COLLECTION 0{index + 1}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="absolute right-5 top-5 z-[2] size-5 text-white/80"
                />
              </div>
              <div className="pt-4">
                <p className="font-display text-2xl">{collection.name}</p>
                <p className="mt-1 text-sm text-stone-500">
                  {collection.lookCount} looks · {collection.category}
                </p>
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  {collection.description}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 08 — Collection archive. */
export function CollectionArchiveSection({
  profile,
}: {
  profile: BrandProfile;
}) {
  return (
    <section className="section-space" aria-labelledby="brand-archive-heading">
      <SectionHeading
        headingId="brand-archive-heading"
        kicker="From the Archive"
        title="Collection Archive"
        description={`A chronological record of earlier ${profile.name} releases, from debut studies to past seasons.`}
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {profile.archive.map((entry) => (
          <a
            key={entry.slug}
            href={`/collections/${entry.slug}`}
            className="group flex gap-5 rounded-2xl border border-stone-200 bg-white p-5 transition duration-300 hover:-translate-y-0.5 hover:border-[#c6a76d] hover:shadow-lg sm:p-6"
          >
            <span className="flex-none border-r border-stone-100 pr-5 text-center">
              <span className="block font-display text-4xl leading-none text-[#800020]">
                {entry.year}
              </span>
              <span className="mt-2 block text-[.58rem] font-semibold uppercase tracking-[.14em] text-stone-400">
                Archive
              </span>
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-start justify-between gap-3">
                <span className="block font-display text-2xl">
                  {entry.name}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-stone-400 transition group-hover:text-[#800020]"
                />
              </span>
              <span className="mt-0.5 block text-[.65rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                {entry.season}
              </span>
              <span className="mt-2 block text-sm leading-6 text-stone-600">
                {entry.description}
              </span>
              <span className="mt-3 block text-[.64rem] uppercase tracking-[.14em] text-stone-400">
                {entry.lookCount} looks
              </span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

/** 09 — Brand × designer collaborations. */
export function BrandCollaborationsSection({
  profile,
}: {
  profile: BrandProfile;
}) {
  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="brand-collaborations-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="brand-collaborations-heading"
          kicker="Made Together"
          title="Brand × Designer Collaborations"
          description={`Creative partnerships between ${profile.name} and designers on Adorzia, from limited capsules to ongoing design roles.`}
          action={
            <SectionLink href="/collaborations">
              Explore Collaborations
            </SectionLink>
          }
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {profile.collaborations.map((collaboration) => (
            <a
              key={collaboration.slug}
              href={`/collaborations/${collaboration.slug}`}
              className="collab-panel group block overflow-hidden rounded-[1.75rem] p-7 text-white"
            >
              <span aria-hidden="true" className="collab-orb collab-orb-one" />
              <span aria-hidden="true" className="collab-orb collab-orb-two" />
              <span className="relative z-10 flex h-full min-h-72 flex-col">
                <span className="flex items-center justify-between gap-3">
                  <span className="text-[.6rem] uppercase tracking-[.16em] text-[#e2c992]">
                    {collaboration.year} · Brand × Designer
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 text-white/60 transition group-hover:text-[#e2c992]"
                  />
                </span>
                <span className="mt-4 block font-display text-2xl leading-tight">
                  {collaboration.title}
                </span>
                <span className="mt-3 flex-1 text-sm leading-6 text-white/70">
                  {collaboration.description}
                </span>
                <span className="mt-5 block border-t border-white/15 pt-4 text-[.62rem] uppercase tracking-[.16em] text-white/45">
                  Designer
                  <span className="mt-1 block normal-case tracking-normal text-white">
                    {collaboration.designer}
                  </span>
                </span>
                <span className="mt-4 inline-flex items-center gap-1 text-[.64rem] font-semibold uppercase tracking-[.14em] text-[#e2c992]">
                  View collaboration
                  <ArrowRight
                    aria-hidden="true"
                    className="size-3.5 transition group-hover:translate-x-0.5"
                  />
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 10 — Creative contributors. */
export function CreativeContributorsSection({
  profile,
}: {
  profile: BrandProfile;
}) {
  return (
    <section
      className="section-space"
      aria-labelledby="brand-contributors-heading"
    >
      <SectionHeading
        headingId="brand-contributors-heading"
        kicker="The Wider Circle"
        title="Creative Contributors"
        description={`The stylists, photographers, artisans and makers who help bring ${profile.name} collections to life.`}
      />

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
            <h3 className="mt-4 font-display text-2xl">{contributor.name}</h3>
            <p className="mt-1 text-[.65rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
              {contributor.role}
            </p>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              {contributor.craft}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

/** 11 — Digital design passports. */
export function BrandPassportsSection({ profile }: { profile: BrandProfile }) {
  return (
    <section className="dark-feature" aria-labelledby="brand-passports-heading">
      <div className="mx-auto max-w-6xl py-16 sm:py-20">
        <SectionHeading
          tone="dark"
          headingId="brand-passports-heading"
          kicker="Creative Attribution"
          title="Digital Design Passports"
          description={`Every verified ${profile.name} piece carries a Digital Design Passport recording its origin, materials and creative contributors.`}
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
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
              <span className="passport-stamp" aria-hidden="true">
                ADZ
                <span>Verified</span>
              </span>
            </article>
          ))}
        </div>

        <div className="mt-8">
          <a href="/verify" className="cta-outline">
            Verify a Design
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
