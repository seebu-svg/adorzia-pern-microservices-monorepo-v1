import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  ExternalLink,
  Frame,
  Layers,
  MapPin,
  Maximize2,
  Palette,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';

import type { CreationProfile } from '../../../../data/creationProfiles';
import {
  SectionHeading,
  SectionLink,
} from '../../../landing/components/SectionHeading';

/** 01 — Creation hero and image gallery. */
export function CreationHero({ profile }: { profile: CreationProfile }) {
  const stats = [
    { label: 'Gallery views', value: profile.gallery.length },
    { label: 'Materials', value: profile.materialList.length },
    { label: 'Techniques', value: profile.techniques.length },
    { label: 'Credits', value: profile.credits.length },
  ];

  return (
    <section className="pt-6 sm:pt-8" aria-labelledby="creation-hero-heading">
      <nav
        aria-label="Breadcrumb"
        className="mb-5 flex flex-wrap items-center gap-2 text-xs text-stone-500"
      >
        <a
          href="/collections"
          className="underline-offset-4 transition hover:text-[#800020] hover:underline"
        >
          Collections
        </a>
        <span aria-hidden="true">/</span>
        <a
          href={profile.collection.href}
          className="underline-offset-4 transition hover:text-[#800020] hover:underline"
        >
          {profile.collection.name}
        </a>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="text-stone-400">
          {profile.name}
        </span>
      </nav>

      <div className="overflow-hidden rounded-[2rem] border border-stone-200 bg-white shadow-sm">
        <div
          className={`relative h-60 bg-gradient-to-br sm:h-80 ${profile.tone}`}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1c1c1c]/75 via-[#1c1c1c]/25 to-transparent"
          />
          <span
            aria-hidden="true"
            className="absolute right-4 top-0 font-logo text-[9rem] leading-none text-white/10 sm:text-[14rem]"
          >
            {profile.mark}
          </span>

          <a
            href="/collections"
            className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition hover:bg-black/50"
          >
            <ArrowLeft aria-hidden="true" className="size-3.5" />
            All Collections
          </a>

          <span className="absolute bottom-5 right-5 hidden rounded-full bg-black/30 px-3 py-1 text-[.62rem] uppercase tracking-[.16em] text-white backdrop-blur-sm sm:inline-flex">
            {profile.type} · {profile.season}
          </span>
        </div>

        <div className="px-6 pb-8 sm:px-10">
          <div className="flex flex-col gap-6 pt-7 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end">
              <div
                className={`grid size-24 flex-none place-items-center rounded-3xl border-4 border-white bg-gradient-to-br font-display text-4xl text-white shadow-lg sm:size-32 sm:text-5xl ${profile.tone}`}
              >
                {profile.mark}
              </div>
              <div className="pb-1">
                <p className="eyebrow">Individual Fashion Creation</p>
                <h1
                  id="creation-hero-heading"
                  className="editorial-heading mt-2 text-4xl leading-tight sm:text-5xl"
                >
                  {profile.name}
                  {profile.verified ? (
                    <BadgeCheck
                      aria-hidden="true"
                      className="ml-2 inline size-6 fill-[#800020] text-white"
                    />
                  ) : null}
                </h1>
                <p className="mt-2 text-sm text-stone-500">
                  {profile.houseIdentity.name} · {profile.collection.name} ·{' '}
                  {profile.season}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pb-1">
              <a href="#creation-gallery" className="cta-primary">
                View Image Gallery
                <Maximize2 aria-hidden="true" className="size-4" />
              </a>
              <a
                href={`/design-passport/${profile.passport.id}`}
                className="cta-secondary"
              >
                Digital Design Passport
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
              <a
                href={profile.productUrl}
                target="_blank"
                rel="noreferrer"
                className="cta-secondary"
              >
                Brand Product Page
                <ExternalLink aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>

          <p className="mt-6 max-w-2xl text-base leading-7 text-stone-600">
            {profile.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {profile.verified ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f4ece2] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                <BadgeCheck aria-hidden="true" className="size-3.5" />
                Verified design
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f7f4ef] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-500">
                <ShieldCheck aria-hidden="true" className="size-3.5" />
                Attribution in review
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-600">
              <Frame aria-hidden="true" className="size-3.5" />
              {profile.type}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-600">
              <Layers aria-hidden="true" className="size-3.5" />
              {profile.edition}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-600">
              <MapPin aria-hidden="true" className="size-3.5" />
              Made in {profile.houseIdentity.city}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-1 font-mono text-[.62rem] uppercase tracking-[.14em] text-stone-600">
              <Palette aria-hidden="true" className="size-3.5 text-[#800020]" />
              {profile.passport.id}
            </span>
            {profile.collection.featured ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef2ec] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#3b514c]">
                <Star aria-hidden="true" className="size-3.5" />
                Featured collection
              </span>
            ) : null}
            {profile.collection.collaborative ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f4ece2] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                <Sparkles aria-hidden="true" className="size-3.5" />
                Brand × Designer collaboration
              </span>
            ) : null}
            {profile.collection.archive ? (
              <span className="inline-flex items-center rounded-full border border-stone-200 px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-500">
                Archive release
              </span>
            ) : null}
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

          <div id="creation-gallery" className="mt-12 scroll-mt-24">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Image Gallery</p>
                <h3
                  id="creation-gallery-heading"
                  className="editorial-heading mt-2 text-3xl leading-tight"
                >
                  {profile.name}, photographed six ways
                </h3>
              </div>
              <a href="#creation-specs" className="section-link">
                Design details
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
                    <h4 className="font-display text-xl">{view.view}</h4>
                    <p className="mt-2 text-sm leading-6 text-stone-600">
                      {view.caption}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** 02 — Creation identity: design name and collection. */
