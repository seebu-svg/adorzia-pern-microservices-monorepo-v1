import { ShieldCheck } from 'lucide-react';

import type { OpportunityProfile } from '../../../../data/opportunityProfiles';
import type { OpportunityStatus } from '../../../../data/opportunities';
import { SectionHeading } from '../../../landing/components/SectionHeading';

function darkStatusPillClass(status: OpportunityStatus) {
  return status === 'Open'
    ? 'border border-white/15 bg-white/10 text-white'
    : 'bg-[#e2c992] text-[#2a2119]';
}

/** 09: Project Timeline. */
export function OpportunityTimelineSection({
  profile,
}: {
  profile: OpportunityProfile;
}) {
  return (
    <section
      id="project-timeline"
      className="section-space scroll-mt-24"
      aria-labelledby="project-timeline-heading"
    >
      <SectionHeading
        headingId="project-timeline-heading"
        kicker="From Brief to Delivery"
        title="Project Timeline"
        description={`Key dates from publication to delivery for ${profile.title}.`}
      />

      <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {profile.timeline.map((entry, index) => (
          <li
            key={entry.label}
            className="flex flex-col rounded-2xl border border-stone-200 bg-white p-5"
          >
            <span className="font-display text-2xl text-[#c6a76d]">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="mt-3 text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
              {entry.label}
            </span>
            <span className="mt-1 font-display text-xl leading-snug">
              {entry.date}
            </span>
            <span className="mt-2 text-sm leading-6 text-stone-600">
              {entry.detail}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** 10: Application Deadline. */
export function OpportunityDeadlineSection({
  profile,
}: {
  profile: OpportunityProfile;
}) {
  const deadline = profile.applicationDeadline;

  return (
    <section
      id="application-deadline"
      className="section-space scroll-mt-24 border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="application-deadline-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="application-deadline-heading"
          kicker="Don't Miss It"
          title="Application Deadline"
          description={deadline.summary}
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-[.95fr_1.05fr]">
          <article className="flex flex-col rounded-[1.75rem] bg-[#1c1c1c] p-7 text-white sm:p-9">
            <div className="flex items-center justify-between gap-3">
              <span className="eyebrow text-[#c6a76d]">Closing date</span>
              <span
                className={`rounded-full px-3 py-1 text-[.58rem] font-semibold uppercase tracking-[.14em] ${darkStatusPillClass(deadline.status)}`}
              >
                {deadline.status}
              </span>
            </div>
            <p className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
              {deadline.date}
            </p>
            <p className="mt-3 text-sm leading-7 text-white/70">
              {deadline.reviewNote}
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-white/15 pt-6">
              {deadline.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-white/45">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-sm text-white/85">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <a
              href="#apply-via-designer-studio"
              className="cta-light mt-8 w-fit"
            >
              Apply before the deadline
            </a>
          </article>

          <article className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
            <p className="eyebrow">Before you apply</p>
            <h3 className="mt-2 font-display text-2xl">Deadline checklist</h3>
            <ol className="mt-5 grid gap-3">
              {deadline.steps.map((step, index) => (
                <li
                  key={step}
                  className="flex items-start gap-3 border-b border-stone-100 pb-3 text-sm leading-7 text-stone-600 last:border-b-0 last:pb-0"
                >
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-[#f4ece2] text-[.62rem] font-semibold text-[#800020]">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
            <p className="mt-5 rounded-xl bg-[#faf8f4] p-4 text-xs leading-6 text-stone-500">
              Deadlines are shown in the brief's local time. Late applications
              cannot be submitted through Designer Studio.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

/** 11: Design Attribution Terms. */
export function OpportunityAttributionSection({
  profile,
}: {
  profile: OpportunityProfile;
}) {
  const attribution = profile.attribution;

  return (
    <section
      id="design-attribution-terms"
      className="section-space scroll-mt-24"
      aria-labelledby="design-attribution-terms-heading"
    >
      <SectionHeading
        headingId="design-attribution-terms-heading"
        kicker="Credit Where It's Due"
        title="Design Attribution Terms"
        description={attribution.summary}
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
        <article className="rounded-[1.75rem] border border-stone-200 bg-[#faf8f4] p-6 sm:p-8">
          <p className="eyebrow">Credit line format</p>
          <p className="mt-4 break-words rounded-xl border border-dashed border-[#c6a76d] bg-white p-4 font-mono text-sm leading-7 text-stone-800">
            {attribution.creditLine}
          </p>
          <p className="mt-4 text-sm leading-7 text-stone-600">
            Every published piece from this brief carries a credit in this
            format across the collection page, Digital Design Passport and
            campaign assets.
          </p>
          <a href={attribution.reportHref} className="section-link mt-5">
            Report an attribution issue
          </a>
        </article>

        <div className="grid gap-4 sm:grid-cols-2">
          {attribution.points.map((point) => (
            <article
              key={point.title}
              className="rounded-2xl border border-stone-200 bg-white p-6"
            >
              <span className="grid size-10 place-items-center rounded-full bg-[#f4ece2] text-[#800020]">
                <ShieldCheck aria-hidden="true" className="size-4" />
              </span>
              <h3 className="mt-4 font-display text-2xl leading-snug">
                {point.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                {point.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 12: Intellectual Property Terms. */
export function OpportunityIpTermsSection({
  profile,
}: {
  profile: OpportunityProfile;
}) {
  const ip = profile.intellectualProperty;

  return (
    <section
      id="intellectual-property-terms"
      className="section-space scroll-mt-24 border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="intellectual-property-terms-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="intellectual-property-terms-heading"
          kicker="Ownership & Rights"
          title="Intellectual Property Terms"
          description={ip.summary}
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <article className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
            <p className="eyebrow">Ownership</p>
            <p className="mt-3 text-sm leading-7 text-stone-700">
              {ip.ownership}
            </p>
          </article>
          <article className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
            <p className="eyebrow">Credit & portfolio rights</p>
            <p className="mt-3 text-sm leading-7 text-stone-700">
              {ip.license}
            </p>
          </article>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ip.points.map((point) => (
            <article
              key={point.title}
              className="rounded-2xl border border-stone-200 bg-white p-6"
            >
              <h3 className="font-display text-xl leading-snug">
                {point.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                {point.detail}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-6 rounded-2xl border border-stone-200 bg-white p-5 text-xs leading-6 text-stone-500">
          {ip.disclaimer}
        </p>
      </div>
    </section>
  );
}
