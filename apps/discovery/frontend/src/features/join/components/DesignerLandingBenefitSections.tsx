import {
  BadgeCheck,
  CheckCircle2,
  Clock3,
  Fingerprint,
  MapPin,
  Palette,
  ShieldCheck,
  Wallet,
} from 'lucide-react';

import {
  DIGITAL_DESIGN_PASSPORT,
  PAID_COLLABORATION_OPPORTUNITIES,
  STYLEATHON_PARTICIPATION,
  STYLEBOX_INTRO,
  VERIFIED_DESIGN_CREDITS,
} from '../../../data/designerLanding';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';

function challengeStatusClass(status: string) {
  if (status === 'Open') {
    return 'bg-[#800020] text-white';
  }
  if (status === 'Judging') {
    return 'bg-[#c6a76d] text-[#1c1c1c]';
  }
  return 'border border-stone-300 text-stone-600';
}

/** 06: Verified Design Credits. */
export function VerifiedDesignCreditsSection() {
  const data = VERIFIED_DESIGN_CREDITS;

  return (
    <section
      id="verified-design-credits"
      className="section-space"
      aria-labelledby="verified-design-credits-heading"
    >
      <SectionHeading
        headingId="verified-design-credits-heading"
        kicker="Attribution You Can Prove"
        title="Verified Design Credits"
        description={data.description}
        action={
          <SectionLink href={data.primaryHref}>Verify a Design</SectionLink>
        }
      />

      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {data.checks.map((check) => (
          <li
            key={check}
            className="flex items-start gap-2.5 rounded-2xl border border-stone-200 bg-[#f8f5ef] px-4 py-3 text-sm leading-6 text-stone-600"
          >
            <ShieldCheck
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-[#800020]"
            />
            {check}
          </li>
        ))}
      </ul>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {data.credits.map((credit) => (
          <article
            key={credit.id}
            className="flex flex-col rounded-2xl border border-stone-200 bg-white p-6 transition duration-300 hover:border-[#c6a76d] hover:shadow-xl"
          >
            <div className="flex items-start gap-4">
              <span
                className={`grid size-14 flex-none place-items-center rounded-2xl bg-gradient-to-br font-display text-xl text-white ${credit.designerTone}`}
              >
                {credit.designerMark}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-2xl leading-snug">
                  {credit.title}
                </h3>
                <p className="mt-1 text-sm text-stone-500">
                  {credit.role} · {credit.brand} · {credit.year}
                </p>
              </div>
              <span
                className={`inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-[.58rem] font-semibold uppercase tracking-[.14em] ${
                  credit.verified
                    ? 'bg-[#f7f4ef] text-[#800020]'
                    : 'bg-stone-100 text-stone-500'
                }`}
              >
                <BadgeCheck aria-hidden="true" className="size-3.5" />
                {credit.verified ? 'Verified' : 'In review'}
              </span>
            </div>

            <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-stone-100 pt-4">
              <div>
                <dt className="text-[.58rem] uppercase tracking-[.16em] text-stone-400">
                  Designer
                </dt>
                <dd className="mt-1 flex items-center gap-1.5 text-sm font-medium text-stone-700">
                  <a
                    href={credit.designerHref}
                    className="hover:text-[#800020]"
                  >
                    {credit.designerName}
                  </a>
                  {credit.verified ? (
                    <BadgeCheck
                      aria-hidden="true"
                      className="size-4 shrink-0 fill-[#800020] text-white"
                    />
                  ) : null}
                </dd>
              </div>
              <div>
                <dt className="text-[.58rem] uppercase tracking-[.16em] text-stone-400">
                  Design passport
                </dt>
                <dd className="mt-1 text-sm text-stone-700">
                  {credit.passportId}
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-stone-100 pt-4">
              <a className="section-link" href={credit.passportHref}>
                View Passport
              </a>
              <a
                className="text-[.68rem] font-semibold uppercase tracking-[.14em] text-stone-500 transition hover:text-[#800020]"
                href={credit.verifyHref}
              >
                Verify Credit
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

/** 07: Digital Design Passport. */
export function DigitalDesignPassportSection() {
  const data = DIGITAL_DESIGN_PASSPORT;
  const passport = data.passport;

  return (
    <section
      id="digital-design-passport"
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="digital-design-passport-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="digital-design-passport-heading"
          kicker="The Adorzia Standard"
          title="Digital Design Passport"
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

              <div
                className={`relative mt-5 flex h-44 items-end overflow-hidden rounded-2xl bg-gradient-to-br p-5 ${passport.tone}`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 grid place-items-center font-display text-7xl text-white/20"
                >
                  {passport.mark}
                </span>
                <span className="grid size-14 place-items-center rounded-2xl border border-white/25 bg-black/20 font-display text-xl text-white backdrop-blur-sm">
                  {passport.mark}
                </span>
                <span className="ml-auto rounded-full bg-black/30 px-3 py-1 text-[.58rem] font-semibold uppercase tracking-[.14em] text-white backdrop-blur-sm">
                  {passport.edition}
                </span>
              </div>

              <p className="mt-5 text-[.62rem] font-semibold uppercase tracking-[.16em] text-[#e2c992]">
                {passport.pieceType}
              </p>
              <h3 className="mt-2 font-display text-3xl leading-snug text-white">
                {passport.piece}
              </h3>
              <p className="mt-3 text-sm leading-7 text-white/65">
                {passport.description}
              </p>

              <dl className="mt-6 grid gap-4 border-t border-white/10 pt-5 sm:grid-cols-2">
                <div>
                  <dt className="text-[.58rem] uppercase tracking-[.16em] text-white/45">
                    House
                  </dt>
                  <dd className="mt-1 text-sm text-white/85">
                    <a
                      href={passport.houseHref}
                      className="transition hover:text-[#e2c992]"
                    >
                      {passport.houseName}
                    </a>
                    <span className="mt-0.5 block text-xs text-white/50">
                      {passport.housePlace}
                    </span>
                  </dd>
                </div>
                <div>
                  <dt className="text-[.58rem] uppercase tracking-[.16em] text-white/45">
                    Lead designer
                  </dt>
                  <dd className="mt-1 text-sm text-white/85">
                    <a
                      href={passport.leadDesignerHref}
                      className="transition hover:text-[#e2c992]"
                    >
                      {passport.leadDesignerName}
                    </a>
                    <span className="mt-0.5 block text-xs text-white/50">
                      {passport.leadDesignerRole}
                    </span>
                  </dd>
                </div>
                <div>
                  <dt className="text-[.58rem] uppercase tracking-[.16em] text-white/45">
                    Collection
                  </dt>
                  <dd className="mt-1 text-sm text-white/85">
                    {passport.collectionHref ? (
                      <a
                        href={passport.collectionHref}
                        className="transition hover:text-[#e2c992]"
                      >
                        {passport.collectionName}
                      </a>
                    ) : (
                      passport.collectionName
                    )}
                    <span className="mt-0.5 block text-xs text-white/50">
                      {passport.collectionSeason} ·{' '}
                      {passport.collectionCategory}
                    </span>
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
                <div className="sm:col-span-2">
                  <dt className="text-[.58rem] uppercase tracking-[.16em] text-white/45">
                    Ledger
                  </dt>
                  <dd className="mt-1 break-all font-mono text-xs text-white/70">
                    {passport.ledger}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-[.58rem] uppercase tracking-[.16em] text-white/45">
                    Holder
                  </dt>
                  <dd className="mt-1 text-sm text-white/85">
                    {passport.holder}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 border-t border-white/10 pt-5">
                <p className="text-[.58rem] uppercase tracking-[.16em] text-white/45">
                  Materials
                </p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {passport.materialNames.map((material) => (
                    <li
                      key={material}
                      className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/75"
                    >
                      {material}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs text-white/50">
                  {passport.techniqueCount}{' '}
                  {passport.techniqueCount === 1 ? 'technique' : 'techniques'}{' '}
                  documented on this passport
                </p>
              </div>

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

            <div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {data.features.map((feature) => (
                  <li
                    key={feature.title}
                    className="rounded-2xl border border-white/12 bg-white/5 p-4"
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      className="size-5 text-[#e2c992]"
                    />
                    <h3 className="mt-3 font-display text-xl leading-snug text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-white/60">
                      {feature.description}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-2xl border border-white/12 bg-white/5 p-5">
                <p className="eyebrow text-[#e2c992]">Verification checks</p>
                <ul className="mt-3 space-y-2.5">
                  {passport.checks.map((check) => (
                    <li
                      key={check}
                      className="flex items-start gap-2.5 text-sm leading-6 text-white/70"
                    >
                      <ShieldCheck
                        aria-hidden="true"
                        className="mt-0.5 size-4 shrink-0 text-[#e2c992]"
                      />
                      {check}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 rounded-2xl border border-white/12 bg-white/5 p-5">
                <p className="eyebrow text-[#e2c992]">Attribution history</p>
                <ol className="mt-4 space-y-4">
                  {passport.history.map((event) => (
                    <li
                      key={`${event.stage}-${event.date}`}
                      className="border-l border-white/15 pl-4"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-black/30 px-2.5 py-0.5 text-[.56rem] font-semibold uppercase tracking-[.14em] text-[#e2c992]">
                          {event.stage}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[.62rem] text-white/45">
                          <Clock3 aria-hidden="true" className="size-3" />
                          {event.date}
                        </span>
                      </div>
                      <h4 className="mt-2 font-display text-lg text-white">
                        {event.title}
                      </h4>
                      <p className="mt-1 text-xs leading-5 text-white/55">
                        {event.description}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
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
      </div>
    </section>
  );
}

/** 08: Introduction to StyleBoxes. */
export function StyleBoxIntroSection() {
  const data = STYLEBOX_INTRO;

  return (
    <section
      id="stylebox-intro"
      className="section-space"
      aria-labelledby="stylebox-intro-heading"
    >
      <SectionHeading
        headingId="stylebox-intro-heading"
        kicker="Curated Creative Direction"
        title="Introduction to StyleBoxes"
        description={data.description}
        action={
          <SectionLink href={data.primaryHref}>Explore StyleBoxes</SectionLink>
        }
      />

      <div className="mt-8 rounded-[1.75rem] border border-stone-200 bg-[#f8f5ef] p-6 sm:p-8">
        <p className="eyebrow flex items-center gap-2 text-[#800020]">
          <Palette aria-hidden="true" className="size-4" />
          What is a StyleBox?
        </p>
        <p className="mt-3 max-w-3xl font-display text-2xl leading-snug text-stone-800 sm:text-3xl">
          {data.definition}
        </p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {data.items.map((item) => (
          <article
            key={item.number}
            className="rounded-2xl border border-stone-200 bg-white p-5"
          >
            <span className="text-xs uppercase tracking-[.18em] text-stone-400">
              {item.number}
            </span>
            <h3 className="mt-3 font-display text-xl leading-snug">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              {item.description}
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

/** 09: Paid Collaboration Opportunities. */
export function PaidCollaborationOpportunitiesSection() {
  const data = PAID_COLLABORATION_OPPORTUNITIES;

  return (
    <section
      id="paid-collaboration-opportunities"
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="paid-collaboration-opportunities-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="paid-collaboration-opportunities-heading"
          kicker="Get Paid for Your Craft"
          title="Paid Collaboration Opportunities"
          description={data.description}
          action={
            <SectionLink href={data.primaryHref}>
              Browse All Opportunities
            </SectionLink>
          }
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.types.map((summary) => (
            <a
              key={summary.type}
              href={summary.href}
              className="group flex flex-col rounded-2xl border border-stone-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-xl"
            >
              <div className="flex items-center justify-between gap-3">
                <Wallet aria-hidden="true" className="size-5 text-[#800020]" />
                <span className="rounded-full bg-[#f7f4ef] px-2.5 py-1 text-[.58rem] font-semibold uppercase tracking-[.14em] text-stone-500">
                  {summary.count} open
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl leading-snug">
                {summary.type}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-stone-600">
                {summary.description}
              </p>
              <span className="section-link mt-4">
                View {summary.type}
              </span>
            </a>
          ))}
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {data.opportunities.map((opportunity) => (
            <article
              key={opportunity.slug}
              className="flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition duration-300 hover:border-[#c6a76d] hover:shadow-xl"
            >
              <div
                className={`relative flex items-center gap-3 bg-gradient-to-br px-5 py-4 ${opportunity.tone}`}
              >
                <span className="grid size-11 flex-none place-items-center rounded-xl border border-white/25 bg-black/20 font-display text-lg text-white backdrop-blur-sm">
                  {opportunity.mark}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[.58rem] uppercase tracking-[.16em] text-white/70">
                    {opportunity.type}
                  </p>
                  <p className="truncate text-sm font-medium text-white">
                    {opportunity.organisation}
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-black/25 px-3 py-1 text-[.58rem] font-semibold uppercase tracking-[.14em] text-white backdrop-blur-sm">
                  {opportunity.verified ? (
                    <BadgeCheck aria-hidden="true" className="size-3.5" />
                  ) : null}
                  {opportunity.status}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-2xl leading-snug">
                  <a href={opportunity.href} className="hover:text-[#800020]">
                    {opportunity.title}
                  </a>
                </h3>
                <p className="mt-1 text-sm text-stone-500">
                  <a
                    href={opportunity.organisationHref}
                    className="hover:text-[#800020]"
                  >
                    {opportunity.organisation}
                  </a>
                </p>
                <p className="mt-3 text-sm leading-6 text-stone-600">
                  {opportunity.description}
                </p>

                <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-stone-100 pt-4 text-sm">
                  <div>
                    <dt className="text-[.58rem] uppercase tracking-[.16em] text-stone-400">
                      Compensation
                    </dt>
                    <dd className="mt-1 font-medium text-stone-700">
                      {opportunity.compensation}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[.58rem] uppercase tracking-[.16em] text-stone-400">
                      Commitment
                    </dt>
                    <dd className="mt-1 font-medium text-stone-700">
                      {opportunity.commitment}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[.58rem] uppercase tracking-[.16em] text-stone-400">
                      Location
                    </dt>
                    <dd className="mt-1 inline-flex items-center gap-1.5 text-stone-600">
                      <MapPin aria-hidden="true" className="size-3.5" />
                      {opportunity.location} · {opportunity.workMode}
                      {opportunity.remote ? ' · Remote' : ''}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[.58rem] uppercase tracking-[.16em] text-stone-400">
                      Closes
                    </dt>
                    <dd className="mt-1 text-stone-600">
                      {opportunity.closes}
                    </dd>
                  </div>
                </dl>

                <div className="mt-auto pt-5">
                  <div className="border-t border-stone-100 pt-4">
                    <a className="section-link" href={opportunity.href}>
                      View Opportunity
                    </a>
                  </div>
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
      </div>
    </section>
  );
}

/** 10: Styleathon Participation. */
export function StyleathonParticipationSection() {
  const data = STYLEATHON_PARTICIPATION;

  return (
    <section
      id="styleathon-participation"
      className="section-space"
      aria-labelledby="styleathon-participation-heading"
    >
      <SectionHeading
        headingId="styleathon-participation-heading"
        kicker="Enter the Arena"
        title="Styleathon Participation"
        description={data.description}
        action={
          <SectionLink href={data.secondaryHref}>
            View Styleathon Showcase
          </SectionLink>
        }
      />

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {data.challenges.map((challenge) => (
          <article
            key={challenge.id}
            className="flex flex-col rounded-2xl border border-stone-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-xl"
          >
            <div className="flex items-center justify-between gap-3">
              <span
                className={`rounded-full px-3 py-1 text-[.58rem] font-semibold uppercase tracking-[.14em] ${challengeStatusClass(challenge.status)}`}
              >
                {challenge.status}
              </span>
            </div>
            <p className="mt-4 text-[.62rem] font-semibold uppercase tracking-[.16em] text-[#800020]">
              {challenge.theme}
            </p>
            <h3 className="mt-2 font-display text-2xl leading-snug">
              {challenge.title}
            </h3>
            <p className="mt-3 flex-1 text-sm leading-6 text-stone-600">
              {challenge.summary}
            </p>

            <dl className="mt-5 grid gap-2 border-t border-stone-100 pt-4 text-sm">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-stone-500">Deadline</dt>
                <dd className="text-right font-medium text-stone-700">
                  {challenge.deadline}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-stone-500">Prize</dt>
                <dd className="text-right font-medium text-stone-700">
                  {challenge.prize}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-stone-500">Entries</dt>
                <dd className="text-right font-medium text-stone-700">
                  {challenge.entries}
                </dd>
              </div>
            </dl>

            <div className="mt-5 border-t border-stone-100 pt-4">
              <a className="section-link" href={challenge.href}>
                View Challenge
              </a>
            </div>
          </article>
        ))}
      </div>

      <ol className="mt-6 grid gap-4 md:grid-cols-3">
        {data.steps.map((step) => (
          <li
            key={step.number}
            className="rounded-2xl border border-stone-200 bg-[#f8f5ef] p-5"
          >
            <span className="text-xs uppercase tracking-[.18em] text-stone-400">
              {step.number}
            </span>
            <h3 className="mt-3 font-display text-xl leading-snug">
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              {step.description}
            </p>
          </li>
        ))}
      </ol>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {data.highlights.map((highlight) => (
          <li
            key={highlight}
            className="flex items-start gap-2.5 rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm leading-6 text-stone-600"
          >
            <CheckCircle2
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-[#800020]"
            />
            {highlight}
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
