import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Clock,
  Frame,
  Layers,
  Palette,
  Ruler,
  Scissors,
} from 'lucide-react';

import type { CreationProfile } from '../../../../data/creationProfiles';
import {
  SectionHeading,
  SectionLink,
} from '../../../landing/components/SectionHeading';

/** 05 — Creative contributors and design credits. */
export function CreationCreditsSection({
  profile,
}: {
  profile: CreationProfile;
}) {
  return (
    <section
      id="creation-credits"
      className="section-space scroll-mt-24 border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="creation-credits-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="creation-credits-heading"
          kicker="Who Made It"
          title="Creative Contributors & Design Credits"
          description={`Every role credited to ${profile.name}, from the lead designer through to the attribution record kept on Adorzia.`}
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
            The studio circle around the piece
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

/** 06 — Design story and inspiration. */
export function CreationStorySection({
  profile,
}: {
  profile: CreationProfile;
}) {
  const facts = [
    ['House', profile.houseIdentity.name],
    ['Lead designer', profile.designer.name],
    ['Collection', profile.collection.name],
    ['Season', profile.season],
    ['Edition', profile.edition],
    [
      'Made in',
      `${profile.houseIdentity.city}, ${profile.houseIdentity.country}`,
    ],
  ];

  return (
    <section className="section-space" aria-labelledby="creation-story-heading">
      <SectionHeading
        headingId="creation-story-heading"
        kicker="How It Came Together"
        title="Design Story & Inspiration"
        description={`The idea, the research and the decisions that shaped ${profile.name} inside ${profile.collection.name}.`}
      />

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_.85fr]">
        <div>
          <div className="space-y-5 text-base leading-8 text-stone-600">
            {profile.story.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <blockquote className="mt-8 border-l-2 border-[#c6a76d] pl-5">
            <p className="font-display text-2xl italic leading-snug text-stone-800">
              “{profile.story.quote}”
            </p>
            <footer className="mt-2 text-xs uppercase tracking-[.16em] text-stone-500">
              — {profile.designer.name}, {profile.designer.role}
            </footer>
          </blockquote>
        </div>

        <aside className="h-fit rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
          <p className="eyebrow">Creation at a Glance</p>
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

      <div className="mt-14">
        <p className="eyebrow">Research & References</p>
        <h3 className="editorial-heading mt-2 text-3xl leading-tight">
          What the design was drawn from
        </h3>

        <div className="mt-6 grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
          <article className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
            <p className="eyebrow">The Concept</p>
            <p className="mt-4 font-display text-3xl italic leading-snug text-stone-900">
              “{profile.inspiration.concept}”
            </p>
            <p className="mt-6 text-sm leading-7 text-stone-600">
              {profile.inspiration.statement}
            </p>
          </article>

          <div className="grid gap-4 sm:grid-cols-2">
            {profile.inspiration.notes.map((note) => (
              <article
                key={note.label}
                className="rounded-2xl border border-stone-200 bg-white p-6"
              >
                <p className="eyebrow">{note.label}</p>
                <p className="mt-3 font-display text-xl leading-7 text-stone-800">
                  {note.value}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <p className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
            Keywords
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {profile.inspiration.keywords.map((keyword) => (
              <li
                key={keyword}
                className="rounded-full border border-stone-200 bg-white px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] text-stone-600"
              >
                {keyword}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** 07 — Design details and specifications. */
export function CreationSpecsSection({
  profile,
}: {
  profile: CreationProfile;
}) {
  return (
    <section
      id="creation-specs"
      className="section-space scroll-mt-24 border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="creation-specs-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="creation-specs-heading"
          kicker="The Fine Print"
          title="Design Details & Specifications"
          description={`Cloth, structure, finish and provenance — the working specification recorded for ${profile.name}.`}
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_.85fr]">
          <article className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid size-11 flex-none place-items-center rounded-full bg-[#f4ece2] text-[#800020]">
                <Ruler aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h3 className="font-display text-2xl">Specification sheet</h3>
                <p className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                  {profile.name} · {profile.passport.id}
                </p>
              </div>
            </div>

            <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
              {profile.specifications.map((spec) => (
                <div key={spec.label}>
                  <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                    {spec.label}
                  </dt>
                  <dd className="mt-1 font-medium text-stone-800">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 grid gap-3 border-t border-stone-100 pt-6 text-sm sm:grid-cols-3">
              <p className="flex items-center gap-2 text-stone-600">
                <Frame aria-hidden="true" className="size-4 text-[#800020]" />
                {profile.type}
              </p>
              <p className="flex items-center gap-2 text-stone-600">
                <Layers aria-hidden="true" className="size-4 text-[#800020]" />
                {profile.edition}
              </p>
              <p className="flex items-center gap-2 text-stone-600">
                <Palette aria-hidden="true" className="size-4 text-[#800020]" />
                {profile.materials}
              </p>
            </div>
          </article>

          <aside className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid size-11 flex-none place-items-center rounded-full bg-[#f4ece2] text-[#800020]">
                <Clock aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h3 className="font-display text-2xl">Atelier notes</h3>
                <p className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                  From the {profile.houseIdentity.city} workroom
                </p>
              </div>
            </div>

            <dl className="mt-6 grid gap-3 text-sm">
              {profile.atelierNotes.map((note) => (
                <div
                  key={note.label}
                  className="flex items-start justify-between gap-4 border-b border-stone-100 pb-3 last:border-b-0 last:pb-0"
                >
                  <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                    {note.label}
                  </dt>
                  <dd className="max-w-[60%] text-right font-medium text-stone-800">
                    {note.value}
                  </dd>
                </div>
              ))}
            </dl>

            <a href="#creation-gallery" className="section-link mt-6">
              Back to the image gallery
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}

/** 08 — Materials, techniques and craftsmanship. */
export function CreationCraftSection({
  profile,
}: {
  profile: CreationProfile;
}) {
  return (
    <section className="section-space" aria-labelledby="creation-craft-heading">
      <SectionHeading
        headingId="creation-craft-heading"
        kicker="Cloth & Handwork"
        title="Materials, Techniques & Craftsmanship"
        description={`What ${profile.name} is made from, how it was worked and the order the studio followed to finish it.`}
      />

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {profile.materialList.map((material) => (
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

      <div className="mt-14">
        <p className="eyebrow">Techniques</p>
        <h3 className="editorial-heading mt-2 text-3xl leading-tight">
          How the piece was worked
        </h3>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {profile.techniques.map((technique) => (
            <article
              key={technique.name}
              className="rounded-2xl border border-stone-200 bg-white p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-[#f4ece2] text-[#800020]">
                  <Scissors aria-hidden="true" className="size-5" />
                </span>
                <span className="rounded-full border border-stone-200 px-2.5 py-1 text-[.6rem] font-semibold uppercase tracking-[.14em] text-stone-500">
                  {technique.hours}
                </span>
              </div>
              <h4 className="mt-4 font-display text-2xl">{technique.name}</h4>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                {technique.description}
              </p>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-14">
        <p className="eyebrow">The Making Process</p>
        <h3 className="editorial-heading mt-2 text-3xl leading-tight">
          From first sketch to final fitting
        </h3>
        <ol className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {profile.process.map((step) => (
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

      <div className="mt-10 flex flex-wrap gap-3">
        <a href="#creation-passport" className="cta-primary">
          See the design passport
          <ArrowRight aria-hidden="true" className="size-4" />
        </a>
        <SectionLink href={profile.collection.href}>
          View the full collection
        </SectionLink>
      </div>

      <p className="mt-6 inline-flex items-center gap-2 text-xs text-stone-500">
        <BadgeCheck aria-hidden="true" className="size-4 text-[#800020]" />
        Materials and technique notes are logged with each piece in the
        attribution record.
      </p>
    </section>
  );
}
