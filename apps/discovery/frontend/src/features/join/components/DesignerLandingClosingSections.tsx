import {
  CheckCircle2,
  ChevronDown,
  Trophy,
} from 'lucide-react';

import {
  AWARDS_RECOGNITION,
  DESIGNER_FAQS,
  DESIGNER_HOW_IT_WORKS,
  DESIGNER_SIGN_IN,
  JOIN_AS_DESIGNER_CTA,
} from '../../../data/designerLanding';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';

/** 11: Awards & Recognition. */
export function AwardsRecognitionSection() {
  const data = AWARDS_RECOGNITION;

  return (
    <section
      id="awards-recognition"
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="awards-recognition-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="awards-recognition-heading"
          kicker="Recognition That Lasts"
          title="Awards & Recognition"
          description={data.description}
          action={
            <SectionLink href={data.secondaryHref}>
              Visit Adorzia Spotlight
            </SectionLink>
          }
        />

        <dl className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {data.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-stone-200 bg-white p-5"
            >
              <dt className="text-[.6rem] uppercase tracking-[.18em] text-stone-400">
                {stat.label}
              </dt>
              <dd className="mt-1 font-display text-4xl text-[#800020]">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {data.awards.map((award) => (
            <article
              key={award.id}
              className="flex flex-col rounded-2xl border border-stone-200 bg-white p-6 transition duration-300 hover:border-[#c6a76d] hover:shadow-xl"
            >
              <div className="flex items-start gap-4">
                <span
                  className={`grid size-14 flex-none place-items-center rounded-2xl bg-gradient-to-br font-display text-xl text-white ${award.tone}`}
                >
                  {award.monogram}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-[#800020]">
                    {award.category} · {award.year}
                  </p>
                  <h3 className="mt-1 font-display text-2xl leading-snug">
                    {award.name}
                  </h3>
                  <p className="mt-1 text-sm text-stone-500">
                    {award.organisation}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm text-stone-500">
                Presented to{' '}
                <a
                  href={award.recipientHref}
                  className="font-medium text-stone-700 hover:text-[#800020]"
                >
                  {award.recipient}
                </a>{' '}
                · {award.scope}
              </p>

              <blockquote className="mt-4 border-l-2 border-[#c6a76d] pl-4 font-display text-lg leading-snug text-stone-700">
                &ldquo;{award.citation}&rdquo;
              </blockquote>
              <p className="mt-3 flex-1 text-sm leading-6 text-stone-600">
                {award.description}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-stone-100 pt-4">
                <a className="section-link" href={award.href}>
                  View Honour
                </a>
                <a
                  className="text-[.68rem] font-semibold uppercase tracking-[.14em] text-stone-500 transition hover:text-[#800020]"
                  href={award.recipientHref}
                >
                  View Designer
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.categories.map((category) => (
            <a
              key={category.id}
              href={category.href}
              className="group flex flex-col rounded-2xl border border-stone-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-xl"
            >
              <div className="flex items-center justify-between gap-3">
                <Trophy aria-hidden="true" className="size-5 text-[#800020]" />
                <span className="rounded-full bg-[#f7f4ef] px-2.5 py-1 text-[.58rem] font-semibold uppercase tracking-[.14em] text-stone-500">
                  {category.count} honourees
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl leading-snug">
                {category.name}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-stone-600">
                {category.description}
              </p>
              <span className="section-link mt-4">
                {category.ctaLabel}
              </span>
            </a>
          ))}
        </div>

        <p className="mt-5 text-sm leading-6 text-stone-500">{data.note}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a className="cta-primary" href={data.primaryHref}>
            {data.primaryLabel}
          </a>
          <a className="cta-secondary" href={data.secondaryHref}>
            {data.secondaryLabel}
          </a>
        </div>
      </div>
    </section>
  );
}

/** 12: How It Works. */
export function HowItWorksSection() {
  const data = DESIGNER_HOW_IT_WORKS;

  return (
    <section
      id="how-it-works"
      className="section-space"
      aria-labelledby="how-it-works-heading"
    >
      <SectionHeading
        headingId="how-it-works-heading"
        kicker="From First Sign-Up to Recognition"
        title="How It Works"
        description={data.description}
        action={
          <SectionLink href={data.primaryHref}>Join as Designer</SectionLink>
        }
      />

      <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {data.steps.map((step) => (
          <li
            key={step.number}
            className="rounded-2xl border border-stone-200 bg-[#f8f5ef] p-5"
          >
            <span className="grid size-10 place-items-center rounded-xl bg-[#800020] font-display text-lg text-white">
              {step.number}
            </span>
            <h3 className="mt-4 font-display text-xl leading-snug">
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              {step.description}
            </p>
          </li>
        ))}
      </ol>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {data.checklist.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2.5 rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm leading-6 text-stone-600"
          >
            <CheckCircle2
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-[#800020]"
            />
            {item}
          </li>
        ))}
      </ul>

      <p className="mt-5 text-sm leading-6 text-stone-500">{data.note}</p>

      <div className="mt-6 flex flex-wrap gap-3">
        <a className="cta-primary" href={data.primaryHref}>
          {data.primaryLabel}
        </a>
        <a className="cta-secondary" href={data.secondaryHref}>
          {data.secondaryLabel}
        </a>
      </div>
    </section>
  );
}

/** 13: FAQs. */
export function DesignerFaqsSection() {
  const data = DESIGNER_FAQS;

  return (
    <section
      id="designer-faqs"
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="designer-faqs-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="designer-faqs-heading"
          kicker="Questions, Answered"
          title="FAQs"
          description={data.description}
        />

        <div className="mt-8 grid items-start gap-4 md:grid-cols-2">
          {data.items.map((faq) => (
            <details
              key={faq.id}
              id={faq.id}
              className="group rounded-2xl border border-stone-200 bg-white p-5 transition open:border-[#c6a76d]"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-display text-xl leading-snug [&::-webkit-details-marker]:hidden">
                <span>{faq.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className="mt-1 size-5 shrink-0 text-[#800020] transition duration-300 group-open:rotate-180"
                />
              </summary>
              <p className="mt-3 text-sm leading-7 text-stone-600">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a className="section-link" href={data.helpHref}>
            {data.helpLabel}
          </a>
          <a className="section-link" href={data.contactHref}>
            {data.contactLabel}
          </a>
        </div>
      </div>
    </section>
  );
}

/** 14: Join as Designer. */
export function JoinAsDesignerSection() {
  const data = JOIN_AS_DESIGNER_CTA;

  return (
    <section
      id="join-as-designer"
      className="section-space"
      aria-labelledby="join-as-designer-heading"
    >
      <div className="community-designer relative overflow-hidden rounded-[2rem] p-8 text-white sm:p-12 lg:p-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 size-[30rem] rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-1/3 size-[22rem] rounded-full bg-[#c6a76d]/20 blur-3xl"
        />

        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.08fr_.92fr]">
          <div>
            <SectionHeading
              headingId="join-as-designer-heading"
              kicker={data.eyebrow}
              title="Join as Designer"
              description={data.description}
              tone="dark"
            />

            <div className="mt-8 flex flex-wrap gap-3">
              <a className="cta-light" href={data.primaryHref}>
                {data.primaryLabel}
              </a>
              <a className="cta-outline" href={data.secondaryHref}>
                {data.secondaryLabel}
              </a>
            </div>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-white/75">
              Registration destination · {data.destination}
            </div>
            <p className="mt-3 text-xs text-white/55">{data.note}</p>
          </div>

          <ul className="grid gap-3">
            {data.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-3 rounded-2xl border border-white/12 bg-white/5 p-4 text-sm leading-6 text-white/75 backdrop-blur-sm"
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-[#e2c992]"
                />
                {highlight}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** 15: Designer Sign In. */
export function DesignerSignInSection() {
  const data = DESIGNER_SIGN_IN;

  return (
    <section
      id="designer-sign-in"
      className="pb-20 md:pb-24"
      aria-labelledby="designer-sign-in-heading"
    >
      <div className="rounded-[2rem] border border-stone-200 bg-[#f7f4ef] p-8 sm:p-12">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <SectionHeading
              headingId="designer-sign-in-heading"
              kicker={data.eyebrow}
              title="Designer Sign In"
              description={data.description}
            />

            <div className="mt-8 flex flex-wrap gap-3">
              <a className="cta-primary" href={data.primaryHref}>
                {data.primaryLabel}
              </a>
              <a className="cta-secondary" href={data.secondaryHref}>
                {data.secondaryLabel}
              </a>
            </div>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2 text-xs text-stone-600">
              Sign in at {data.destination}
            </div>
            <p className="mt-3 text-xs text-stone-500">{data.note}</p>
          </div>

          <ul className="grid gap-3">
            {data.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-3 rounded-2xl border border-stone-200 bg-white p-4 text-sm leading-6 text-stone-600"
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-[#800020]"
                />
                {highlight}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
