import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';

import type { BrandProfile } from '../../../../data/brandProfiles';
import { appUrls } from '../../../../utils/env';

const brandsUrl = appUrls.brands;

/** 01 — Brand hero: cover image, logo, identity and actions. */
export function BrandHero({ profile }: { profile: BrandProfile }) {
  const stats = [
    { label: 'Collections', value: profile.collections },
    { label: 'Design passports', value: profile.passports.length },
    { label: 'Collaborations', value: profile.collaborations.length },
    {
      label: 'Followers',
      value: profile.followers.toLocaleString('en-US'),
    },
  ];

  return (
    <section
      className="pt-6 sm:pt-8"
      aria-labelledby="brand-profile-hero-heading"
    >
      <div className="overflow-hidden rounded-[2rem] border border-stone-200 bg-white shadow-sm">
        <div
          className={`relative h-56 bg-gradient-to-br sm:h-80 ${profile.tone}`}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1c1c1c]/75 via-[#1c1c1c]/25 to-transparent"
          />
          <span
            aria-hidden="true"
            className="absolute right-4 top-0 font-logo text-[11rem] leading-none text-white/10 sm:text-[18rem]"
          >
            {profile.mark}
          </span>

          <a
            href="/brands"
            className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition hover:bg-black/50"
          >
            <ArrowLeft aria-hidden="true" className="size-3.5" />
            All Brands
          </a>

          <span className="absolute bottom-5 right-5 hidden rounded-full bg-black/30 px-3 py-1 text-[.62rem] uppercase tracking-[.16em] text-white backdrop-blur-sm sm:inline-flex">
            {profile.category} · {profile.city}, {profile.country}
          </span>
        </div>

        <div className="px-6 pb-8 sm:px-10">
          <div className="-mt-16 flex flex-col gap-6 sm:-mt-20 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end">
              <div
                className={`grid size-28 flex-none place-items-center rounded-3xl border-4 border-white bg-gradient-to-br font-display text-5xl text-white shadow-lg sm:size-36 sm:text-6xl ${profile.tone}`}
              >
                {profile.mark}
              </div>
              <div className="pb-1">
                <p className="eyebrow">Public Brand Profile</p>
                <h1
                  id="brand-profile-hero-heading"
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
                  {profile.category} · {profile.city}, {profile.country} ·
                  Founded {profile.foundedYear}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pb-1">
              <a href="#follow-brand" className="cta-primary">
                Follow Brand
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
              <a
                href={profile.website}
                target="_blank"
                rel="noreferrer"
                className="cta-secondary"
              >
                Visit Official Website
                <ExternalLink aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>

          <p className="mt-6 max-w-2xl text-base leading-7 text-stone-600">
            {profile.tagline}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {profile.verified ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f4ece2] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                <BadgeCheck aria-hidden="true" className="size-3.5" />
                Verified Brand
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f7f4ef] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-500">
                <ShieldCheck aria-hidden="true" className="size-3.5" />
                Verification in progress
              </span>
            )}
            {profile.seekingDesigners ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef2ec] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#3b514c]">
                <Sparkles aria-hidden="true" className="size-3.5" />
                Seeking designers
              </span>
            ) : null}
            {profile.emerging ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-[#f7f4ef] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-600">
                <Star aria-hidden="true" className="size-3.5" />
                Emerging brand
              </span>
            ) : null}
            {profile.established ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-600">
                <Award aria-hidden="true" className="size-3.5" />
                Established house
              </span>
            ) : null}
            <span className="inline-flex items-center rounded-full border border-stone-200 px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-500">
              Since {profile.foundedYear}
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
        </div>
      </div>
    </section>
  );
}

/** 02 — Brand overview and verification. */
export function BrandOverviewSection({ profile }: { profile: BrandProfile }) {
  const facts = [
    ['Founded', String(profile.foundedYear)],
    ['Headquarters', `${profile.city}, ${profile.country}`],
    ['Category', profile.category],
    ['Creative Director', profile.creativeDirector.name],
    [
      'Collaboration status',
      profile.seekingDesigners
        ? 'Seeking designers'
        : 'Not currently hiring designers',
    ],
  ];

  return (
    <section className="section-space" aria-labelledby="brand-overview-heading">
      <div className="grid gap-10 lg:grid-cols-[1.25fr_.75fr]">
        <div>
          <p className="eyebrow">The House</p>
          <h2
            id="brand-overview-heading"
            className="editorial-heading mt-2 text-4xl leading-[1.05] sm:text-5xl"
          >
            Brand Overview & Verification
          </h2>
          <div className="mt-6 space-y-5 text-base leading-8 text-stone-600">
            {profile.overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <dl className="mt-8 grid gap-4 border-t border-stone-100 pt-6 sm:grid-cols-2">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                  {label}
                </dt>
                <dd className="mt-1 font-medium text-stone-800">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <aside className="h-fit rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <span
              className={`grid size-12 flex-none place-items-center rounded-full ${
                profile.verified
                  ? 'bg-[#f4ece2] text-[#800020]'
                  : 'bg-[#f7f4ef] text-stone-500'
              }`}
            >
              <ShieldCheck aria-hidden="true" className="size-5" />
            </span>
            <div>
              <p className="eyebrow">Verification</p>
              <p className="mt-1 font-display text-2xl leading-snug">
                {profile.verification.status}
              </p>
            </div>
          </div>

          <dl className="mt-6 grid gap-3 text-sm">
            <div className="flex items-center justify-between gap-3 border-b border-stone-100 pb-3">
              <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                Verified since
              </dt>
              <dd className="font-medium text-stone-800">
                {profile.verification.verifiedSince}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3 border-b border-stone-100 pb-3">
              <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                Last reviewed
              </dt>
              <dd className="font-medium text-stone-800">
                {profile.verification.lastReviewed}
              </dd>
            </div>
          </dl>

          <p className="mt-5 text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
            What we check
          </p>
          <ul className="mt-3 grid gap-2.5">
            {profile.verification.checks.map((check) => (
              <li
                key={check}
                className="flex items-start gap-2.5 text-sm leading-6 text-stone-600"
              >
                <BadgeCheck
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-[#800020]"
                />
                {check}
              </li>
            ))}
          </ul>

          {!profile.verified ? (
            <p className="mt-4 rounded-xl bg-[#f7f4ef] p-3 text-xs leading-5 text-stone-500">
              Verification is in progress. Our team is reviewing this brand's
              collections, designer credits and contact details before issuing a
              verified badge.
            </p>
          ) : null}

          <a href="/how-it-works" className="section-link mt-6">
            How brand verification works
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>

          <a
            href={`${brandsUrl}/join`}
            className="mt-3 inline-flex text-xs font-semibold uppercase tracking-[.14em] text-stone-500 transition hover:text-[#800020]"
          >
            Join as a brand on Adorzia
          </a>
        </aside>
      </div>
    </section>
  );
}
