import { CheckCircle2 } from 'lucide-react';

import type { OpportunityProfile } from '../../../../data/opportunityProfiles';
import {
  SectionHeading,
  SectionLink,
} from '../../../landing/components/SectionHeading';
import { OpportunityCard } from '../OpportunityShowcases';

/** 13: Apply via Designer Studio. */
export function OpportunityApplySection({
  profile,
}: {
  profile: OpportunityProfile;
}) {
  const application = profile.application;

  return (
    <section
      id="apply-via-designer-studio"
      className="dark-feature section-space scroll-mt-24"
      aria-labelledby="apply-via-designer-studio-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          tone="dark"
          headingId="apply-via-designer-studio-heading"
          kicker="Your Application"
          title="Apply via Designer Studio"
          description={application.summary}
          action={
            <SectionLink tone="dark" href={application.studioHref}>
              Open Designer Studio
            </SectionLink>
          }
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {application.steps.map((step) => (
              <article
                key={step.number}
                className="rounded-2xl border border-white/12 bg-white/[.04] p-6"
              >
                <span className="font-display text-3xl text-[#e2c992]">
                  {step.number}
                </span>
                <h3 className="mt-3 font-display text-2xl text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-white/65">
                  {step.detail}
                </p>
              </article>
            ))}
          </div>

          <aside className="flex flex-col rounded-[1.75rem] border border-white/12 bg-white/[.06] p-6 sm:p-8">
            <p className="eyebrow text-[#c6a76d]">Application checklist</p>
            <h3 className="mt-2 font-display text-2xl text-white">
              Ready before you start
            </h3>
            <ul className="mt-5 grid gap-3">
              {application.checklist.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-6 text-white/75"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-[#e2c992]"
                  />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-7">
              <a
                href={application.applyHref}
                target="_blank"
                rel="noreferrer"
                className="cta-light w-full sm:w-auto"
              >
                Apply via Designer Studio
              </a>
              <div className="mt-3">
                <a
                  href={application.profileHref}
                  target="_blank"
                  rel="noreferrer"
                  className="cta-outline w-full sm:w-auto"
                >
                  Open Designer Studio Profile
                </a>
              </div>
              <p className="mt-4 text-xs leading-6 text-white/50">
                {application.note}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

/** 14: Similar Opportunities. */
export function OpportunitySimilarSection({
  profile,
}: {
  profile: OpportunityProfile;
}) {
  return (
    <section
      id="similar-opportunities"
      className="section-space scroll-mt-24"
      aria-labelledby="similar-opportunities-heading"
    >
      <SectionHeading
        headingId="similar-opportunities-heading"
        kicker="Keep Exploring"
        title="Similar Opportunities"
        description={`More open briefs matched by type, discipline and location to ${profile.title}.`}
        action={
          <SectionLink href="/opportunities">
            Explore All Opportunities
          </SectionLink>
        }
      />

      {profile.similar.length > 0 ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {profile.similar.map((opportunity) => (
            <OpportunityCard key={opportunity.slug} opportunity={opportunity} />
          ))}
        </div>
      ) : (
        <p className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 text-sm leading-7 text-stone-600">
          More opportunities are published every week. Explore the full
          directory to find your next brief.
        </p>
      )}
    </section>
  );
}

/** Fallback content for unknown /opportunities/:slug routes. */
export function OpportunityNotFound({ slug }: { slug: string }) {
  return (
    <section
      className="section-space"
      aria-labelledby="opportunity-not-found-heading"
    >
      <div className="mx-auto max-w-2xl rounded-[2rem] border border-stone-200 bg-white p-10 text-center sm:p-16">
        <p className="eyebrow">Opportunity Not Found</p>
        <h1
          id="opportunity-not-found-heading"
          className="editorial-heading mt-3 text-4xl leading-tight sm:text-5xl"
        >
          We couldn’t find “{slug}”.
        </h1>
        <p className="mt-4 text-sm leading-7 text-stone-600">
          The opportunity you’re looking for may have closed, changed its
          address or not been published yet. Explore the opportunities directory
          to discover paid design projects, freelance briefs and studio roles on
          Adorzia.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="/opportunities" className="cta-primary">
            Explore All Opportunities
          </a>
          <a href="/" className="cta-secondary">
            Back to Home
          </a>
        </div>
      </div>
    </section>
  );
}