export function CreationIdentitySection({
  profile,
}: {
  profile: CreationProfile;
}) {
  return (
    <section
      id="creation-identity"
      className="section-space scroll-mt-24"
      aria-labelledby="creation-identity-heading"
    >
      <div className="grid gap-10 lg:grid-cols-[1.25fr_.75fr]">
        <div>
          <p className="eyebrow">At a Glance</p>
          <h2
            id="creation-identity-heading"
            className="editorial-heading mt-2 text-4xl leading-[1.05] sm:text-5xl"
          >
            Creation Identity — Design Name & Collection
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-stone-600">
            The formal record for {profile.name} — its design name, creation
            type and the collection and house it was released under.
          </p>

          <dl className="mt-8 grid gap-4 border-t border-stone-100 pt-6 sm:grid-cols-2">
            {profile.identity.map((fact) => (
              <div key={fact.label}>
                <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                  {fact.label}
                </dt>
                <dd className="mt-1 font-medium text-stone-800">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap gap-6">
            <a href={profile.collection.href} className="section-link">
              View {profile.collection.name}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
            <a href={profile.houseIdentity.href} className="section-link">
              View {profile.houseIdentity.name}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>

        <aside className="h-fit rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
          <p className="eyebrow">Attribution Record</p>
          <p className="mt-2 font-display text-3xl leading-snug">
            {profile.passport.id}
          </p>
          <p className="mt-1 text-sm text-stone-500">
            {profile.verification.status} · issued {profile.verification.issued}
          </p>

          <dl className="mt-6 grid gap-3 text-sm">
            <div className="flex items-start justify-between gap-3 border-b border-stone-100 pb-3">
              <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                Collection
              </dt>
              <dd className="text-right font-medium text-stone-800">
                <a
                  href={profile.collection.href}
                  className="underline-offset-4 transition hover:text-[#800020] hover:underline"
                >
                  {profile.collection.name}
                </a>
              </dd>
            </div>
            <div className="flex items-start justify-between gap-3 border-b border-stone-100 pb-3">
              <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                Season
              </dt>
              <dd className="text-right font-medium text-stone-800">
                {profile.season}
              </dd>
            </div>
            <div className="flex items-start justify-between gap-3">
              <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                Designer
              </dt>
              <dd className="text-right font-medium text-stone-800">
                {profile.designer.name}
              </dd>
            </div>
          </dl>

          <a
            href={`/design-passport/${profile.passport.id}`}
            className="cta-secondary mt-6 w-full sm:w-auto"
          >
            Open Design Passport
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </aside>
      </div>
    </section>
  );
}

/** 03 — Brand identity. */
export function CreationBrandSection({
  profile,
}: {
  profile: CreationProfile;
}) {
  const house = profile.houseIdentity;
  const facts = [
    ['House type', house.label],
    ['Category', house.kind],
    ['Based in', `${house.city}, ${house.country}`],
    ['Verification', house.verified ? 'Verified house' : 'Review in progress'],
    ['On Adorzia since', house.since],
    ['Released under', profile.collection.name],
  ];

  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="creation-brand-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="creation-brand-heading"
          kicker="The House Behind It"
          title="Brand Identity"
          description={`${house.name} designed, produced and released ${profile.name}. This is the identity the piece carries.`}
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
                <p className="mt-2 text-[.65rem] uppercase tracking-[.14em] text-white/80">
                  {house.city}, {house.country}
                </p>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <p className="text-sm leading-7 text-stone-600">
                {house.tagline}
              </p>
              {house.collaborationNote ? (
                <p className="mt-4 self-start rounded-full bg-[#f4ece2] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                  {house.collaborationNote}
                </p>
              ) : null}
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={house.href} className="cta-primary">
                  View house profile
                  <ArrowRight aria-hidden="true" className="size-4" />
                </a>
                <a
                  href={profile.website}
                  target="_blank"
                  rel="noreferrer"
                  className="cta-secondary"
                >
                  Official Website
                  <ExternalLink aria-hidden="true" className="size-4" />
                </a>
              </div>
            </div>
          </article>

          <article className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
            <p className="eyebrow">Identity Details</p>
            <h3 className="editorial-heading mt-2 text-3xl leading-tight">
              The label on the piece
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
            <a
              href={profile.collection.categoryHref}
              className="section-link mt-6"
            >
              All {profile.collection.category} collections
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}

/** 04 — Designed by: lead designer profile. */
export function CreationDesignerSection({
  profile,
}: {
  profile: CreationProfile;
}) {
  const designer = profile.designer;
  const facts = [
    ['Role', designer.role],
    ['Specialisation', designer.specialisation],
    ['Based in', `${designer.city}, ${designer.country}`],
    ['Verification', designer.verified ? 'Verified designer' : 'In review'],
  ];

  return (
    <section
      className="section-space"
      aria-labelledby="creation-designer-heading"
    >
      <SectionHeading
        headingId="creation-designer-heading"
        kicker="Designed By"
        title="Designed By — Lead Designer Profile"
        description={`${profile.name} was led by ${designer.name} at ${profile.houseIdentity.name}, with the studio team credited below.`}
        action={<SectionLink href="/designers">Explore Designers</SectionLink>}
      />

      <article className="mt-8 overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white">
        <div className="grid lg:grid-cols-[.85fr_1.15fr]">
          <div
            className={`relative flex min-h-64 flex-col justify-between overflow-hidden bg-gradient-to-br p-6 text-white sm:p-8 ${designer.tone}`}
          >
            <span
              aria-hidden="true"
              className="absolute -right-8 -top-10 font-logo text-[12rem] leading-none text-white/15"
            >
              {designer.mark}
            </span>
            <span className="relative z-10 self-start rounded-full bg-black/25 px-3 py-1 text-[.6rem] uppercase tracking-[.16em] text-white backdrop-blur-sm">
              {designer.role}
            </span>
            <div className="relative z-10 flex items-end gap-4">
              <span className="grid size-20 flex-none place-items-center rounded-2xl border border-white/40 bg-white/15 font-display text-3xl backdrop-blur-sm">
                {designer.mark}
              </span>
              <div>
                <h3 className="editorial-heading flex items-center gap-2 text-3xl leading-tight">
                  {designer.name}
                  {designer.verified ? (
                    <BadgeCheck
                      aria-hidden="true"
                      className="size-5 shrink-0 fill-[#800020] text-white"
                    />
                  ) : null}
                </h3>
                <p className="mt-1 text-[.65rem] uppercase tracking-[.14em] text-white/80">
                  {designer.specialisation}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col p-6 sm:p-8">
            <p className="text-base leading-8 text-stone-600">{designer.bio}</p>

            <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                    {label}
                  </dt>
                  <dd className="mt-1 font-medium text-stone-800">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6">
              <p className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                Design signatures in this piece
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {profile.inspiration.keywords.slice(0, 4).map((keyword) => (
                  <li
                    key={keyword}
                    className="rounded-full border border-stone-200 bg-white px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-600"
                  >
                    {keyword}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-auto flex flex-wrap gap-3 pt-6">
              <a href={designer.href} className="cta-primary">
                View designer profile
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
              <a href="#creation-credits" className="cta-secondary">
                See full credits
              </a>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
