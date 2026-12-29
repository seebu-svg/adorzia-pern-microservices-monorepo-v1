import {
  BadgeCheck,
  CheckCircle2,
} from 'lucide-react';

import {
  DESIGNER_PORTRAIT,
  DESIGNER_PROFILE_CTA,
  EXCLUSIVE_INTERVIEW,
  PREVIOUS_FEATURED_DESIGNERS,
} from '../../../data/designerOfTheMonth';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';

/** 07: Exclusive Interview. */
export function ExclusiveInterviewSection() {
  const interview = EXCLUSIVE_INTERVIEW;

  return (
    <section
      id="exclusive-interview"
      className="section-space"
      aria-labelledby="exclusive-interview-heading"
    >
      <div className="styleathon-panel relative overflow-hidden rounded-[2rem] p-8 text-white sm:p-12 lg:p-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 size-[30rem] rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 left-1/4 size-[26rem] rounded-full bg-[#800020]/25 blur-3xl"
        />

        <div className="relative z-10">
          <SectionHeading
            headingId="exclusive-interview-heading"
            kicker={interview.eyebrow}
            title="Exclusive Interview"
            description={interview.standfirst}
            tone="dark"
            action={
              <SectionLink href="/editorial" tone="dark">
                Explore Editorial
              </SectionLink>
            }
          />

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[.62rem] uppercase tracking-[.16em] text-white/50">
            <span>{interview.interviewer}</span>
            <span>{interview.date}</span>
            <span>{interview.readTime}</span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {interview.topics.map((topic) => (
              <span
                key={topic}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] text-white/65"
              >
                {topic}
              </span>
            ))}
          </div>

          <p className="mt-8 font-display text-3xl leading-snug text-white sm:text-4xl">
            {interview.title}
          </p>

          <blockquote className="mt-6 border-l-2 border-[#c6a76d] pl-5">
            <p className="font-display text-2xl italic leading-snug text-[#e2c992]">
              “{interview.quote}”
            </p>
            <footer className="mt-2 text-[.62rem] uppercase tracking-[.16em] text-white/50">
              {interview.quoteAttribution}
            </footer>
          </blockquote>

          <ol className="mt-10 grid gap-5 lg:grid-cols-2">
            {interview.exchanges.map((exchange, index) => (
              <li
                key={exchange.id}
                className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition duration-300 hover:border-[#c6a76d]/70 hover:bg-white/10"
              >
                <span className="text-[.62rem] font-semibold uppercase tracking-[.18em] text-[#e2c992]">
                  Question {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 font-display text-2xl leading-snug text-white">
                  {exchange.question}
                </h3>
                <p className="mt-3 text-sm leading-7 text-white/70">
                  {exchange.answer}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-8">
            <a className="cta-light" href={interview.editorialHref}>
              {interview.editorialLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** 08: View Designer Profile. */
export function ViewDesignerProfileSection() {
  const cta = DESIGNER_PROFILE_CTA;

  return (
    <section
      id="view-designer-profile"
      className="section-space"
      aria-labelledby="view-designer-profile-heading"
    >
      <div className="spotlight-hero relative overflow-hidden rounded-[2rem] p-8 text-white sm:p-12 lg:p-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 size-[30rem] rounded-full border border-white/10"
        />
        <div aria-hidden="true" className="spotlight-letter">
          A
        </div>

        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <SectionHeading
              headingId="view-designer-profile-heading"
              kicker={cta.eyebrow}
              title="View Designer Profile"
              description={cta.description}
              tone="dark"
            />

            <div className="mt-8 flex flex-wrap gap-3">
              <a className="cta-light" href={cta.profileHref}>
                {cta.profileLabel}
              </a>
              {cta.actions.map((action) => (
                <a key={action.href} className="cta-outline" href={action.href}>
                  {action.label}
                </a>
              ))}
            </div>
          </div>

          <ul className="space-y-3">
            {cta.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 text-sm leading-6 text-white/75 backdrop-blur-sm"
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 size-5 flex-none text-[#e2c992]"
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

/** 09: Previous Featured Designers. */
export function PreviousFeaturedDesignersSection() {
  const designer = DESIGNER_PORTRAIT.designer;

  return (
    <section
      id="previous-featured-designers"
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="previous-featured-designers-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="previous-featured-designers-heading"
          kicker="The Spotlight Archive"
          title="Previous Featured Designers"
          description={`The designers who held the Designer of the Month honour before ${designer.name}: a record of craft recognised month by month.`}
          action={
            <SectionLink href="/spotlight">Back to Spotlight</SectionLink>
          }
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PREVIOUS_FEATURED_DESIGNERS.map((featured) => (
            <article
              key={`${featured.slug}-${featured.month}`}
              className="person-card flex flex-col overflow-hidden rounded-[1.5rem] border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-xl"
            >
              <div
                className={`relative flex h-44 items-end bg-gradient-to-br p-5 ${featured.tone}`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-0 font-display text-8xl leading-none text-white/20"
                >
                  {featured.mark}
                </span>
                <span className="grid size-14 flex-none place-items-center rounded-2xl border border-white/25 bg-black/20 font-display text-lg text-white backdrop-blur-sm">
                  {featured.mark}
                </span>
                <span className="ml-auto rounded-full bg-black/25 px-3 py-1 text-[.58rem] font-semibold uppercase tracking-[.14em] text-white backdrop-blur-sm">
                  {featured.month} {featured.year}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="flex items-center gap-1.5 font-display text-2xl">
                  <a
                    href={featured.href}
                    className="truncate hover:text-[#800020]"
                  >
                    {featured.name}
                  </a>
                  {featured.verified ? (
                    <BadgeCheck
                      aria-hidden="true"
                      className="size-4 shrink-0 fill-[#800020] text-white"
                    />
                  ) : null}
                </h3>
                <p className="mt-1 text-sm text-stone-500">
                  {featured.specialisation} · {featured.city},{' '}
                  {featured.country}
                </p>
                <p className="mt-3 text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                  Spotlighted collection · {featured.collectionName}
                </p>
                <p className="mt-3 flex-1 text-sm leading-6 text-stone-600">
                  {featured.citation}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-4">
                  <a className="section-link" href={featured.collectionHref}>
                    View Collection
                  </a>
                  <a className="section-link" href={featured.href}>
                    View Profile
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
