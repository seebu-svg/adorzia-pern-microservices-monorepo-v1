import { ArrowRight, ArrowUpRight } from 'lucide-react';

import type { CollectionProfile } from '../../../../data/collectionProfiles';
import {
  SectionHeading,
  SectionLink,
} from '../../../landing/components/SectionHeading';

/** 06 — Collection lookbook. */
export function CollectionLookbookSection({
  profile,
}: {
  profile: CollectionProfile;
}) {
  return (
    <section
      id="collection-lookbook"
      className="section-space"
      aria-labelledby="collection-lookbook-heading"
    >
      <SectionHeading
        headingId="collection-lookbook-heading"
        kicker="The Line-Up"
        title="Collection Lookbook"
        description={`Selected looks from the ${profile.lookCount}-look ${profile.season} line-up — ${profile.lookbook.length} shown here with fabric and finish notes.`}
        action={
          <SectionLink href="#collection-creations">
            Explore Individual Creations
          </SectionLink>
        }
      />

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {profile.lookbook.map((look) => (
          <article
            key={look.number}
            className="overflow-hidden rounded-2xl border border-stone-200 bg-white"
          >
            <div
              className={`collection-art relative bg-gradient-to-br ${look.tone}`}
            >
              <span className="collection-shape" />
              <span
                aria-hidden="true"
                className="absolute right-4 top-0 z-[1] font-logo text-7xl leading-none text-white/15"
              >
                {profile.mark}
              </span>
              <span className="absolute left-4 top-4 z-[2] rounded-full bg-black/25 px-3 py-1 text-[.6rem] uppercase tracking-[.16em] text-white backdrop-blur-sm">
                Look {look.number}
              </span>
              <span className="collection-number">LOOK {look.number}</span>
            </div>
            <div className="p-5">
              <h3 className="font-display text-2xl">{look.title}</h3>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                {look.description}
              </p>
              <p className="mt-3 border-t border-stone-100 pt-3 text-[.64rem] uppercase tracking-[.14em] text-stone-400">
                {look.fabric} · {look.finish}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/** 07 — Individual fashion creations. */
export function CollectionCreationsSection({
  profile,
}: {
  profile: CollectionProfile;
}) {
  return (
    <section
      id="collection-creations"
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="collection-creations-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="collection-creations-heading"
          kicker="Signature Pieces"
          title="Individual Fashion Creations"
          description={`The standout creations from ${profile.name}, each carrying its own Digital Design Passport and credited attribution.`}
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {profile.creations.map((creation) => (
            <a
              key={creation.slug}
              href={`/collections/${profile.slug}/${creation.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-lg"
            >
              <div
                className={`relative flex h-40 items-end overflow-hidden bg-gradient-to-br p-4 ${creation.tone}`}
              >
                <span
                  aria-hidden="true"
                  className="absolute right-4 top-0 font-display text-7xl leading-none text-white/20"
                >
                  {profile.mark}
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
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  {creation.description}
                </p>
                <p className="mt-3 text-xs leading-6 text-stone-500">
                  {creation.materials}
                </p>
                <p className="mt-1 text-[.64rem] uppercase tracking-[.14em] text-stone-400">
                  {creation.edition}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 border-t border-stone-100 pt-3 text-[.64rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                  View creation
                  <ArrowRight
                    aria-hidden="true"
                    className="size-3.5 transition group-hover:translate-x-0.5"
                  />
                </span>
                <span className="mt-2 font-mono text-[.6rem] uppercase tracking-[.14em] text-stone-400">
                  Passport {creation.passportId}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 08 — Materials and craftsmanship. */
export function CollectionMaterialsSection({
  profile,
}: {
  profile: CollectionProfile;
}) {
  return (
    <section
      className="section-space"
      aria-labelledby="collection-materials-heading"
    >
      <SectionHeading
        headingId="collection-materials-heading"
        kicker="Cloth & Construction"
        title="Materials & Craftsmanship"
        description={`The cloths, finishes and hand processes that define how ${profile.name} is made.`}
      />

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {profile.materials.map((material) => (
          <article
            key={material.name}
            className="overflow-hidden rounded-2xl border border-stone-200 bg-white"
          >
            <div className={`h-2 bg-gradient-to-r ${material.tone}`} />
            <div className="p-6">
              <p className="eyebrow">{material.role}</p>
              <h3 className="mt-2 font-display text-2xl">{material.name}</h3>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                {material.note}
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12">
        <p className="eyebrow">The Making Process</p>
        <h3 className="editorial-heading mt-2 text-3xl leading-tight">
          From first sketch to final fitting
        </h3>
        <ol className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {profile.craftSteps.map((step) => (
            <li
              key={step.step}
              className="rounded-2xl border border-stone-200 bg-white p-6"
            >
              <span className="font-display text-4xl leading-none text-[#800020]">
                {step.step}
              </span>
              <h4 className="mt-4 font-display text-xl">{step.title}</h4>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** 09 — Creative contributors and design credits. */
export function CollectionCreditsSection({
  profile,
}: {
  profile: CollectionProfile;
}) {
  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="collection-credits-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="collection-credits-heading"
          kicker="Who Made It"
          title="Creative Contributors & Design Credits"
          description={`Every role behind ${profile.name}, credited openly and linked to the people and studios responsible.`}
        />

        <ul className="mt-8 grid gap-3">
          {profile.credits.map((credit) => (
            <li
              key={credit.role}
              className="flex items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-white px-5 py-4 sm:px-6"
            >
              <span>
                <span className="block text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                  {credit.role}
                </span>
                <a
                  href={credit.href}
                  className="mt-1 inline-block font-display text-2xl underline-offset-4 transition hover:text-[#800020] hover:underline"
                >
                  {credit.name}
                </a>
              </span>
              <span className="flex items-center gap-3 text-right">
                <span className="hidden text-xs text-stone-500 sm:block">
                  {credit.note}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 shrink-0 text-stone-400"
                />
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-12">
          <p className="eyebrow">Creative Contributors</p>
          <h3 className="editorial-heading mt-2 text-3xl leading-tight">
            The wider circle
          </h3>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {profile.contributors.map((contributor) => (
              <article
                key={`${contributor.name}-${contributor.role}`}
                className="rounded-2xl border border-stone-200 bg-white p-6"
              >
                <span
                  className={`grid size-14 place-items-center rounded-full bg-gradient-to-br font-display text-lg text-white ${contributor.tone}`}
                >
                  {contributor.initials}
                </span>
                <h4 className="mt-4 font-display text-2xl">
                  {contributor.name}
                </h4>
                <p className="mt-1 text-[.65rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                  {contributor.role}
                </p>
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  {contributor.craft}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
