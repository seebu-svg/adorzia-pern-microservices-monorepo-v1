import {
  CheckCircle2,
  ChevronDown,
} from 'lucide-react';

import {
  BRAND_FAQS,
  BRAND_HOW_IT_WORKS,
  BRAND_SIGN_IN,
  JOIN_AS_BRAND_CTA,
} from '../../../data/brandLanding';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';

/** 11: How It Works. */
export function BrandHowItWorksSection() {
  const data = BRAND_HOW_IT_WORKS;

  return (
    <section
      id="how-it-works"
      className="section-space"
      aria-labelledby="how-it-works-heading"
    >
      <SectionHeading
        headingId="how-it-works-heading"
        kicker="From Registration to Record"
        title="How It Works"
        description={data.description}
        action={
          <SectionLink href={data.primaryHref}>Join as Brand</SectionLink>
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

/** 12: FAQs. */
export function BrandFaqsSection() {
  const data = BRAND_FAQS;

  return (
    <section
      id="brand-faqs"
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="brand-faqs-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="brand-faqs-heading"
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

/** 13: Join as Brand. */
export function JoinAsBrandSection() {
  const data = JOIN_AS_BRAND_CTA;

  return (
    <section
      id="join-as-brand"
      className="section-space"
      aria-labelledby="join-as-brand-heading"
    >
      <div className="community-brand relative overflow-hidden rounded-[2rem] p-8 text-white sm:p-12 lg:p-16">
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
              headingId="join-as-brand-heading"
              kicker={data.eyebrow}
              title="Join as Brand"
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

/** 14: Brand Sign In. */
export function BrandSignInSection() {
  const data = BRAND_SIGN_IN;

  return (
    <section
      id="brand-sign-in"
      className="pb-20 md:pb-24"
      aria-labelledby="brand-sign-in-heading"
    >
      <div className="rounded-[2rem] border border-stone-200 bg-[#f7f4ef] p-8 sm:p-12">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <SectionHeading
              headingId="brand-sign-in-heading"
              kicker={data.eyebrow}
              title="Brand Sign In"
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
