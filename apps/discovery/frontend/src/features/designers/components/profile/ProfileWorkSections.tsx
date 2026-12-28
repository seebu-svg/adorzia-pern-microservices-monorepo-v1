import { ArrowRight, ArrowUpRight, BadgeCheck } from 'lucide-react';

import type { DesignerProfile } from '../../../../data/designerProfiles';
import {
  SectionHeading,
  SectionLink,
} from '../../../landing/components/SectionHeading';

/** 03 — Design specialisations and signature style. */
export function SignatureStyleSection({
  profile,
}: {
  profile: DesignerProfile;
}) {
  const style = profile.signatureStyle;
  const pillars = [
    { label: 'Signature silhouettes', value: style.silhouettes },
    { label: 'Materials & craft', value: style.materials },
    { label: 'Palette', value: style.palette },
    { label: 'Creative philosophy', value: style.philosophy },
  ];

  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="profile-specialisations-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="profile-specialisations-heading"
          kicker="How the Work Looks and Feels"
          title="Design Specialisations & Signature Style"
          description={`The disciplines, materials and palette that define ${profile.name}'s practice.`}
        />

        <div className="mt-6 flex flex-wrap gap-2">
          {profile.specialisations.map((item) => (
            <span
              key={item}
              className="rounded-full border border-stone-200 bg-white px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-600"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {pillars.map((pillar) => (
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
    </section>
  );
}

/** 04 — Public portfolio of design pieces. */
export function PublicPortfolioSection({
  profile,
}: {
  profile: DesignerProfile;
}) {
  return (
    <section
      className="section-space"
      aria-labelledby="profile-portfolio-heading"
    >
      <SectionHeading
        headingId="profile-portfolio-heading"
        kicker="Selected Work"
        title="Public Portfolio"
        description={`A selection of original pieces from ${profile.name}'s studio practice.`}
        action={<SectionLink href="/designs">Explore the Design Gallery</SectionLink>}
      />

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {profile.portfolio.map((piece, index) => (
          <a
            key={piece.slug}
            href={`/designs/${piece.slug}`}
            className="collection-card group"
          >
            <div
              className={`collection-art relative bg-gradient-to-br ${piece.tone}`}
            >
              <span className="collection-shape" />
              <span className="collection-number">0{index + 1}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="absolute right-5 top-5 z-[2] size-5 text-white/80"
              />
            </div>
            <div className="pt-4">
              <p className="font-display text-2xl">{piece.title}</p>
              <p className="mt-1 text-sm text-stone-500">
                {piece.category} · {piece.season}
              </p>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                {piece.description}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

/** 05 — Published collections. */
export function PublishedCollectionsSection({
  profile,
}: {
  profile: DesignerProfile;
}) {
  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="profile-collections-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="profile-collections-heading"
          kicker="Full Collections"
          title="Published Collections"
          description={`Complete collections published by ${profile.name}, each with its credits and lookbook.`}
          action={<SectionLink href="/collections">Explore Collections</SectionLink>}
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {profile.publishedCollections.map((collection, index) => (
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
                  {collection.lookCount} looks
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

/** 06 — Verified design credits. */
export function VerifiedCreditsSection({
  profile,
}: {
  profile: DesignerProfile;
}) {
  return (
    <section
      className="section-space"
      aria-labelledby="profile-credits-heading"
    >
      <SectionHeading
        headingId="profile-credits-heading"
        kicker="Attributed Work"
        title="Verified Design Credits"
        description="Design credits verified on Adorzia and linked to their Digital Design Passports."
        action={
          <SectionLink href="/design-passport">
            Explore Digital Design Passports
          </SectionLink>
        }
      />

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {profile.credits.map((credit) => (
          <article
            key={`${credit.passportId}-${credit.title}`}
            className="flex flex-col rounded-2xl border border-stone-200 bg-white p-6"
          >
            <p className="eyebrow">{credit.role}</p>
            <h3 className="mt-2 font-display text-2xl">{credit.title}</h3>
            <p className="mt-1 text-sm text-stone-500">
              {credit.brand} · {credit.year}
            </p>
            <a
              href={`/design-passport/${credit.passportId}`}
              className="mt-5 inline-flex items-center gap-1.5 self-start rounded-full bg-[#f7f4ef] px-3 py-1 font-mono text-[.66rem] uppercase tracking-[.08em] text-stone-600 transition hover:text-[#800020]"
            >
              {credit.passportId}
              <ArrowRight aria-hidden="true" className="size-3" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

/** 07 — Digital design passports. */
export function DigitalPassportsSection({
  profile,
}: {
  profile: DesignerProfile;
}) {
  return (
    <section
      className="dark-feature"
      aria-labelledby="profile-passports-heading"
    >
      <div className="mx-auto max-w-6xl py-16 sm:py-20">
        <SectionHeading
          tone="dark"
          headingId="profile-passports-heading"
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

/** 08 — Brands worked with. */
export function BrandsWorkedWithSection({
  profile,
}: {
  profile: DesignerProfile;
}) {
  return (
    <section className="section-space" aria-labelledby="profile-brands-heading">
      <SectionHeading
        headingId="profile-brands-heading"
        kicker="The Houses"
        title="Brands Worked With"
        description={`Fashion houses and labels ${profile.name} has worked with.`}
        action={<SectionLink href="/brands">Explore Brands</SectionLink>}
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {profile.brandsWorkedWith.map((brand, index) => (
          <a
            key={`${brand.slug}-${brand.role}-${index}`}
            href={`/brands/${brand.slug}`}
            className="group flex items-start gap-4 rounded-2xl border border-stone-200 bg-white p-5 transition duration-300 hover:-translate-y-0.5 hover:border-[#c6a76d] hover:shadow-md"
          >
            <span
              className={`grid size-14 flex-none place-items-center rounded-2xl bg-gradient-to-br font-display text-lg text-white ${brand.tone}`}
            >
              {brand.initials}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-display text-xl">{brand.name}</span>
              <span className="mt-0.5 block text-sm text-stone-500">
                {brand.role} · {brand.period}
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

/** 09 — Brand × designer collaborations. */
export function BrandCollaborationsSection({
  profile,
}: {
  profile: DesignerProfile;
}) {
  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="profile-collaborations-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="profile-collaborations-heading"
          kicker="Made Together"
          title="Brand × Designer Collaborations"
          description={`Creative partnerships between ${profile.name} and fashion brands on Adorzia.`}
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
              <span className="relative z-10 flex h-full min-h-64 flex-col">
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
                  Brand
                  <span className="mt-1 block normal-case tracking-normal text-white">
                    {collaboration.brand}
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
