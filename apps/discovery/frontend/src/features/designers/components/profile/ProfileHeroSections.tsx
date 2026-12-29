import { BadgeCheck, ShieldCheck } from 'lucide-react';

import { ProfileBanner } from '../../../../components/profile/ProfileBanner';
import type { DesignerProfile } from '../../../../data/designerProfiles';
import { SectionHeading } from '../../../landing/components/SectionHeading';

/** 01: Designer hero: cover, identity, badges and actions. */
export function ProfileHero({ profile }: { profile: DesignerProfile }) {
  const stats = [
    { label: 'Portfolio pieces', value: profile.portfolio.length },
    { label: 'Collections', value: profile.publishedCollections.length },
    { label: 'Verified credits', value: profile.credits.length },
    { label: 'Followers', value: profile.followers.toLocaleString('en-US') },
  ];

  return (
    <section className="pt-6 sm:pt-8" aria-labelledby="profile-hero-heading">
      <ProfileBanner
        tone={profile.tone}
        marks={[
          {
            character: profile.mark,
            className: 'right-4 top-0 text-[11rem] sm:text-[18rem]',
          },
        ]}
        backHref="/designers"
        backLabel="All Designers"
        meta={`${profile.specialisation} · ${profile.city}, ${profile.country}`}
        identity={
          <>
            <div
              className={`grid size-28 flex-none place-items-center rounded-3xl border-4 border-white bg-gradient-to-br font-display text-5xl text-white shadow-lg sm:size-36 sm:text-6xl ${profile.tone}`}
            >
              {profile.mark}
            </div>
            <div className="pb-1">
              <p className="eyebrow">Public Designer Profile</p>
              <h1
                id="profile-hero-heading"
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
                {profile.specialisation} · {profile.city}, {profile.country} ·
                Joined {profile.joinedYear}
              </p>
            </div>
          </>
        }
        actions={
          <>
            <a href="#follow-designer" className="cta-primary">
              Follow Designer
            </a>
            <a href="#collaboration-request" className="cta-secondary">
              Request Collaboration
            </a>
          </>
        }
      >
        <p className="mt-6 max-w-2xl text-base leading-7 text-stone-600">
          {profile.tagline}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {profile.verified ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f4ece2] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
              <BadgeCheck aria-hidden="true" className="size-3.5" />
              Verified Designer
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f7f4ef] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-500">
              <ShieldCheck aria-hidden="true" className="size-3.5" />
              Verification in progress
            </span>
          )}
          {profile.availableForCollaboration ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef2ec] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#3b514c]">
              Available for collaboration
            </span>
          ) : null}
          {profile.featured ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-600">
              Featured designer
            </span>
          ) : null}
          {profile.emerging ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-[#f7f4ef] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-600">
              Emerging designer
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
      </ProfileBanner>
    </section>
  );
}

/** 02: Professional biography and design philosophy. */
export function ProfessionalBiographySection({
  profile,
}: {
  profile: DesignerProfile;
}) {
  const facts: [string, string][] = [
    ['Based in', `${profile.city}, ${profile.country}`],
    ['Specialisation', profile.specialisation],
    ['On Adorzia since', String(profile.joinedYear)],
    ['Collections', String(profile.collections)],
    ['Followers', profile.followers.toLocaleString('en-US')],
  ];

  return (
    <section className="section-space" aria-labelledby="profile-bio-heading">
      <SectionHeading
        headingId="profile-bio-heading"
        kicker="The Story So Far"
        title="Professional Biography"
        description={`Who ${profile.name} is, how the practice took shape and what drives the work.`}
      />

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_.85fr]">
        <div>
          <div className="space-y-5 text-base leading-8 text-stone-600">
            {profile.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <blockquote className="mt-8 border-l-2 border-[#c6a76d] pl-5">
            <p className="font-display text-2xl italic leading-snug text-stone-800">
              “{profile.quote}”
            </p>
            <footer className="mt-2 text-xs uppercase tracking-[.16em] text-stone-500">
              {profile.name}
            </footer>
          </blockquote>
        </div>

        <aside className="h-fit rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
          <p className="eyebrow">At a Glance</p>
          <dl className="mt-5 grid gap-3 text-sm">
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
        </aside>
      </div>
    </section>
  );
}
