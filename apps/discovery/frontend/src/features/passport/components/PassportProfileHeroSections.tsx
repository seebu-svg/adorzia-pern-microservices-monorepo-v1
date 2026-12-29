import {
  BadgeCheck,
  Check,
  Flag,
  Frame,
  Layers,
  MapPin,
  Maximize2,
  Palette,
  ShieldCheck,
} from 'lucide-react';

import { ProfileBanner } from '../../../components/profile/ProfileBanner';
import type {
  PassportProfile,
  PassportSource,
} from '../../../data/passportProfiles';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';

export const PASSPORT_SOURCE_LABELS: Record<PassportSource, string> = {
  collection: 'Collection creation record',
  designer: 'Designer credit record',
  brand: 'House passport record',
};

/** Page hero for /design-passport/:id. */
export function PassportHero({ profile }: { profile: PassportProfile }) {
  const creditCount =
    1 + profile.coDesigners.length + 3 + profile.contributors.length;
  const stats = [
    { label: 'Gallery views', value: profile.gallery.length },
    { label: 'Materials', value: profile.materials.length },
    { label: 'Techniques', value: profile.techniques.length },
    { label: 'Credited people', value: creditCount },
  ];

  return (
    <section className="pt-6 sm:pt-8" aria-labelledby="passport-hero-heading">
      <nav
        aria-label="Breadcrumb"
        className="mb-5 flex flex-wrap items-center gap-2 text-xs text-stone-500"
      >
        <a
          href="/design-passport"
          className="underline-offset-4 transition hover:text-[#800020] hover:underline"
        >
          Digital Design Passports
        </a>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="font-mono text-stone-400">
          {profile.id}
        </span>
      </nav>

      <ProfileBanner
        tone={profile.tone}
        marks={[
          {
            character: profile.mark,
            className: 'right-4 top-0 text-[9rem] sm:text-[14rem]',
          },
        ]}
        backHref="/design-passport"
        backLabel="All Passports"
        meta={
          profile.source === 'collection'
            ? 'Creation passport'
            : profile.source === 'designer'
              ? 'Designer passport'
              : 'House passport'
        }
        identity={
          <>
            <div
              className={`grid size-24 flex-none place-items-center rounded-3xl border-4 border-white bg-gradient-to-br font-display text-4xl text-white shadow-lg sm:size-32 sm:text-5xl ${profile.tone}`}
            >
              {profile.mark}
            </div>
            <div className="pb-1">
              <p className="eyebrow">Digital Design Passport</p>
              <h1
                id="passport-hero-heading"
                className="editorial-heading mt-2 text-4xl leading-tight sm:text-5xl"
              >
                {profile.piece}
                {profile.verified ? (
                  <BadgeCheck
                    aria-hidden="true"
                    className="ml-2 inline size-6 fill-[#800020] text-white"
                  />
                ) : null}
              </h1>
              <p className="mt-2 text-sm text-stone-500">
                {profile.house.name} · {profile.collection.name} ·{' '}
                {profile.collection.season} {profile.collection.year}
              </p>
            </div>
          </>
        }
        actions={
          <>
            <a href="#passport-gallery" className="cta-primary">
              View Creation Gallery
              <Maximize2 aria-hidden="true" className="size-4" />
            </a>
            <a href={profile.verifyHref} className="cta-secondary">
              Verify Passport
              <ShieldCheck aria-hidden="true" className="size-4" />
            </a>
            {profile.creationHref ? (
              <a href={profile.creationHref} className="cta-secondary">
                View Creation
              </a>
            ) : null}
            {profile.productUrl ? (
              <a
                href={profile.productUrl}
                target="_blank"
                rel="noreferrer"
                className="cta-secondary"
              >
                Product Page
              </a>
            ) : null}
          </>
        }
      >
        <p className="mt-6 max-w-2xl text-base leading-7 text-stone-600">
          {profile.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {profile.verified ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f4ece2] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
              <BadgeCheck aria-hidden="true" className="size-3.5" />
              {profile.status}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f7f4ef] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-500">
              <ShieldCheck aria-hidden="true" className="size-3.5" />
              {profile.status}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-600">
            <Frame aria-hidden="true" className="size-3.5" />
            {profile.pieceType}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-600">
            <Layers aria-hidden="true" className="size-3.5" />
            {profile.edition}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-600">
            <MapPin aria-hidden="true" className="size-3.5" />
            Made in {profile.origin.city}, {profile.origin.country}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-1 font-mono text-[.62rem] uppercase tracking-[.14em] text-stone-600">
            <Palette aria-hidden="true" className="size-3.5 text-[#800020]" />
            {profile.id}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-600">
            {PASSPORT_SOURCE_LABELS[profile.source]}
          </span>
        </div>

        <dl className="mt-8 grid grid-cols-2 gap-5 border-t border-stone-100 pt-6 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="text-[.62rem] uppercase tracking-[.18em] text-stone-400">
                {stat.label}
              </dt>
              <dd className="mt-1 font-display text-3xl text-stone-900">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </ProfileBanner>
    </section>
  );
}

