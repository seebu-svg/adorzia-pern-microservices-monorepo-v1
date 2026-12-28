import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  ExternalLink,
  Frame,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

import type { CreationProfile } from '../../../../data/creationProfiles';
import {
  SectionHeading,
  SectionLink,
} from '../../../landing/components/SectionHeading';

/** 09 — Digital design passport. */
export function CreationPassportSection({
  profile,
}: {
  profile: CreationProfile;
}) {
  const facts = [
    ['Passport', profile.passport.id],
    ['Piece', profile.passport.piece],
    ['Collection', profile.passport.collection],
    ['Issued', profile.verification.issued],
    ['Status', profile.verification.status],
    ['Holder', profile.verification.holder],
  ];

  return (
    <section
      id="creation-passport"
      className="dark-feature scroll-mt-24"
      aria-labelledby="creation-passport-heading"
    >
      <div className="mx-auto max-w-6xl py-16 sm:py-20">
        <SectionHeading
          tone="dark"
          headingId="creation-passport-heading"
          kicker="Creative Attribution"
          title="Digital Design Passport"
          description={`${profile.name} carries Digital Design Passport ${profile.passport.id} — the record of its origin, materials and credited contributors.`}
          action={
            <SectionLink tone="dark" href="/design-passport">
              Explore Digital Design Passports
            </SectionLink>
          }
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1fr]">
          <article className="passport-card relative rounded-2xl p-6 sm:p-8">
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
              {profile.name}
            </p>
            <p className="mt-1 text-sm text-stone-500">
              {profile.type} · {profile.edition}
            </p>

            <dl className="mt-6 grid gap-2 text-xs text-stone-500">
              {facts.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-3">
                  <dt className="uppercase tracking-[.14em]">{label}</dt>
                  <dd className="text-right text-stone-800">
                    {label === 'Passport' ? (
                      <a
                        href={`/design-passport/${profile.passport.id}`}
                        className="font-mono text-stone-800 underline-offset-4 transition hover:text-[#800020] hover:underline"
                      >
                        {value}
                      </a>
                    ) : label === 'Status' ? (
                      <span className="font-semibold text-[#800020]">
                        {value}
                      </span>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <span className="passport-stamp" aria-hidden="true">
              ADZ
              <span>{profile.passport.status}</span>
            </span>
          </article>

          <article className="rounded-2xl border border-white/15 bg-white/[.04] p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid size-11 flex-none place-items-center rounded-full bg-[#c6a76d]/15 text-[#e2c992]">
                <ShieldCheck aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h3 className="font-display text-2xl text-white">
                  Verification record
                </h3>
                <p className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-white/50">
                  {profile.verification.ledger}
                </p>
              </div>
            </div>

            <ul className="mt-6 grid gap-3">
              {profile.verification.checks.map((check) => (
                <li key={check} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-6 flex-none place-items-center rounded-full border border-[#c6a76d]/45 text-[#e2c992]">
                    <Check aria-hidden="true" className="size-3.5" />
                  </span>
                  <span className="text-sm leading-6 text-white/75">
                    {check}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mt-6 grid gap-3 border-t border-white/10 pt-6 text-sm">
              <div className="flex items-start justify-between gap-4">
                <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-white/45">
                  Holder
                </dt>
                <dd className="text-right font-medium text-white">
                  {profile.verification.holder}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-white/45">
                  Registered
                </dt>
                <dd className="text-right font-medium text-white">
                  {profile.verification.issued}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-white/45">
                  Attested by
                </dt>
                <dd className="text-right font-medium text-white">
                  {profile.houseIdentity.name}
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`/design-passport/${profile.passport.id}`}
                className="cta-light"
              >
                Open Design Passport
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
              <a href="/verify" className="cta-outline">
                Verify a Design
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </article>
        </div>

        <p className="mt-8 flex flex-wrap items-center gap-2 text-xs text-white/50">
          <Sparkles aria-hidden="true" className="size-4 text-[#e2c992]" />
          Passports are issued at production and matched against the published
          collection.
          <a
            href={profile.productUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[#e2c992] underline-offset-4 transition hover:underline"
          >
            Official product page
            <ExternalLink aria-hidden="true" className="size-3.5" />
          </a>
        </p>
      </div>
    </section>
  );
}

/** 10 — Behind the creation. */
export function CreationBehindSection({
  profile,
}: {
  profile: CreationProfile;
}) {
  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="creation-behind-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="creation-behind-heading"
          kicker="Inside the Studio"
          title="Behind the Creation"
          description={`Sketches, cloth tests and fittings — the documentary trail left while making ${profile.name}.`}
          action={
            <SectionLink href="/fashion-films">Watch Fashion Films</SectionLink>
          }
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {profile.moments.map((moment) => (
            <article
              key={moment.title}
              className="overflow-hidden rounded-2xl border border-stone-200 bg-white"
            >
              <div
                className={`relative flex h-44 items-end overflow-hidden bg-gradient-to-br p-4 ${moment.tone}`}
              >
                <span
                  aria-hidden="true"
                  className="absolute right-4 top-0 font-logo text-8xl leading-none text-white/15"
                >
                  {profile.mark}
                </span>
                <span className="relative z-10 rounded-full bg-black/25 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] text-white backdrop-blur-sm">
                  {moment.stage}
                </span>
              </div>
              <div className="p-6">
                <p className="eyebrow flex items-center gap-1.5">
                  <Frame
                    aria-hidden="true"
                    className="size-3.5 text-[#800020]"
                  />
                  {moment.medium}
                </p>
                <h3 className="mt-2 font-display text-2xl leading-snug">
                  {moment.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  {moment.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8">
          <a href={profile.collection.href} className="cta-secondary">
            See {profile.name} in the lookbook
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
