import {
  BadgeCheck,
  CheckCircle2,
  Fingerprint,
  QrCode,
} from 'lucide-react';

import {
  BRAND_PLANS_PRICING,
  COLLECTION_ATTRIBUTION,
  CREATIVE_PROJECT_MANAGEMENT,
  DIGITAL_DESIGN_PASSPORT_SERVICES,
  QR_LABEL_INTEGRATION,
} from '../../../data/brandLanding';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';

/** 06: Creative Project Management. */
export function CreativeProjectManagementSection() {
  const data = CREATIVE_PROJECT_MANAGEMENT;

  return (
    <section
      id="creative-project-management"
      className="section-space"
      aria-labelledby="creative-project-management-heading"
    >
      <SectionHeading
        headingId="creative-project-management-heading"
        kicker="One Workspace, Every Collaboration"
        title="Creative Project Management"
        description={data.description}
        action={
          <SectionLink href={data.primaryHref}>
            Explore Collaborations
          </SectionLink>
        }
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {data.features.map((feature) => (
          <article
            key={feature.title}
            className="rounded-2xl border border-stone-200 bg-[#f8f5ef] p-5"
          >
            <CheckCircle2
              aria-hidden="true"
              className="size-5 text-[#800020]"
            />
            <h3 className="mt-3 font-display text-xl leading-snug">
              {feature.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              {feature.description}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {data.projects.map((project) => (
          <article
            key={project.slug}
            className="flex flex-col rounded-2xl border border-stone-200 bg-white p-6 transition duration-300 hover:border-[#c6a76d] hover:shadow-xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-[#f7f4ef] px-3 py-1 text-[.58rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                {project.kind}
              </span>
              <span className="text-[.62rem] uppercase tracking-[.14em] text-stone-400">
                {project.season} · {project.year}
              </span>
            </div>
            <h3 className="mt-4 font-display text-2xl leading-snug">
              <a href={project.href} className="hover:text-[#800020]">
                {project.title}
              </a>
            </h3>
            <p className="mt-1 text-sm text-stone-500">{project.focus}</p>
            <p className="mt-3 text-sm leading-6 text-stone-600">
              {project.description}
            </p>
            <p className="mt-3 text-sm leading-6 text-stone-600">
              Outcome · {project.outcome}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-4 border-t border-stone-100 pt-4 text-sm">
              <div>
                <p className="text-[.58rem] uppercase tracking-[.16em] text-stone-400">
                  Brand
                </p>
                <p className="mt-1 font-medium text-stone-700">
                  <a href={project.brandHref} className="hover:text-[#800020]">
                    {project.brandName}
                  </a>
                  <span className="mt-0.5 block text-xs text-stone-500">
                    {project.brandRole}
                  </span>
                </p>
              </div>
              <div>
                <p className="text-[.58rem] uppercase tracking-[.16em] text-stone-400">
                  Designer
                </p>
                <p className="mt-1 font-medium text-stone-700">
                  <a
                    href={project.designerHref}
                    className="hover:text-[#800020]"
                  >
                    {project.designerName}
                  </a>
                  <span className="mt-0.5 block text-xs text-stone-500">
                    {project.designerRole}
                  </span>
                </p>
              </div>
            </div>

            <p className="mt-3 text-xs text-stone-500">{project.location}</p>

            <div className="mt-auto pt-4">
              <div className="border-t border-stone-100 pt-4">
                <a className="section-link" href={project.href}>
                  View Collaboration
                </a>
              </div>
            </div>
          </article>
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
    </section>
  );
}

/** 07: Collection Attribution. */
export function CollectionAttributionSection() {
  const data = COLLECTION_ATTRIBUTION;

  return (
    <section
      id="collection-attribution"
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="collection-attribution-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="collection-attribution-heading"
          kicker="Credit Where It Is Due"
          title="Collection Attribution"
          description={data.description}
          action={
            <SectionLink href={data.primaryHref}>
              Explore Collections
            </SectionLink>
          }
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {data.features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-2xl border border-stone-200 bg-white p-5"
            >
              <BadgeCheck
                aria-hidden="true"
                className="size-5 text-[#800020]"
              />
              <h3 className="mt-3 font-display text-xl leading-snug">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                {feature.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {data.collaborations.map((collaboration) => (
            <article
              key={collaboration.slug}
              className="flex flex-col rounded-2xl border border-stone-200 bg-white p-6 transition duration-300 hover:border-[#c6a76d] hover:shadow-xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-[#800020]">
                    {collaboration.year}
                  </p>
                  <h3 className="mt-1 font-display text-2xl leading-snug">
                    {collaboration.title}
                  </h3>
                </div>
                <span
                  aria-hidden="true"
                  className={`grid size-12 flex-none place-items-center rounded-2xl bg-gradient-to-br font-display text-base text-white ${collaboration.tone}`}
                >
                  ×
                </span>
              </div>
              <p className="mt-3 text-sm text-stone-500">
                <a
                  href={collaboration.brandHref}
                  className="hover:text-[#800020]"
                >
                  {collaboration.brand}
                </a>{' '}
                ×{' '}
                <a
                  href={collaboration.designerHref}
                  className="hover:text-[#800020]"
                >
                  {collaboration.designer}
                </a>
              </p>
              <p className="mt-3 flex-1 text-sm leading-6 text-stone-600">
                {collaboration.description}
              </p>
            </article>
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

/** 08: Digital Design Passport Services. */
export function DigitalDesignPassportServicesSection() {
  const data = DIGITAL_DESIGN_PASSPORT_SERVICES;
  const passport = data.passport;

  return (
    <section
      id="digital-design-passport-services"
      className="section-space"
      aria-labelledby="digital-design-passport-services-heading"
    >
      <SectionHeading
        headingId="digital-design-passport-services-heading"
        kicker="Proof for Every Piece"
        title="Digital Design Passport Services"
        description={data.description}
        action={
          <SectionLink href={data.primaryHref}>
            Explore Design Passports
          </SectionLink>
        }
      />

      <div className="spotlight-hero mt-10 overflow-hidden rounded-[2rem] p-6 text-white sm:p-10">
        <div className="grid items-start gap-10 lg:grid-cols-[1.02fr_.98fr]">
          <article className="overflow-hidden rounded-[1.75rem] border border-white/12 bg-white/5 p-5 backdrop-blur-sm sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-[.62rem] uppercase tracking-[.18em] text-white/60">
                <Fingerprint aria-hidden="true" className="size-4" />
                {passport.id}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3 py-1 text-[.58rem] font-semibold uppercase tracking-[.14em] text-[#e2c992]">
                <BadgeCheck aria-hidden="true" className="size-3.5" />
                {passport.status}
              </span>
            </div>

            <p className="mt-5 text-[.62rem] font-semibold uppercase tracking-[.16em] text-[#e2c992]">
              {passport.pieceType}
            </p>
            <h3 className="mt-2 font-display text-3xl leading-snug text-white">
              {passport.piece}
            </h3>

            <dl className="mt-6 grid gap-4 border-t border-white/10 pt-5 sm:grid-cols-2">
              <div>
                <dt className="text-[.58rem] uppercase tracking-[.16em] text-white/45">
                  House
                </dt>
                <dd className="mt-1 text-sm text-white/85">
                  {passport.houseName}
                </dd>
              </div>
              <div>
                <dt className="text-[.58rem] uppercase tracking-[.16em] text-white/45">
                  Lead designer
                </dt>
                <dd className="mt-1 text-sm text-white/85">
                  {passport.leadDesignerName}
                </dd>
              </div>
              <div>
                <dt className="text-[.58rem] uppercase tracking-[.16em] text-white/45">
                  Collection
                </dt>
                <dd className="mt-1 text-sm text-white/85">
                  {passport.collectionName}
                </dd>
              </div>
              <div>
                <dt className="text-[.58rem] uppercase tracking-[.16em] text-white/45">
                  Issued
                </dt>
                <dd className="mt-1 text-sm text-white/85">
                  {passport.issued}
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5">
              <a
                className="section-link section-link-on-dark"
                href={passport.verifyHref}
              >
                Verify This Passport
              </a>
              {passport.creationHref ? (
                <a
                  className="section-link section-link-on-dark"
                  href={passport.creationHref}
                >
                  View the Piece
                </a>
              ) : null}
            </div>
          </article>

          <ul className="grid gap-3 sm:grid-cols-2">
            {data.services.map((service) => (
              <li
                key={service.title}
                className="rounded-2xl border border-white/12 bg-white/5 p-4"
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="size-5 text-[#e2c992]"
                />
                <h3 className="mt-3 font-display text-xl leading-snug text-white">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-white/60">
                  {service.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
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
    </section>
  );
}

/** 09: QR Label Integration. */
export function QrLabelIntegrationSection() {
  const data = QR_LABEL_INTEGRATION;

  return (
    <section
      id="qr-label-integration"
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="qr-label-integration-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="qr-label-integration-heading"
          kicker="Verification at a Scan"
          title="QR Label Integration"
          description={data.description}
          action={
            <SectionLink href={data.primaryHref}>
              Explore Design Passports
            </SectionLink>
          }
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {data.features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-2xl border border-stone-200 bg-white p-5"
            >
              <QrCode aria-hidden="true" className="size-5 text-[#800020]" />
              <h3 className="mt-3 font-display text-xl leading-snug">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                {feature.description}
              </p>
            </article>
          ))}
        </div>

        <ol className="mt-6 grid gap-4 md:grid-cols-3">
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

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-xl bg-[#f7f4ef] text-[#800020]">
              <QrCode aria-hidden="true" className="size-5" />
            </span>
            <div>
              <p className="text-[.58rem] uppercase tracking-[.16em] text-stone-400">
                Example passport
              </p>
              <p className="font-display text-lg text-stone-800">
                {data.examplePassportId}
              </p>
            </div>
          </div>
          <a className="section-link" href={data.exampleVerifyHref}>
            Scan to Verify
          </a>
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

/** 10: Brand Plans & Pricing. */
export function BrandPlansPricingSection() {
  const data = BRAND_PLANS_PRICING;

  return (
    <section
      id="brand-plans-pricing"
      className="section-space"
      aria-labelledby="brand-plans-pricing-heading"
    >
      <SectionHeading
        headingId="brand-plans-pricing-heading"
        kicker="Start Free, Grow Into Studio"
        title="Brand Plans & Pricing"
        description={data.description}
        action={
          <SectionLink href={data.primaryHref}>Join as Brand</SectionLink>
        }
      />

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {data.plans.map((plan) => (
          <article
            key={plan.id}
            className={`flex flex-col rounded-[1.5rem] border p-6 ${
              plan.highlighted
                ? 'border-[#c6a76d] bg-white shadow-xl ring-1 ring-[#c6a76d]/40'
                : 'border-stone-200 bg-white'
            }`}
          >
            {plan.highlighted ? (
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#f7f4ef] px-3 py-1 text-[.58rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                Most popular
              </span>
            ) : null}
            <h3 className="mt-3 font-display text-2xl">{plan.name}</h3>
            <p className="mt-1 text-xs uppercase tracking-[.16em] text-stone-400">
              {plan.audience}
            </p>
            <p className="mt-4 font-display text-4xl text-[#800020]">
              {plan.price}
            </p>
            <p className="mt-3 text-sm leading-6 text-stone-600">
              {plan.description}
            </p>
            <ul className="mt-5 flex-1 space-y-2.5">
              {plan.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm leading-6 text-stone-600"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-[#800020]"
                  />
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <a
                className={plan.highlighted ? 'cta-primary' : 'cta-secondary'}
                href={plan.ctaHref}
              >
                {plan.ctaLabel}
              </a>
            </div>
          </article>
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
    </section>
  );
}
