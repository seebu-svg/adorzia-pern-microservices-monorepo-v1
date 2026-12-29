import { useState } from 'react';
import {
  BadgeCheck,
  Calendar,
  MapPin,
} from 'lucide-react';

import {
  COLLABORATION_ARCHIVE,
  OPEN_COLLABORATION_OPPORTUNITIES,
} from '../../../data/collaborations';
import { appUrls } from '../../../utils/env';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';

const brandsUrl = appUrls.brands;
const studioUrl = appUrls.studio;

const FIELD_LABEL_CLASS =
  'block text-[.66rem] font-semibold uppercase tracking-[.16em] text-stone-500';
const FIELD_CONTROL_CLASS =
  'mt-2 w-full rounded-xl border border-stone-200 bg-[#faf8f4] px-4 text-sm text-stone-800 outline-none transition focus:border-[#800020] focus:bg-white focus-visible:ring-2 focus-visible:ring-[#c6a76d]/50';
const FIELD_INPUT_CLASS = `${FIELD_CONTROL_CLASS} h-11`;

/* -------------------------------------------------------------------------- */
/* 07: Open Collaboration Opportunities                                      */
/* -------------------------------------------------------------------------- */

export function OpenCollaborationOpportunitiesSection() {
  return (
    <section
      id="open-opportunities"
      className="section-space scroll-mt-24"
      aria-labelledby="open-opportunities-heading"
    >
      <SectionHeading
        headingId="open-opportunities-heading"
        kicker="Open Briefs"
        title="Open Collaboration Opportunities"
        description="Briefs from fashion houses and studios actively looking for designers, makers and creative partners, each linked to the brand’s public profile."
        action={
          <SectionLink href="/opportunities">
            Explore All Opportunities
          </SectionLink>
        }
      />

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {OPEN_COLLABORATION_OPPORTUNITIES.map((opportunity) => (
          <a
            key={opportunity.slug}
            href={opportunity.href}
            className="group flex flex-col rounded-2xl border border-stone-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-lg"
          >
            <div className="flex items-start justify-between gap-3">
              <span
                className={`grid size-12 flex-none place-items-center rounded-full bg-gradient-to-br font-display text-lg text-white ${opportunity.brandTone}`}
              >
                {opportunity.brandMark}
              </span>
              <span
                className={`rounded-full px-3 py-1 text-[.58rem] font-semibold uppercase tracking-[.14em] ${
                  opportunity.status === 'Open'
                    ? 'bg-[#eef2ec] text-[#3b514c]'
                    : 'bg-[#fdf7ec] text-[#8b5a13]'
                }`}
              >
                {opportunity.status}
              </span>
            </div>

            <p className="mt-4 text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
              {opportunity.type}
            </p>
            <h3 className="mt-1 font-display text-2xl leading-snug">
              {opportunity.title}
            </h3>
            <p className="mt-1 text-sm text-stone-500">{opportunity.brand}</p>
            <p className="mt-3 flex-1 text-sm leading-6 text-stone-600">
              {opportunity.description}
            </p>

            <p className="mt-4 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-400">
              Looking for
            </p>
            <p className="mt-1 text-sm leading-6 text-stone-700">
              {opportunity.seekingFor}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-stone-100 pt-3 text-[.62rem] uppercase tracking-[.14em] text-stone-400">
              <span className="inline-flex items-center gap-1">
                <MapPin aria-hidden="true" className="size-3.5" />
                {opportunity.location}
              </span>
              <span aria-hidden="true">·</span>
              <span>{opportunity.commitment}</span>
            </div>
            <p className="mt-2 flex items-center justify-between gap-3 text-[.62rem] uppercase tracking-[.14em] text-stone-400">
              <span className="inline-flex items-center gap-1">
                <Calendar aria-hidden="true" className="size-3.5" />
                Posted {opportunity.posted}
              </span>
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 08: Collaboration Archive                                                 */
/* -------------------------------------------------------------------------- */

export function CollaborationArchiveSection() {
  return (
    <section
      id="collaboration-archive"
      className="section-space scroll-mt-24 border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="collaboration-archive-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="collaboration-archive-heading"
          kicker="From the Archive"
          title="Collaboration Archive"
          description="Past partnerships and retired capsules kept in the public record: early exchanges and first collaborations that shaped what came after."
          action={
            <SectionLink href="#latest-collaborations">
              See Latest Collaborations
            </SectionLink>
          }
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {COLLABORATION_ARCHIVE.map((collaboration) => (
            <a
              key={collaboration.slug}
              href={`/collaborations/${collaboration.slug}`}
              className="group flex flex-col gap-5 rounded-2xl border border-stone-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-lg sm:flex-row"
            >
              <span className="flex w-24 flex-none flex-col justify-between rounded-xl bg-[#f4ece2] p-4">
                <span className="font-display text-3xl text-stone-900">
                  {collaboration.year}
                </span>
                <span className="mt-4 text-[.6rem] font-semibold uppercase tracking-[.16em] text-[#800020]">
                  Archive
                </span>
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-start justify-between gap-3">
                  <span className="font-display text-2xl leading-snug">
                    {collaboration.title}
                  </span>
                </span>
                <span className="mt-1 block text-sm text-stone-500">
                  {collaboration.kind} · {collaboration.season}
                </span>
                <span className="mt-2 block text-sm leading-6 text-stone-600">
                  {collaboration.description}
                </span>
                <span className="mt-3 block text-[.62rem] uppercase tracking-[.14em] text-stone-400">
                  {collaboration.outcome} · {collaboration.location} ·{' '}
                  {collaboration.published}
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 09: Post a Collaboration                                                  */
/* -------------------------------------------------------------------------- */

const POST_STEPS = [
  'Reach designers and brands actively open to working together',
  'Keep your brief attached to verified profiles and design passports',
  'Track every response from one place in Adorzia Brand or Studio',
] as const;

export function PostCollaborationSection() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section
      id="post-collaboration"
      className="section-space scroll-mt-24"
      aria-labelledby="post-collaboration-heading"
    >
      <div className="community-brand relative overflow-hidden rounded-[2rem] p-8 text-white sm:p-12 lg:p-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 size-[26rem] rounded-full border border-white/10"
        />

        <div className="relative z-10 grid items-start gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="eyebrow text-[#e2c992]">Open Call</p>
            <h2
              id="post-collaboration-heading"
              className="editorial-heading mt-3 text-4xl leading-tight sm:text-5xl"
            >
              Post a Collaboration
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/70">
              Have a capsule, a campaign or an open brief in mind? Share it with
              the Adorzia community and find the creative partner who completes
              the idea.
            </p>

            <ul className="mt-8 grid gap-3">
              {POST_STEPS.map((step) => (
                <li
                  key={step}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-white/80 backdrop-blur-sm"
                >
                  <BadgeCheck
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-[#e2c992]"
                  />
                  {step}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a className="cta-light" href={`${brandsUrl}/join`}>
                Join as Brand
              </a>
              <a className="cta-outline" href={`${studioUrl}/join`}>
                Join as Designer
              </a>
            </div>
            <a
              href="/opportunities"
              className="section-link section-link-on-dark mt-6"
            >
              Explore Opportunities
            </a>
          </div>

          <form
            className="rounded-[1.75rem] border border-stone-200 bg-white p-6 text-stone-800 sm:p-8"
            onSubmit={(event) => {
              event.preventDefault();
              setSubmitted(true);
            }}
          >
            <p className="eyebrow">Collaboration Brief</p>
            <h3 className="mt-2 font-display text-3xl">
              Tell us what you want to make.
            </h3>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="post-collaboration-title"
                  className={FIELD_LABEL_CLASS}
                >
                  Collaboration title
                </label>
                <input
                  id="post-collaboration-title"
                  name="title"
                  type="text"
                  required
                  placeholder="e.g. Capsule collection with a textile designer"
                  className={FIELD_INPUT_CLASS}
                />
              </div>
              <div>
                <label
                  htmlFor="post-collaboration-party"
                  className={FIELD_LABEL_CLASS}
                >
                  Posting as
                </label>
                <select
                  id="post-collaboration-party"
                  name="party"
                  defaultValue="Brand"
                  className={FIELD_INPUT_CLASS}
                >
                  <option>Brand</option>
                  <option>Independent designer</option>
                  <option>Emerging talent</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="post-collaboration-email"
                  className={FIELD_LABEL_CLASS}
                >
                  Contact email
                </label>
                <input
                  id="post-collaboration-email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@studio.com"
                  className={FIELD_INPUT_CLASS}
                />
              </div>
              <div className="sm:col-span-2">
                <label
                  htmlFor="post-collaboration-brief"
                  className={FIELD_LABEL_CLASS}
                >
                  Collaboration brief
                </label>
                <textarea
                  id="post-collaboration-brief"
                  name="brief"
                  rows={4}
                  required
                  placeholder="Scope, timeline and the kind of partner you are looking for"
                  className={`${FIELD_CONTROL_CLASS} py-3`}
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button type="submit" className="cta-primary">
                Post a Collaboration
              </button>
              <p className="max-w-xs text-xs leading-5 text-stone-500">
                Free for Adorzia members. Briefs are reviewed before they appear
                in the directory.
              </p>
            </div>

            {submitted ? (
              <p
                role="status"
                className="mt-4 rounded-xl border border-[#3b514c]/25 bg-[#eef2ec] p-4 text-sm leading-6 text-stone-700"
              >
                Your collaboration brief has been captured. Sign in to Adorzia
                Brand or Studio to publish it to the directory.
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
