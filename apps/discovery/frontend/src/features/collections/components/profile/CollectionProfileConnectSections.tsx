import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  Copy,
  ExternalLink,
  Globe,
  Share2,
} from 'lucide-react';

import type { CollectionProfile } from '../../../../data/collectionProfiles';
import type { DirectoryCollection } from '../../../../data/collections';
import {
  SectionHeading,
  SectionLink,
} from '../../../landing/components/SectionHeading';
import { CollectionCard } from '../CollectionShowcases';

/** 14 — Related collections. */
export function RelatedCollectionsSection({
  collections,
}: {
  collections: readonly DirectoryCollection[];
}) {
  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="collection-related-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="collection-related-heading"
          kicker="Continue Discovering"
          title="Related Collections"
          description="Collections with a shared discipline, house or season — chosen to keep the discovery going."
          action={
            <SectionLink href="/collections">
              Explore All Collections
            </SectionLink>
          }
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((collection, index) => (
            <CollectionCard
              key={collection.slug}
              collection={collection}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/** 15 — Share collection and visit official brand website. */
export function ShareCollectionSection({
  profile,
}: {
  profile: CollectionProfile;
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
      id="share-collection"
      className="section-space"
      aria-labelledby="collection-share-heading"
    >
      <SectionHeading
        headingId="collection-share-heading"
        kicker="Pass It On"
        title="Share Collection & Visit Official Brand Website"
        description={`Share ${profile.name} with your circle or head to the official website for the full house experience.`}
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
                {profile.season} · {profile.year}
              </p>
            </div>
          </div>

          <p className="mt-5 text-sm leading-7 text-stone-600">
            Share {profile.name} with your circle — a direct link to the
            collection page, its lookbook and every credited contributor.
          </p>

          <div className="mt-6 rounded-xl border border-stone-200 bg-[#faf8f4] p-4">
            <p className="text-[.6rem] font-semibold uppercase tracking-[.16em] text-stone-400">
              Collection link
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
              {copied ? 'Link Copied' : 'Copy Collection Link'}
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
            {copied ? 'Collection link copied to your clipboard.' : ''}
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
              <Globe aria-hidden="true" className="size-5" />
            </span>
            <div>
              <p className="eyebrow">Official Website</p>
              <p className="mt-0.5 text-sm text-stone-500">
                {profile.verified
                  ? 'Verified official channel'
                  : 'Official house website'}
              </p>
            </div>
          </div>

          <p className="mt-6 break-words font-display text-3xl leading-tight text-stone-900">
            {profile.website.replace(/^https?:\/\//, '')}
          </p>
          <p className="mt-3 text-sm leading-7 text-stone-600">
            Explore the full {profile.houseIdentity.name} world — lookbooks,
            appointments and the house journal — on the official website.
          </p>

          <div className="mt-auto flex flex-wrap gap-3 pt-6">
            <a
              href={profile.website}
              target="_blank"
              rel="noreferrer"
              className="cta-primary"
            >
              Visit Official Website
              <ExternalLink aria-hidden="true" className="size-4" />
            </a>
            <a href="/collections" className="cta-secondary">
              Explore Collections
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}

/** Fallback content for unknown /collections/:slug routes. */
export function CollectionNotFound({ slug }: { slug: string }) {
  return (
    <section
      className="section-space"
      aria-labelledby="collection-not-found-heading"
    >
      <div className="mx-auto max-w-2xl rounded-[2rem] border border-stone-200 bg-white p-10 text-center sm:p-16">
        <p className="eyebrow">Collection Not Found</p>
        <h1
          id="collection-not-found-heading"
          className="editorial-heading mt-3 text-4xl leading-tight sm:text-5xl"
        >
          We couldn’t find “{slug}”.
        </h1>
        <p className="mt-4 text-sm leading-7 text-stone-600">
          The collection you’re looking for may have moved, changed its address
          or not been published yet. Explore the directory to discover other
          collections from fashion houses and independent designers on Adorzia.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="/collections" className="cta-primary">
            Explore All Collections
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
          <a href="/" className="cta-secondary">
            Back to Home
          </a>
        </div>
      </div>
    </section>
  );
}