/** 01: Unique design ID. */
export function PassportIdentitySection({
  profile,
}: {
  profile: PassportProfile;
}) {
  const facts: [string, string][] = [
    ['Design', profile.piece],
    ['Passport ID', profile.id],
    ['Type', profile.pieceType],
    ['Edition', profile.edition],
    ['Collection', profile.collection.name],
    ['House', profile.house.name],
    ['Published', profile.issued],
    ['Status', profile.status],
  ];
  const record: [string, string][] = [
    ['Identifier', profile.id],
    ['Format', 'ADZ-YYYY-NNNN'],
    ['Registry source', PASSPORT_SOURCE_LABELS[profile.source]],
    ['Verification link', profile.verifyHref],
    ['Public passport URL', profile.shareUrl],
  ];

  return (
    <section
      id="passport-identity"
      className="section-space scroll-mt-24 border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="passport-identity-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="passport-identity-heading"
          kicker="The Record"
          title="Unique Design ID"
          description={`Every published piece carries one identifier, ${profile.id}, that ties the design, its house and its contributors to a single public record.`}
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
          <article className="passport-card rounded-2xl p-6 pb-28 sm:p-8 sm:pb-28">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-logo text-xl tracking-[.18em] text-stone-900">
                  ADORZIA
                </p>
                <p className="mt-1 text-[.6rem] uppercase tracking-[.18em] text-stone-500">
                  Digital Design Passport
                </p>
              </div>
              {profile.verified ? (
                <BadgeCheck
                  aria-hidden="true"
                  className="size-5 fill-[#800020] text-white"
                />
              ) : (
                <ShieldCheck
                  aria-hidden="true"
                  className="size-5 text-[#800020]"
                />
              )}
            </div>

            <p className="mt-8 font-display text-3xl leading-tight text-stone-900">
              {profile.piece}
            </p>
            <p className="mt-1 font-mono text-sm text-[#800020]">
              {profile.id}
            </p>

            <dl className="mt-6 grid gap-2 text-xs text-stone-500">
              {facts.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-3">
                  <dt className="uppercase tracking-[.14em]">{label}</dt>
                  <dd className="text-right text-stone-800">
                    {label === 'Status' ? (
                      <span className="font-semibold text-[#800020]">
                        {value}
                      </span>
                    ) : label === 'Passport ID' ? (
                      <span className="font-mono text-stone-800">{value}</span>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <span className="passport-stamp" aria-hidden="true">
              ADZ
              <span>{profile.status}</span>
            </span>
          </article>

          <article className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
            <p className="eyebrow">Identifier Record</p>
            <h3 className="editorial-heading mt-2 text-3xl leading-tight">
              How to read this design ID
            </h3>
            <p className="mt-3 text-sm leading-7 text-stone-600">
              The identifier is issued once at publication and stays attached to{' '}
              {profile.piece} across every card, label and verification lookup.
              Quote it in full when contacting the attribution team.
            </p>

            <dl className="mt-6 grid gap-3 text-sm">
              {record.map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-start justify-between gap-4 border-b border-stone-100 pb-3 last:border-b-0 last:pb-0"
                >
                  <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                    {label}
                  </dt>
                  <dd className="max-w-[62%] break-all text-right font-medium text-stone-800">
                    {label === 'Verification link' ? (
                      <a
                        href={value}
                        className="font-mono text-xs text-[#800020] underline-offset-4 transition hover:underline"
                      >
                        {value}
                      </a>
                    ) : label === 'Identifier' ||
                      label === 'Format' ||
                      label === 'Public passport URL' ? (
                      <span className="font-mono text-xs">{value}</span>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a href={profile.verifyHref} className="cta-primary">
                Open Verification Record
              </a>
              <a href="#passport-share" className="section-link">
                Share this passport
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/** 02: Verification status. */
export function PassportVerificationSection({
  profile,
}: {
  profile: PassportProfile;
}) {
  return (
    <section
      id="passport-verification"
      className="dark-feature scroll-mt-24"
      aria-labelledby="passport-verification-heading"
    >
      <div className="mx-auto max-w-6xl py-16 sm:py-20">
        <SectionHeading
          tone="dark"
          headingId="passport-verification-heading"
          kicker="Trust & Authenticity"
          title="Verification Status"
          description={`${profile.piece} is recorded as ${profile.status.toLowerCase()} on the ${profile.verification.ledger}, with the attribution checks below completed before publication.`}
          action={
            <SectionLink tone="dark" href="/verify">
              Verify a Design
            </SectionLink>
          }
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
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
                  Passport
                </dt>
                <dd className="text-right font-mono text-white">
                  {profile.id}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-white/45">
                  Published
                </dt>
                <dd className="text-right font-medium text-white">
                  {profile.issued}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-white/45">
                  Attested by
                </dt>
                <dd className="text-right font-medium text-white">
                  {profile.house.name}
                </dd>
              </div>
            </dl>
          </article>

          <article className="flex flex-col rounded-2xl border border-white/15 bg-white/[.04] p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid size-11 flex-none place-items-center rounded-full bg-[#c6a76d]/15 text-[#e2c992]">
                {profile.verified ? (
                  <BadgeCheck aria-hidden="true" className="size-5" />
                ) : (
                  <Flag aria-hidden="true" className="size-5" />
                )}
              </span>
              <div>
                <h3 className="font-display text-2xl text-white">
                  Status summary
                </h3>
                <p className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-white/50">
                  Issued for {profile.piece}
                </p>
              </div>
            </div>

            <p className="mt-6 font-display text-4xl leading-tight text-[#e2c992]">
              {profile.status}
            </p>
            <p className="mt-3 text-sm leading-7 text-white/70">
              {profile.verified
                ? 'Every attribution check on this passport has been confirmed by the publishing house and matched against the Adorzia record.'
                : 'This passport is still in review. Attribution checks are being completed before the record is marked verified.'}
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
              <div>
                <dt className="text-[.62rem] uppercase tracking-[.16em] text-white/45">
                  Checks passed
                </dt>
                <dd className="mt-1 font-display text-3xl text-white">
                  {profile.verification.checks.length}
                </dd>
              </div>
              <div>
                <dt className="text-[.62rem] uppercase tracking-[.16em] text-white/45">
                  Published
                </dt>
                <dd className="mt-1 font-display text-2xl text-white">
                  {profile.issued}
                </dd>
              </div>
            </dl>

            <div className="mt-auto flex flex-wrap gap-3 pt-8">
              <a href={profile.verifyHref} className="cta-light">
                Verify this passport
                <ShieldCheck aria-hidden="true" className="size-4" />
              </a>
              <a href={profile.reportHref} className="cta-outline">
                Report an issue
                <Flag aria-hidden="true" className="size-4" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/** 03: Fashion creation gallery. */
export function PassportGallerySection({
  profile,
}: {
  profile: PassportProfile;
}) {
  return (
    <section
      id="passport-gallery"
      className="section-space scroll-mt-24"
      aria-labelledby="passport-gallery-heading"
    >
      <SectionHeading
        headingId="passport-gallery-heading"
        kicker="The Piece in View"
        title="Fashion Creation Gallery"
        description={`${profile.piece} recorded six ways: silhouette, cloth, construction and styling held alongside the passport for ${profile.collection.name}.`}
        action={
          <SectionLink href="#passport-materials">
            Materials &amp; Techniques
          </SectionLink>
        }
      />

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {profile.gallery.map((view) => (
          <figure
            key={view.number}
            className="overflow-hidden rounded-2xl border border-stone-200 bg-white"
          >
            <div
              className={`relative grid h-44 place-items-center overflow-hidden bg-gradient-to-br ${view.tone}`}
            >
              <span className="collection-shape" />
              <span
                aria-hidden="true"
                className="absolute right-3 top-0 font-logo text-6xl leading-none text-white/20"
              >
                {profile.mark}
              </span>
              <span className="absolute left-3 top-3 z-[2] rounded-full bg-black/25 px-2.5 py-1 text-[.55rem] uppercase tracking-[.16em] text-white backdrop-blur-sm">
                View {view.number}
              </span>
              <span className="collection-number">
                {view.view.toUpperCase()}
              </span>
            </div>
            <figcaption className="p-5">
              <h3 className="font-display text-xl">{view.view}</h3>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                {view.caption}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
