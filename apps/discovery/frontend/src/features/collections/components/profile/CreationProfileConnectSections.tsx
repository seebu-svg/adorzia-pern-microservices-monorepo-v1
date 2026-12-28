import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  Copy,
  ExternalLink,
  Frame,
  Layers,
  Share2,
  ShoppingBag,
  Sparkles,
  Star,
} from 'lucide-react';

import type {
  CreationProfile,
  RelatedCreation,
} from '../../../../data/creationProfiles';
import {
  SectionHeading,
  SectionLink,
} from '../../../landing/components/SectionHeading';

function relatedHref(creation: RelatedCreation) {
  return `/collections/${creation.collectionSlug}/${creation.slug}`;
}

/** 11 — Related creations. */
export function RelatedCreationsSection({
  creations,
}: {
  creations: readonly RelatedCreation[];
}) {
  return (
    <section
      className="section-space"
      aria-labelledby="creation-related-heading"
    >
      <SectionHeading
        headingId="creation-related-heading"
        kicker="Continue Discovering"
        title="Related Creations"
        description="Other signature pieces from the same collection and from houses, categories and seasons close to it."
        action={
          <SectionLink href="/collections">Explore All Collections</SectionLink>
        }
      />

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {creations.map((creation) => (
          <a
            key={`${creation.collectionSlug}-${creation.slug}`}
            href={relatedHref(creation)}
            className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-lg"
          >
            <div
              className={`relative flex h-40 items-end overflow-hidden bg-gradient-to-br p-4 ${creation.tone}`}
            >
              <span
                aria-hidden="true"
                className="absolute right-4 top-0 font-display text-7xl leading-none text-white/20"
              >
                {creation.mark}
              </span>
              <span className="relative z-10 rounded-full bg-black/25 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] text-white backdrop-blur-sm">
                {creation.type}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-2xl leading-snug">
                  {creation.name}
                </h3>
                <ArrowUpRight
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-stone-400 transition group-hover:text-[#800020]"
                />
              </div>
              <p className="mt-2 text-[.64rem] font-semibold uppercase tracking-[.14em] text-stone-400">
                {creation.collectionName} · {creation.houseName}
              </p>
              <p className="mt-3 flex-1 text-xs uppercase tracking-[.14em] text-stone-500">
                {creation.edition} · {creation.season}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 border-t border-stone-100 pt-3 text-[.64rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                View creation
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

/** 12 — Explore the full collection. */
export function ExploreCollectionSection({
  profile,
}: {
  profile: CreationProfile;
}) {
  const collection = profile.collection;
  const stats = [
    { label: 'Looks', value: collection.lookCount },
    { label: 'Creations', value: collection.creations },
    { label: 'Season', value: collection.season },
  ];

  return (
    <section
      id="creation-collection"
      className="section-space scroll-mt-24 border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="creation-collection-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="creation-collection-heading"
          kicker="Where It Sits"
          title="Explore Full Collection"
          description={`${profile.name} is one piece of a wider line-up. Open ${collection.name} for the lookbook, story and every credited creation.`}
        />

        <article className="mt-8 overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white">
          <div className="grid lg:grid-cols-[.9fr_1.1fr]">
            <div
              className={`collection-art relative bg-gradient-to-br ${collection.tone}`}
            >
              <span className="collection-shape" />
              <span
                aria-hidden="true"
                className="absolute right-4 top-0 z-[1] font-logo text-8xl leading-none text-white/15"
              >
                {collection.mark}
              </span>
              <span className="absolute left-4 top-4 z-[2] rounded-full bg-black/25 px-3 py-1 text-[.6rem] uppercase tracking-[.16em] text-white backdrop-blur-sm">
                {collection.category}
              </span>
              <span className="collection-number">
                {collection.season.toUpperCase()}
              </span>
            </div>

            <div className="flex flex-col p-6 sm:p-8">
              <p className="eyebrow">{collection.houseName}</p>
              <h3 className="editorial-heading mt-2 flex items-center gap-2 text-4xl leading-tight">
                {collection.name}
                {collection.verified ? (
                  <BadgeCheck
                    aria-hidden="true"
                    className="size-5 shrink-0 fill-[#800020] text-white"
                  />
                ) : null}
              </h3>
              <p className="mt-4 text-base leading-7 text-stone-600">
                {collection.description}
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-stone-100 pt-5 sm:grid-cols-3">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="text-[.62rem] uppercase tracking-[.18em] text-stone-400">
                      {stat.label}
                    </dt>
                    <dd className="mt-1 font-display text-2xl text-stone-900">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 flex flex-wrap gap-2">
                {collection.featured ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef2ec] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#3b514c]">
                    <Star aria-hidden="true" className="size-3.5" />
                    Featured collection
                  </span>
                ) : null}
                {collection.trending ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-[#f7f4ef] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-600">
                    <Sparkles aria-hidden="true" className="size-3.5" />
                    Trending collection
                  </span>
                ) : null}
                {collection.independent ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-600">
                    <Frame aria-hidden="true" className="size-3.5" />
                    Independent designer collection
                  </span>
                ) : null}
                {collection.collaborative ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f4ece2] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                    <Sparkles aria-hidden="true" className="size-3.5" />
                    Brand × Designer collaboration
                  </span>
                ) : null}
                {collection.archive ? (
                  <span className="inline-flex items-center rounded-full border border-stone-200 px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-500">
                    Archive release
                  </span>
                ) : null}
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                <a href={collection.href} className="cta-primary">
                  Explore Full Collection
                  <ArrowRight aria-hidden="true" className="size-4" />
                </a>
                <a href={collection.categoryHref} className="section-link">
                  All {collection.category} collections
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              </div>
            </div>
          </div>
        </article>

        <p className="mt-6 flex flex-wrap items-center gap-2 text-xs text-stone-500">
          <Layers aria-hidden="true" className="size-4 text-[#800020]" />
          {collection.creations} signature creations are published from{' '}
          {collection.name}, each with its own design passport.
        </p>
      </div>
    </section>
  );
}

/** 13 — Share creation and visit the official brand product page. */
export function ShareCreationSection({
  profile,
}: {
  profile: CreationProfile;
}) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      void navigator.clipboard
        .writeText(profile.shareUrl)
        .catch(() => undefined);
    }
    setCopied(true);
  }

  return (
    <section
      id="share-creation"
      className="section-space scroll-mt-24"
      aria-labelledby="creation-share-heading"
    >
      <SectionHeading
        headingId="creation-share-heading"
        kicker="Pass It On"
        title="Share Creation & Visit Official Brand Product Page"
        description={`Send ${profile.name} to your circle, or continue to ${profile.houseIdentity.name} to see the piece on the official product page.`}
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <article className="flex flex-col rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-4">
            <span
              className={`grid size-14 flex-none place-items-center rounded-full bg-gradient-to-br font-display text-xl text-white ${profile.tone}`}
            >
              {profile.mark}
            </span>
            <div>
              <p className="flex items-center gap-1.5 font-display text-2xl">
                {profile.name}
                {profile.verified ? (
                  <BadgeCheck
                    aria-hidden="true"
                    className="size-4 fill-[#800020] text-white"
                  />
                ) : null}
              </p>
              <p className="text-sm text-stone-500">
                {profile.collection.name} · {profile.season}
              </p>
            </div>
          </div>

          <p className="mt-5 text-sm leading-7 text-stone-600">
            Share {profile.name} with your circle — a direct link to the
            creation, its gallery and its design passport on Adorzia.
          </p>

          <div className="mt-6 rounded-xl border border-stone-200 bg-[#faf8f4] p-4">
            <p className="text-[.6rem] font-semibold uppercase tracking-[.16em] text-stone-400">
              Creation link
            </p>
            <p className="mt-1 break-all font-mono text-sm text-stone-800">
              {profile.shareUrl}
            </p>
          </div>

          <div className="mt-4">
            <button
              type="button"
              onClick={handleCopy}
              className={`w-full sm:w-auto ${
                copied ? 'cta-secondary' : 'cta-primary'
              }`}
            >
              {copied ? 'Link Copied' : 'Copy Creation Link'}
              {copied ? (
                <Check aria-hidden="true" className="size-4" />
              ) : (
                <Copy aria-hidden="true" className="size-4" />
              )}
            </button>
          </div>
          <p
            role="status"
            aria-live="polite"
            className="mt-3 min-h-5 text-xs text-[#800020]"
          >
            {copied ? 'Creation link copied to your clipboard.' : ''}
          </p>

          <p className="mt-2 text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
            Share to
          </p>
          <ul className="mt-3 grid gap-3 sm:grid-cols-3">
            {profile.shareLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${link.label} (opens in a new tab)`}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[#c6a76d] hover:shadow-md"
                >
                  <span className="flex items-center gap-2 text-sm font-medium text-stone-800">
                    <Share2
                      aria-hidden="true"
                      className="size-4 text-[#800020]"
                    />
                    {link.label}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 shrink-0 text-stone-400 transition group-hover:text-[#800020]"
                  />
                </a>
              </li>
            ))}
          </ul>
        </article>

        <article className="flex flex-col rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-4">
            <span className="grid size-12 flex-none place-items-center rounded-full bg-[#f4ece2] text-[#800020]">
              <ShoppingBag aria-hidden="true" className="size-5" />
            </span>
            <div>
              <p className="eyebrow">Official Brand Product Page</p>
              <p className="mt-0.5 text-sm text-stone-500">
                {profile.verified
                  ? 'Verified official channel'
                  : 'House product listing'}
              </p>
            </div>
          </div>

          <p className="mt-6 break-words font-display text-3xl leading-tight text-stone-900">
            {profile.productHost}
          </p>
          <p className="mt-3 text-sm leading-7 text-stone-600">
            Availability, sizing and appointments for {profile.name} are handled
            by {profile.houseIdentity.name} on the official brand product page.
          </p>

          <div className="mt-auto flex flex-wrap gap-3 pt-6">
            <a
              href={profile.productUrl}
              target="_blank"
              rel="noreferrer"
              className="cta-primary"
            >
              Visit Official Brand Product Page
              <ExternalLink aria-hidden="true" className="size-4" />
            </a>
            <a href={profile.collection.href} className="cta-secondary">
              Explore Full Collection
            </a>
          </div>

          <div className="mt-6 flex flex-wrap gap-6 border-t border-stone-100 pt-5">
            <a href={profile.website} target="_blank" rel="noreferrer">
              <span className="section-link">
                {profile.houseIdentity.name} website
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </span>
            </a>
            <a href="/collections" className="section-link">
              Browse collections
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}

/** Fallback content for unknown /collections/:collectionSlug/:creationSlug routes. */
export function CreationNotFound({
  collectionSlug,
  creationSlug,
}: {
  collectionSlug: string;
  creationSlug: string;
}) {
  return (
    <section
      className="section-space"
      aria-labelledby="creation-not-found-heading"
    >
      <div className="mx-auto max-w-2xl rounded-[2rem] border border-stone-200 bg-white p-10 text-center sm:p-16">
        <p className="eyebrow">Creation Not Found</p>
        <h1
          id="creation-not-found-heading"
          className="editorial-heading mt-3 text-4xl leading-tight sm:text-5xl"
        >
          We couldn’t find “{creationSlug}”.
        </h1>
        <p className="mt-4 text-sm leading-7 text-stone-600">
          This creation may not be published in the {collectionSlug} collection,
          or its address has changed. Explore the collection detail and the
          directory to discover more individual fashion creations on Adorzia.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={`/collections/${collectionSlug}`} className="cta-primary">
            View the Collection
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
          <a href="/collections" className="cta-secondary">
            Explore All Collections
          </a>
        </div>
      </div>
    </section>
  );
}
