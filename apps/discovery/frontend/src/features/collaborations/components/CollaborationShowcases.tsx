import {
  BadgeCheck,
  Check,
} from 'lucide-react';

import {
  COLLABORATION_CAMPAIGNS,
  EMERGING_TALENT_PARTNERSHIPS,
  FEATURED_COLLABORATIONS,
  INDEPENDENT_PARTNERSHIPS,
  LATEST_COLLABORATIONS,
} from '../../../data/collaborations';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';

/* -------------------------------------------------------------------------- */
/* 02: Featured Brand × Designer Collaborations                              */
/* -------------------------------------------------------------------------- */

export function FeaturedCollaborationsSection() {
  return (
    <section
      id="featured-collaborations"
      className="section-space scroll-mt-24"
      aria-labelledby="featured-collaborations-heading"
    >
      <SectionHeading
        headingId="featured-collaborations-heading"
        kicker="Made Together"
        title="Featured Brand × Designer Collaborations"
        description="Signature partnerships pairing fashion houses with designers on Adorzia: limited capsules and ongoing collaborations where both names carry the credit."
        action={
          <SectionLink href="/brands">Explore Fashion Brands</SectionLink>
        }
      />

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {FEATURED_COLLABORATIONS.map((collaboration) => (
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
              </span>
              <span className="mt-4 block font-display text-3xl leading-tight">
                {collaboration.title}
              </span>
              <span className="mt-3 block flex-1 text-sm leading-6 text-white/70">
                {collaboration.description}
              </span>
              <span className="mt-6 grid grid-cols-2 gap-4 border-t border-white/15 pt-4 text-[.62rem] uppercase tracking-[.16em] text-white/45">
                <span>
                  Brand
                  <span className="mt-1 block normal-case tracking-normal text-white">
                    {collaboration.brand.name}
                  </span>
                </span>
                <span>
                  Designer
                  <span className="mt-1 block normal-case tracking-normal text-white">
                    {collaboration.designer.name}
                  </span>
                </span>
              </span>
              <span className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <span className="text-[.64rem] uppercase tracking-[.14em] text-white/50">
                  {collaboration.outcome}
                </span>
                <span className="inline-flex items-center gap-1 text-[.64rem] font-semibold uppercase tracking-[.14em] text-[#e2c992]">
                  View collaboration
                </span>
              </span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 03: Latest Collaborations                                                 */
/* -------------------------------------------------------------------------- */

export function LatestCollaborationsSection() {
  return (
    <section
      id="latest-collaborations"
      className="section-space scroll-mt-24 border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="latest-collaborations-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="latest-collaborations-heading"
          kicker="Just Published"
          title="Latest Collaborations"
          description="The most recently published partnerships across the platform: capsules, campaigns and studio exchanges, newest first."
          action={
            <SectionLink href="#collaboration-archive">
              Browse the Archive
            </SectionLink>
          }
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {LATEST_COLLABORATIONS.map((collaboration) => (
            <a
              key={collaboration.slug}
              href={`/collaborations/${collaboration.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-lg"
            >
              <div
                className={`relative flex min-h-32 items-end bg-gradient-to-br p-5 ${collaboration.tone}`}
              >
                <span
                  aria-hidden="true"
                  className="absolute right-4 top-0 font-logo text-7xl leading-none text-white/15"
                >
                  {collaboration.designer.mark}
                </span>
                <span className="relative z-10 rounded-full bg-black/25 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] text-white backdrop-blur-sm">
                  {collaboration.kind}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-2xl leading-snug">
                    {collaboration.title}
                  </h3>
                </div>
                <p className="mt-1 text-[.62rem] uppercase tracking-[.14em] text-stone-400">
                  {collaboration.published} · {collaboration.season}
                </p>
                <p className="mt-3 flex-1 text-sm leading-6 text-stone-600">
                  {collaboration.description}
                </p>
                <p className="mt-4 border-t border-stone-100 pt-3 text-[.64rem] uppercase tracking-[.14em] text-stone-400">
                  {collaboration.outcome}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 04: Collaboration Campaigns                                               */
/* -------------------------------------------------------------------------- */

export function CollaborationCampaignsSection() {
  return (
    <section
      className="dark-feature"
      aria-labelledby="collaboration-campaigns-heading"
    >
      <div className="mx-auto max-w-6xl py-16 sm:py-20">
        <SectionHeading
          headingId="collaboration-campaigns-heading"
          kicker="Campaigns in Focus"
          title="Collaboration Campaigns"
          description="Editorial campaigns, films and image series made around a partnership: see the story behind the collection and the people who built it."
          tone="dark"
          action={
            <SectionLink href="/collections" tone="dark">
              Explore Collections
            </SectionLink>
          }
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COLLABORATION_CAMPAIGNS.map((campaign) => (
            <article
              key={campaign.slug}
              className="flex flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5"
            >
              <div
                className={`relative flex min-h-40 items-end bg-gradient-to-br p-5 ${campaign.tone}`}
              >
                <span
                  aria-hidden="true"
                  className="absolute right-4 top-0 font-logo text-7xl leading-none text-white/15"
                >
                  {campaign.designer.mark}
                </span>
                <span className="absolute left-4 top-4 rounded-full bg-black/30 px-3 py-1 text-[.58rem] uppercase tracking-[.14em] text-white backdrop-blur-sm">
                  {campaign.status}
                </span>
                <span className="relative z-10 text-[.6rem] uppercase tracking-[.16em] text-white/85">
                  {campaign.year} · {campaign.season}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="eyebrow text-[#c6a76d]">{campaign.kicker}</p>
                <h3 className="mt-1 font-display text-2xl leading-snug text-white">
                  {campaign.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-white/65">
                  {campaign.description}
                </p>
                <p className="mt-4 text-[.62rem] uppercase tracking-[.14em] text-white/45">
                  {campaign.brand.name} × {campaign.designer.name}
                </p>
                <ul className="mt-4 grid gap-2">
                  {campaign.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 text-xs leading-5 text-white/60"
                    >
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 size-3.5 shrink-0 text-[#e2c992]"
                      />
                      {highlight}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
                  <span className="text-[.62rem] uppercase tracking-[.14em] text-white/45">
                    {campaign.looks} looks
                  </span>
                  <a
                    href={`/collections/${campaign.collectionSlug}`}
                    className="section-link section-link-on-dark"
                  >
                    View {campaign.collectionName}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 05: Independent Designer Partnerships                                     */
/* -------------------------------------------------------------------------- */

export function IndependentPartnershipsSection() {
  return (
    <section
      id="independent-partnerships"
      className="section-space scroll-mt-24"
      aria-labelledby="independent-partnerships-heading"
    >
      <SectionHeading
        headingId="independent-partnerships-heading"
        kicker="Studio to Studio"
        title="Independent Designer Partnerships"
        description="Designers building their own houses, working side by side, shared capsules, craft exchanges and collections made without a major label in the room."
        action={
          <SectionLink href="/designers">
            Meet Independent Designers
          </SectionLink>
        }
      />

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {INDEPENDENT_PARTNERSHIPS.map((collaboration) => (
          <article
            key={collaboration.slug}
            className="flex flex-col rounded-[1.75rem] border border-stone-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-lg sm:p-8"
          >
            <div className="flex items-center gap-3">
              <a
                href={collaboration.brand.href}
                aria-label={`${collaboration.brand.name} profile`}
                className={`grid size-12 flex-none place-items-center rounded-full bg-gradient-to-br font-display text-lg text-white ${collaboration.brand.tone}`}
              >
                {collaboration.brand.mark}
              </a>
              <span
                aria-hidden="true"
                className="font-display text-2xl text-[#800020]"
              >
                ×
              </span>
              <a
                href={collaboration.designer.href}
                aria-label={`${collaboration.designer.name} profile`}
                className={`grid size-12 flex-none place-items-center rounded-full bg-gradient-to-br font-display text-lg text-white ${collaboration.designer.tone}`}
              >
                {collaboration.designer.mark}
              </a>
              <span className="ml-auto rounded-full bg-[#f4ece2] px-3 py-1 text-[.58rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                Independent
              </span>
            </div>

            <h3 className="mt-5 font-display text-2xl leading-snug">
              {collaboration.title}
            </h3>
            <p className="mt-1 text-[.62rem] uppercase tracking-[.14em] text-stone-400">
              {collaboration.season} · {collaboration.focus}
            </p>
            <p className="mt-3 flex-1 text-sm leading-6 text-stone-600">
              {collaboration.description}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-4">
              <span className="text-[.64rem] uppercase tracking-[.14em] text-stone-400">
                {collaboration.outcome} · {collaboration.published}
              </span>
              <a
                href={`/collaborations/${collaboration.slug}`}
                className="section-link"
              >
                View collaboration
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 06: Emerging Talent Partnerships                                          */
/* -------------------------------------------------------------------------- */

export function EmergingTalentPartnershipsSection() {
  return (
    <section
      id="emerging-partnerships"
      className="section-space scroll-mt-24 border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="emerging-partnerships-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="emerging-partnerships-heading"
          kicker="The Next Generation"
          title="Emerging Talent Partnerships"
          description="Brands and studios opening their ateliers to emerging designers, students and graduates: mentorship, residencies and first credited capsules."
          action={
            <SectionLink href="/designers/emerging-talent">
              Discover Emerging Talent
            </SectionLink>
          }
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {EMERGING_TALENT_PARTNERSHIPS.map((collaboration) => (
            <article
              key={collaboration.slug}
              className="flex flex-col rounded-2xl border border-stone-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-lg"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`grid size-11 flex-none place-items-center rounded-full bg-gradient-to-br font-display text-base text-white ${collaboration.brand.tone}`}
                >
                  {collaboration.brand.mark}
                </span>
                <span
                  aria-hidden="true"
                  className="font-display text-xl text-[#800020]"
                >
                  ×
                </span>
                <span
                  className={`grid size-11 flex-none place-items-center rounded-full bg-gradient-to-br font-display text-base text-white ${collaboration.designer.tone}`}
                >
                  {collaboration.designer.mark}
                </span>
                <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-[#eef2ec] px-2.5 py-1 text-[.56rem] font-semibold uppercase tracking-[.12em] text-[#3b514c]">
                  Emerging talent
                </span>
              </div>

              <h3 className="mt-4 font-display text-xl leading-snug">
                {collaboration.title}
              </h3>
              <p className="mt-1 flex flex-wrap items-center gap-x-1.5 text-xs text-stone-500">
                <a
                  href={collaboration.brand.href}
                  className="underline-offset-2 hover:text-[#800020] hover:underline"
                >
                  {collaboration.brand.name}
                </a>
                <span aria-hidden="true">×</span>
                <a
                  href={collaboration.designer.href}
                  className="underline-offset-2 hover:text-[#800020] hover:underline"
                >
                  {collaboration.designer.name}
                </a>
              </p>
              <p className="mt-3 flex-1 text-sm leading-6 text-stone-600">
                {collaboration.description}
              </p>

              <p className="mt-4 flex flex-wrap items-center gap-x-2 text-[.6rem] uppercase tracking-[.14em] text-stone-400">
                <BadgeCheck
                  aria-hidden="true"
                  className="size-3.5 fill-[#800020] text-white"
                />
                {collaboration.outcome}
              </p>

              <a
                href={`/collaborations/${collaboration.slug}`}
                className="section-link mt-4 border-t border-stone-100 pt-3"
              >
                View collaboration
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
