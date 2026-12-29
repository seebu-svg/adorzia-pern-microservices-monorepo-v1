import { CheckCircle2 } from 'lucide-react';

import type { OpportunityProfile } from '../../../../data/opportunityProfiles';
import { SectionHeading } from '../../../landing/components/SectionHeading';

/** 04: Required Specialization. */
export function OpportunitySpecializationSection({
  profile,
}: {
  profile: OpportunityProfile;
}) {
  return (
    <section
      id="required-specialization"
      className="section-space scroll-mt-24 border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="required-specialization-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="required-specialization-heading"
          kicker="What You Bring"
          title="Required Specialization"
          description={`The disciplines and crafts ${profile.organisation} expects for ${profile.title}.`}
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {profile.specialisations.map((specialisation, index) => (
            <article
              key={specialisation.title}
              className="rounded-2xl border border-stone-200 bg-white p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                  0{index + 1}
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 text-[.58rem] font-semibold uppercase tracking-[.12em] ${
                    specialisation.level === 'Core'
                      ? 'bg-[#f4ece2] text-[#800020]'
                      : 'bg-[#eef2ec] text-[#3b514c]'
                  }`}
                >
                  {specialisation.level}
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl leading-snug">
                {specialisation.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                {specialisation.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 05: Eligibility Criteria. */
export function OpportunityEligibilitySection({
  profile,
}: {
  profile: OpportunityProfile;
}) {
  return (
    <section
      id="eligibility-criteria"
      className="section-space scroll-mt-24"
      aria-labelledby="eligibility-criteria-heading"
    >
      <SectionHeading
        headingId="eligibility-criteria-heading"
        kicker="Who Can Apply"
        title="Eligibility Criteria"
        description={`The minimum requirements to be considered for this ${profile.type.toLowerCase()} brief.`}
      />

      <ol className="mt-8 grid gap-3">
        {profile.eligibility.map((criterion, index) => (
          <li
            key={criterion.label}
            className="flex flex-col gap-2 rounded-2xl border border-stone-200 bg-white p-5 sm:flex-row sm:items-start sm:gap-5 sm:p-6"
          >
            <span className="grid size-9 flex-none place-items-center rounded-full bg-[#f4ece2] font-display text-base text-[#800020]">
              0{index + 1}
            </span>
            <span className="min-w-0">
              <span className="block text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                {criterion.label}
              </span>
              <span className="mt-1 block text-sm leading-7 text-stone-700">
                {criterion.detail}
              </span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** 06: Deliverables. */
export function OpportunityDeliverablesSection({
  profile,
}: {
  profile: OpportunityProfile;
}) {
  return (
    <section
      id="deliverables"
      className="section-space scroll-mt-24 border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="deliverables-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="deliverables-heading"
          kicker="What You'll Produce"
          title="Deliverables"
          description={`The outcomes ${profile.organisation} expects across the ${profile.commitment.toLowerCase()} engagement.`}
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {profile.deliverables.map((deliverable) => (
            <article
              key={deliverable.number}
              className="flex flex-col rounded-2xl border border-stone-200 bg-white p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-display text-3xl text-[#c6a76d]">
                  {deliverable.number}
                </span>
                <span className="rounded-full bg-[#f4ece2] px-2.5 py-1 text-[.58rem] font-semibold uppercase tracking-[.12em] text-[#800020]">
                  {deliverable.stage}
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl leading-snug">
                {deliverable.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                {deliverable.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 07: Compensation. */
export function OpportunityCompensationSection({
  profile,
}: {
  profile: OpportunityProfile;
}) {
  const compensation = profile.compensationDetails;

  return (
    <section
      id="compensation"
      className="section-space scroll-mt-24"
      aria-labelledby="compensation-heading"
    >
      <SectionHeading
        headingId="compensation-heading"
        kicker="What It Pays"
        title="Compensation"
        description={`How ${profile.organisation} pays for this ${profile.type.toLowerCase()} brief, including the indicative band and payment schedule.`}
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
        <article className="rounded-[1.75rem] bg-[#1c1c1c] p-7 text-white sm:p-9">
          <p className="eyebrow text-[#c6a76d]">Indicative compensation</p>
          <p className="mt-3 font-display text-4xl leading-tight text-white sm:text-5xl">
            {compensation.headline}
          </p>
          <p className="mt-3 text-sm font-medium text-[#e2c992]">
            {compensation.band}
          </p>
          <p className="mt-4 text-sm leading-7 text-white/70">
            {compensation.structure}
          </p>

          <dl className="mt-8 grid gap-5 border-t border-white/15 pt-6 sm:grid-cols-2">
            <div>
              <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-white/45">
                Payment schedule
              </dt>
              <dd className="mt-3">
                <ul className="grid gap-2 text-sm leading-6 text-white/80">
                  {compensation.schedule.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-1 size-3.5 shrink-0 text-[#e2c992]"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div>
              <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-white/45">
                Includes
              </dt>
              <dd className="mt-3">
                <ul className="grid gap-2 text-sm leading-6 text-white/80">
                  {compensation.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-1 size-3.5 shrink-0 text-[#e2c992]"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </article>

        <aside className="flex flex-col gap-4">
          <div className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
            <p className="eyebrow">Paid work, clearly stated</p>
            <p className="mt-3 text-sm leading-7 text-stone-600">
              Every opportunity on Adorzia is a paid engagement. Compensation
              for this role is listed as{' '}
              <strong className="font-semibold text-stone-800">
                {profile.compensation}
              </strong>, with the final figure confirmed in writing before work
              begins.
            </p>
            <ul className="mt-5 grid gap-3 text-sm leading-6 text-stone-600">
              <li className="flex items-start gap-2">
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-[#800020]"
                />
                Milestone payments tracked through Designer Studio
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-[#800020]"
                />
                Scope changes agreed in writing before extra work starts
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-[#800020]"
                />
                No unpaid trial tasks requested as part of the application
              </li>
            </ul>
          </div>
          <p className="rounded-2xl border border-stone-200 bg-[#faf8f4] p-5 text-xs leading-6 text-stone-500">
            {compensation.note}
          </p>
        </aside>
      </div>
    </section>
  );
}

/** 08: Contract Type. */
export function OpportunityContractTypeSection({
  profile,
}: {
  profile: OpportunityProfile;
}) {
  const contract = profile.contract;

  return (
    <section
      id="contract-type"
      className="section-space scroll-mt-24 border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="contract-type-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="contract-type-heading"
          kicker="How You'll Be Engaged"
          title="Contract Type"
          description={contract.summary}
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-[.95fr_1.05fr]">
          <article className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
            <p className="eyebrow">Contract</p>
            <p className="mt-3 font-display text-3xl leading-tight">
              {contract.type}
            </p>
            <p className="mt-1 text-sm font-medium text-[#800020]">
              {contract.structure}
            </p>

            <dl className="mt-6 grid gap-3 border-t border-stone-100 pt-5 text-sm">
              {contract.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex justify-between gap-4 border-b border-stone-100 pb-3 last:border-b-0 last:pb-0"
                >
                  <dt className="text-stone-500">{fact.label}</dt>
                  <dd className="text-right font-medium text-stone-800">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </article>

          <article className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
            <p className="eyebrow">Key terms</p>
            <h3 className="mt-2 font-display text-2xl">Terms at a glance</h3>
            <ul className="mt-5 grid gap-3">
              {contract.terms.map((term) => (
                <li
                  key={term}
                  className="flex items-start gap-3 text-sm leading-7 text-stone-600"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-1 size-4 shrink-0 text-[#800020]"
                  />
                  {term}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
