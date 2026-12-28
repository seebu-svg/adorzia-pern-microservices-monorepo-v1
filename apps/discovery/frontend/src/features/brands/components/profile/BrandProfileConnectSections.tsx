import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Clock,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
  Play,
  Share2,
} from 'lucide-react';

import type { BrandProfile } from '../../../../data/brandProfiles';
import type { DirectoryBrand } from '../../../../data/brands';
import {
  SectionHeading,
  SectionLink,
} from '../../../landing/components/SectionHeading';

/** 12 — Open collaboration opportunities. */
export function OpenOpportunitiesSection({
  profile,
}: {
  profile: BrandProfile;
}) {
  return (
    <section
      className="section-space"
      aria-labelledby="brand-opportunities-heading"
    >
      <SectionHeading
        headingId="brand-opportunities-heading"
        kicker="Work With the House"
        title="Open Collaboration Opportunities"
        description={`Paid projects, commissions and residencies currently open at ${profile.name} for designers on Adorzia.`}
        action={
          <SectionLink href="/opportunities">Explore Opportunities</SectionLink>
        }
      />

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {profile.opportunities.map((opportunity) => (
          <a
            key={opportunity.slug}
            href={`/opportunities/${opportunity.slug}`}
            className="group flex flex-col rounded-2xl border border-stone-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-lg"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="rounded-full bg-[#f4ece2] px-3 py-1 text-[.6rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                {opportunity.type}
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 shrink-0 text-stone-400 transition group-hover:text-[#800020]"
              />
            </div>
            <h3 className="mt-4 font-display text-2xl leading-snug">
              {opportunity.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              {opportunity.description}
            </p>
            <p className="mt-4 rounded-xl bg-[#faf8f4] p-3 text-xs leading-6 text-stone-600">
              <span className="block text-[.6rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                The brief
              </span>
              {opportunity.brief}
            </p>
            <dl className="mt-4 grid gap-1.5 border-t border-stone-100 pt-4 text-xs text-stone-500">
              <div className="flex items-center gap-2">
                <MapPin
                  aria-hidden="true"
                  className="size-3.5 text-stone-400"
                />
                <dt className="sr-only">Location</dt>
                <dd>{opportunity.location}</dd>
              </div>
              <div className="flex items-center gap-2">
                <Clock aria-hidden="true" className="size-3.5 text-stone-400" />
                <dt className="sr-only">Commitment</dt>
                <dd>{opportunity.commitment}</dd>
              </div>
            </dl>
            <span className="mt-5 inline-flex items-center gap-1 text-[.64rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
              View opportunity
              <ArrowRight
                aria-hidden="true"
                className="size-3.5 transition group-hover:translate-x-0.5"
              />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

/** 13 — Editorial features and interviews. */
export function EditorialFeaturesSection({
  profile,
}: {
  profile: BrandProfile;
}) {
  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="brand-editorial-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="brand-editorial-heading"
          kicker="In Print & Online"
          title="Editorial Features & Interviews"
          description={`Stories, interviews and studio visits covering ${profile.name} and the people behind the house.`}
          action={
            <SectionLink href="/editorial">Explore Editorial</SectionLink>
          }
        />

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {profile.editorial.map((entry) => (
            <a
              key={entry.slug}
              href={`/editorial/${entry.slug}`}
              className="group flex flex-col rounded-2xl border border-stone-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-lg"
            >
              <span className="flex items-center justify-between gap-3 text-[.6rem] font-semibold uppercase tracking-[.14em] text-stone-400">
                <span className="rounded-full bg-[#f4ece2] px-3 py-1 text-[#800020]">
                  {entry.type}
                </span>
                {entry.date}
              </span>
              <h3 className="mt-4 font-display text-2xl leading-snug">
                {entry.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-stone-600">
                {entry.description}
              </p>
              <span className="mt-5 inline-flex items-center gap-1 text-[.64rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                Read feature
                <ArrowRight
                  aria-hidden="true"
                  className="size-3.5 transition group-hover:translate-x-0.5"
                />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 14 — Fashion films and behind the scenes. */
export function BrandFilmsSection({ profile }: { profile: BrandProfile }) {
  return (
    <section className="section-space" aria-labelledby="brand-films-heading">
      <SectionHeading
        headingId="brand-films-heading"
        kicker="On Screen"
        title="Fashion Films & Behind the Scenes"
        description={`Campaign films and studio diaries from ${profile.name}, capturing the collections in motion.`}
        action={
          <SectionLink href="/fashion-films">Explore Fashion Films</SectionLink>
        }
      />

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        {profile.films.map((film, index) => (
          <article
            key={film.title}
            className="overflow-hidden rounded-2xl border border-stone-200 bg-white"
          >
            <div
              className={`relative flex h-48 items-end bg-gradient-to-br p-5 text-white ${profile.tone}`}
            >
              <span
                aria-hidden="true"
                className="absolute right-4 top-0 font-logo text-[8rem] leading-none text-white/10"
              >
                {profile.mark}
              </span>
              <span className="relative z-10 grid size-12 place-items-center rounded-full bg-black/30 backdrop-blur-sm">
                <Play aria-hidden="true" className="size-5 fill-white" />
              </span>
              <span className="absolute bottom-5 right-5 rounded-full bg-black/30 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] backdrop-blur-sm">
                {film.category} · {film.duration}
              </span>
              <span className="absolute left-5 top-5 rounded-full bg-black/30 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] backdrop-blur-sm">
                Film 0{index + 1}
              </span>
            </div>
            <div className="p-5 sm:p-6">
              <h3 className="font-display text-2xl leading-snug">
                {film.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                {film.description}
              </p>
              <a href="/fashion-films" className="section-link mt-5">
                Watch on Adorzia
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/** 15 — Social media and contact information. */
export function BrandContactSection({ profile }: { profile: BrandProfile }) {
  const phoneHref = `tel:${profile.contact.phone.replace(/[^+\d]/g, '')}`;

  const contactRows = [
    {
      label: 'General enquiries',
      value: profile.contact.email,
      href: `mailto:${profile.contact.email}`,
      icon: Mail,
    },
    {
      label: 'Press & media',
      value: profile.contact.pressEmail,
      href: `mailto:${profile.contact.pressEmail}`,
      icon: Mail,
    },
    {
      label: 'Phone',
      value: profile.contact.phone,
      href: phoneHref,
      icon: Phone,
    },
  ];

  return (
    <section
      id="brand-contact"
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="brand-contact-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="brand-contact-heading"
          kicker="Reach the House"
          title="Social Media & Contact Information"
          description={`Official channels and contact details for ${profile.name}, checked as part of brand verification.`}
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <article className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
            <p className="eyebrow">Contact Details</p>
            <ul className="mt-6 grid gap-4">
              {contactRows.map((row) => (
                <li
                  key={row.label}
                  className="flex items-start gap-4 border-b border-stone-100 pb-4 last:border-b-0 last:pb-0"
                >
                  <span className="grid size-10 flex-none place-items-center rounded-full bg-[#f4ece2] text-[#800020]">
                    <row.icon aria-hidden="true" className="size-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                      {row.label}
                    </span>
                    <a
                      href={row.href}
                      className="mt-0.5 block break-all text-sm font-medium text-stone-800 underline-offset-4 transition hover:text-[#800020] hover:underline"
                    >
                      {row.value}
                    </a>
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mt-6 grid gap-3 border-t border-stone-100 pt-5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-stone-400"
                />
                <div>
                  <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                    Headquarters
                  </dt>
                  <dd className="mt-0.5 text-stone-700">
                    {profile.contact.headquarters}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-stone-400"
                />
                <div>
                  <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                    Hours
                  </dt>
                  <dd className="mt-0.5 text-stone-700">
                    {profile.contact.hours}
                  </dd>
                </div>
              </div>
            </dl>
          </article>

          <article className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-4">
              <span className="grid size-12 flex-none place-items-center rounded-full bg-[#f4ece2] text-[#800020]">
                <Share2 aria-hidden="true" className="size-5" />
              </span>
              <div>
                <p className="eyebrow">Social Media</p>
                <p className="mt-0.5 text-sm text-stone-500">
                  Official {profile.name} channels
                </p>
              </div>
            </div>

            <ul className="mt-6 grid gap-3">
              {profile.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${social.label} (${social.handle}) (opens in a new tab)`}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[#c6a76d] hover:shadow-md"
                  >
                    <span className="min-w-0">
                      <span className="block text-sm font-medium text-stone-800">
                        {social.label}
                      </span>
                      <span className="mt-0.5 block break-all text-xs text-stone-500">
                        {social.handle}
                      </span>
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
        </div>
      </div>
    </section>
  );
}

/** 16 — Follow brand and visit official website. */
export function FollowBrandSection({ profile }: { profile: BrandProfile }) {
  const [following, setFollowing] = useState(false);

  return (
    <section
      id="follow-brand"
      className="section-space"
      aria-labelledby="follow-brand-heading"
    >
      <SectionHeading
        headingId="follow-brand-heading"
        kicker="Stay Close"
        title="Follow Brand & Visit Official Website"
        description={`Keep up with new ${profile.name} collections and explore the full house on its official website.`}
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <article className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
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
                {profile.category} · {profile.city}, {profile.country}
              </p>
            </div>
          </div>

          <p className="mt-5 text-sm leading-7 text-stone-600">
            {profile.followers.toLocaleString('en-US')} followers on Adorzia.
            Follow {profile.name} to keep up with new collections, credited
            collaborations and open design opportunities.
          </p>

          <button
            type="button"
            aria-pressed={following}
            onClick={() => setFollowing((value) => !value)}
            className={`mt-6 w-full sm:w-auto ${
              following ? 'cta-secondary' : 'cta-primary'
            }`}
          >
            {following ? 'Following' : 'Follow Brand'}
            <ArrowRight aria-hidden="true" className="size-4" />
          </button>
          <p className="mt-4 text-xs leading-5 text-stone-500">
            Follow updates are saved to your Adorzia account once signed in.
          </p>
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
            Explore the full {profile.name} world — lookbooks, appointments and
            the house journal — on the official website.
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
            <a href="/brands" className="cta-secondary">
              Explore All Brands
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}

/** 17 — Similar fashion brands. */
export function SimilarBrandsSection({
  brands,
}: {
  brands: readonly DirectoryBrand[];
}) {
  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="brand-similar-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="brand-similar-heading"
          kicker="Keep Discovering"
          title="Similar Fashion Brands"
          description="Brands with a related discipline, city or creative point of view."
          action={<SectionLink href="/brands">Explore All Brands</SectionLink>}
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {brands.map((brand) => (
            <a
              key={brand.slug}
              href={`/brands/${brand.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-xl"
            >
              <div
                className={`relative flex h-36 items-end bg-gradient-to-br p-4 ${brand.tone}`}
              >
                <span
                  aria-hidden="true"
                  className="absolute right-4 top-0 font-logo text-7xl leading-none text-white/15"
                >
                  {brand.mark}
                </span>
                <span className="relative z-10 rounded-full bg-black/25 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] text-white backdrop-blur-sm">
                  {brand.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="flex items-center gap-1.5 font-display text-2xl">
                    <span className="truncate">{brand.name}</span>
                    {brand.verified ? (
                      <BadgeCheck
                        aria-hidden="true"
                        className="size-4 shrink-0 fill-[#800020] text-white"
                      />
                    ) : null}
                  </h3>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="mt-1 size-4 shrink-0 text-stone-400 transition group-hover:text-[#800020]"
                  />
                </div>
                <p className="mt-1 text-sm text-stone-500">
                  {brand.city}, {brand.country}
                </p>
                <p className="mt-3 flex-1 text-sm leading-6 text-stone-600">
                  {brand.tagline}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Fallback content for unknown /brands/:slug routes. */
export function BrandNotFound({ slug }: { slug: string }) {
  return (
    <section
      className="section-space"
      aria-labelledby="brand-not-found-heading"
    >
      <div className="mx-auto max-w-2xl rounded-[2rem] border border-stone-200 bg-white p-10 text-center sm:p-16">
        <p className="eyebrow">Brand Not Found</p>
        <h1
          id="brand-not-found-heading"
          className="editorial-heading mt-3 text-4xl leading-tight sm:text-5xl"
        >
          We couldn’t find “{slug}”.
        </h1>
        <p className="mt-4 text-sm leading-7 text-stone-600">
          The brand you’re looking for may have moved, changed its address or
          not been published yet. Explore the directory to discover fashion
          houses and labels on Adorzia.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="/brands" className="cta-primary">
            Explore All Brands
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
