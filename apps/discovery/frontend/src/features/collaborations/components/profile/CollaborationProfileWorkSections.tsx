import { Check } from 'lucide-react';

import type { CollaborationProfile } from '../../../../data/collaborationProfiles';
import {
  SectionHeading,
  SectionLink,
} from '../../../landing/components/SectionHeading';

/** 06: Creative brief overview. */
export function CollaborationBriefSection({
  profile,
}: {
  profile: CollaborationProfile;
}) {
  return (
    <section
      id="collaboration-brief"
      className="section-space scroll-mt-24 border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="collaboration-brief-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="collaboration-brief-heading"
          kicker="The Brief"
          title="Creative Brief Overview"
          description={`The brief that framed ${profile.title}: what the partnership set out to make and how it was scoped.`}
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_.85fr]">
          <article className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
            <p className="eyebrow">Brief Summary</p>
            <p className="mt-4 text-base leading-8 text-stone-700">
              {profile.brief.summary}
            </p>
            <div className="mt-6">
              <p className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                Keywords
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {profile.brief.keywords.map((keyword) => (
                  <li
                    key={keyword}
                    className="rounded-full border border-stone-200 bg-[#f7f4ef] px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-600"
                  >
                    {keyword}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <aside className="h-fit rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
            <p className="eyebrow">Brief at a Glance</p>
            <dl className="mt-5 grid gap-3 text-sm">
              {profile.brief.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-start justify-between gap-4 border-b border-stone-100 pb-3 last:border-b-0 last:pb-0"
                >
                  <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                    {fact.label}
                  </dt>
                  <dd className="text-right font-medium text-stone-800">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {profile.brief.objectives.map((objective, index) => (
            <article
              key={objective}
              className="rounded-2xl border border-stone-200 bg-white p-6"
            >
              <span className="font-display text-4xl leading-none text-[#800020]">
                0{index + 1}
              </span>
              <p className="eyebrow mt-4">Objective</p>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                {objective}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 07: Creative responsibilities by partner. */
export function CollaborationResponsibilitiesSection({
  profile,
}: {
  profile: CollaborationProfile;
}) {
  return (
    <section
      id="collaboration-responsibilities"
      className="section-space scroll-mt-24"
      aria-labelledby="collaboration-responsibilities-heading"
    >
      <SectionHeading
        headingId="collaboration-responsibilities-heading"
        kicker="Who Did What"
        title="Creative Responsibilities"
        description={`How the work was divided between ${profile.brandIdentity.name} and ${profile.designerIdentity.name}, role by role.`}
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {profile.responsibilities.map((responsibility) => (
          <article
            key={responsibility.party}
            className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8"
          >
            <div className="flex items-center gap-4">
              <span
                className={`grid size-14 flex-none place-items-center rounded-2xl bg-gradient-to-br font-display text-xl text-white ${responsibility.tone}`}
              >
                {responsibility.mark}
              </span>
              <div>
                <p className="eyebrow">{responsibility.role}</p>
                <a
                  href={responsibility.href}
                  className="mt-1 inline-block font-display text-2xl underline-offset-4 transition hover:text-[#800020] hover:underline"
                >
                  {responsibility.name}
                </a>
              </div>
            </div>

            <ul className="mt-6 space-y-3 border-t border-stone-100 pt-5">
              {responsibility.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-6 text-stone-600"
                >
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-[#800020]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

/** 08: Collection gallery. */
export function CollaborationGallerySection({
  profile,
}: {
  profile: CollaborationProfile;
}) {
  const description = profile.collectionName
    ? `Selected looks from ${profile.collectionName}: the ${profile.outcome.toLowerCase()} created through ${profile.title}.`
    : `Selected looks from ${profile.title}: ${profile.gallery.length} pieces documenting the ${profile.focus.toLowerCase()}.`;

  return (
    <section
      id="collaboration-gallery"
      className="section-space scroll-mt-24"
      aria-labelledby="collaboration-gallery-heading"
    >
      <SectionHeading
        headingId="collaboration-gallery-heading"
        kicker="The Collection"
        title="Collection Gallery"
        description={description}
        action={
          profile.collectionHref && profile.collectionName ? (
            <SectionLink href={profile.collectionHref}>
              Explore {profile.collectionName}
            </SectionLink>
          ) : (
            <SectionLink href="/collections">Explore Collections</SectionLink>
          )
        }
      />

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {profile.gallery.map((item) => (
          <article
            key={item.number}
            className="overflow-hidden rounded-2xl border border-stone-200 bg-white"
          >
            <div
              className={`collection-art relative bg-gradient-to-br ${item.tone}`}
            >
              <span className="collection-shape" />
              <span
                aria-hidden="true"
                className="absolute right-4 top-0 z-[1] font-logo text-7xl leading-none text-white/15"
              >
                {profile.brandIdentity.mark}
              </span>
              <span className="absolute left-4 top-4 z-[2] rounded-full bg-black/25 px-3 py-1 text-[.6rem] uppercase tracking-[.16em] text-white backdrop-blur-sm">
                Look {item.number}
              </span>
              <span className="collection-number">LOOK {item.number}</span>
            </div>
            <div className="p-5">
              <h3 className="font-display text-2xl leading-snug">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                {item.description}
              </p>
              <p className="mt-3 border-t border-stone-100 pt-3 text-[.64rem] uppercase tracking-[.14em] text-stone-400">
                {item.material}
              </p>
              {item.href ? (
                <a href={item.href} className="section-link mt-4">
                  View in collection
                </a>
              ) : null}
              {item.passportId ? (
                <a
                  href={`/design-passport/${item.passportId}`}
                  className="mt-3 inline-block font-mono text-[.6rem] uppercase tracking-[.14em] text-stone-400 underline-offset-4 transition hover:text-[#800020] hover:underline"
                >
                  Passport {item.passportId}
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
