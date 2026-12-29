import {
  Award,
  BadgeCheck,
  CheckCircle2,
  Fingerprint,
  FolderOpen,
  Gift,
  IdCard,
  Palette,
  Trophy,
  Wallet,
  type LucideIcon,
} from 'lucide-react';

import {
  DESIGNER_BENEFITS,
  DESIGNER_LANDING_HERO,
  FREE_PROFESSIONAL_IDENTITY,
  PERMANENT_CREATIVE_PROFILE,
  PORTFOLIO_SHOWCASE,
  type DesignerBenefitKey,
} from '../../../data/designerLanding';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';

const BENEFIT_ICONS: Record<DesignerBenefitKey, LucideIcon> = {
  identity: Gift,
  profile: IdCard,
  portfolio: FolderOpen,
  credits: BadgeCheck,
  passport: Fingerprint,
  stylebox: Palette,
  opportunities: Wallet,
  styleathon: Trophy,
  awards: Award,
};

/** 01: Hero Section. */
export function DesignerLandingHeroSection() {
  const hero = DESIGNER_LANDING_HERO;
  const preview = hero.preview;

  return (
    <section
      id="designer-hero"
      className="designers-hero hero-secondary hero-panel relative overflow-hidden rounded-[2rem] p-4 text-white sm:p-5 lg:p-6"
      aria-labelledby="designer-hero-heading"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 z-0 border border-[#e2c992]/15"
      />

      <div className="relative z-10 grid h-full items-center gap-4 lg:grid-cols-[1.15fr_.85fr] lg:gap-5">
        <div>
          <p className="eyebrow hero-kicker hero-kicker-gold">
            {hero.eyebrow}
          </p>
          <h1
            id="designer-hero-heading"
            className="editorial-heading mt-1.5 max-w-2xl text-2xl leading-[1.05] sm:text-3xl"
          >
            {hero.title}
          </h1>
          <p className="mt-1.5 max-w-xl line-clamp-2 text-xs leading-5 text-white/70 sm:text-sm sm:leading-6">
            {hero.description}
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            <a className="cta-light" href={hero.primaryHref}>
              {hero.primaryLabel}
            </a>
            <a className="cta-outline" href={hero.secondaryHref}>
              {hero.secondaryLabel}
            </a>
          </div>
          <p className="mt-2 hidden text-xs text-white/55 xl:block">
            {hero.note}
          </p>

          <dl className="mt-3 hidden grid-cols-4 gap-3 border-t border-white/10 pt-2 sm:grid">
            {hero.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-[.58rem] uppercase tracking-[.16em] text-white/50">
                  {stat.label}
                </dt>
                <dd className="mt-0.5 font-display text-xl text-[#e2c992]">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <article className="hidden overflow-hidden rounded-[1.75rem] border border-white/15 bg-white/5 p-2 backdrop-blur-sm transition duration-300 hover:border-[#c6a76d]/70 hover:bg-white/[0.07] lg:block">
          <div
            className={`portrait-art portrait-art-hero relative overflow-hidden rounded-[1.35rem] bg-gradient-to-br ${preview.tone}`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 z-[1] border border-white/15"
            />
            <span className="portrait-initials">{preview.mark}</span>
            <span className="portrait-index">
              {preview.specialisation} · Since {preview.joinedYear}
            </span>
            {preview.verified ? (
              <span className="absolute right-4 top-4 z-[2] inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] text-white backdrop-blur-sm">
                <BadgeCheck aria-hidden="true" className="size-3.5" />
                Verified Designer
              </span>
            ) : null}
          </div>

          <div className="px-2 pb-1 pt-2">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-lg text-white">
                  <a
                    href={preview.href}
                    className="transition hover:text-[#e2c992]"
                  >
                    {preview.name}
                  </a>
                </h2>
                <p className="mt-0.5 text-xs text-white/60">
                  {preview.specialisation} · {preview.city}, {preview.country}
                </p>
              </div>
            </div>

            <p className="mt-1 line-clamp-1 text-xs text-white/65">
              {preview.tagline}
            </p>

            <dl className="mt-2 grid grid-cols-4 gap-2 border-t border-white/10 pt-2">
              <div>
                <dt className="text-[.52rem] uppercase tracking-[.12em] text-white/50">
                  Portfolio pieces
                </dt>
                <dd className="mt-0.5 font-display text-lg text-[#e2c992]">
                  {preview.portfolioCount}
                </dd>
              </div>
              <div>
                <dt className="text-[.52rem] uppercase tracking-[.12em] text-white/50">
                  Collections
                </dt>
                <dd className="mt-0.5 font-display text-lg text-[#e2c992]">
                  {preview.publishedCollections}
                </dd>
              </div>
              <div>
                <dt className="text-[.52rem] uppercase tracking-[.12em] text-white/50">
                  Verified credits
                </dt>
                <dd className="mt-0.5 font-display text-lg text-[#e2c992]">
                  {preview.creditCount}
                </dd>
              </div>
              <div>
                <dt className="text-[.52rem] uppercase tracking-[.12em] text-white/50">
                  Design passports
                </dt>
                <dd className="mt-0.5 font-display text-lg text-[#e2c992]">
                  {preview.passportCount}
                </dd>
              </div>
            </dl>

            <a
              href={preview.collectionHref}
              className="section-link section-link-on-dark mt-1.5"
            >
              Spotlight collection · {preview.collectionName}
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}

/** 02: Designer Benefits. */
export function DesignerBenefitsSection() {
  return (
    <section
      id="designer-benefits"
      className="section-space"
      aria-labelledby="designer-benefits-heading"
    >
      <SectionHeading
        headingId="designer-benefits-heading"
        kicker="What You Get"
        title="Designer Benefits"
        description="Everything that comes with an Adorzia designer identity, from a free professional presence to paid work and industry recognition."
        action={<SectionLink href="/designers">Explore Designers</SectionLink>}
      />

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {DESIGNER_BENEFITS.map((benefit) => {
          const Icon = BENEFIT_ICONS[benefit.key];
          return (
            <a
              key={benefit.key}
              href={benefit.href}
              className="group flex flex-col rounded-2xl border border-stone-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-xl"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[.18em] text-stone-400">
                  {benefit.number}
                </span>
                <span className="grid size-10 place-items-center rounded-xl bg-[#f7f4ef] text-[#800020]">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
              </div>
              <h3 className="mt-5 font-display text-2xl leading-snug">
                {benefit.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-stone-600">
                {benefit.description}
              </p>
              <span className="section-link mt-5">Learn More</span>
            </a>
          );
        })}
      </div>
    </section>
  );
}

/** 03: Free Professional Identity. */
export function FreeProfessionalIdentitySection() {
  const data = FREE_PROFESSIONAL_IDENTITY;

  return (
    <section
      id="free-professional-identity"
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="free-professional-identity-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="free-professional-identity-heading"
          kicker="Start Free"
          title="Free Professional Identity"
          description={data.description}
          action={
            <SectionLink href={data.primaryHref}>Join as Designer</SectionLink>
          }
        />

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.02fr_.98fr]">
          <div>
            <dl className="grid grid-cols-2 gap-4">
              {data.highlights.map((highlight) => (
                <div
                  key={highlight.label}
                  className="rounded-2xl border border-stone-200 bg-white p-5"
                >
                  <dt className="text-[.62rem] uppercase tracking-[.18em] text-stone-400">
                    {highlight.label}
                  </dt>
                  <dd className="mt-1 font-display text-2xl leading-snug text-[#800020]">
                    {highlight.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-sm leading-6 text-stone-600">{data.note}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a className="cta-primary" href={data.primaryHref}>
                {data.primaryLabel}
              </a>
              <a className="cta-secondary" href={data.secondaryHref}>
                {data.secondaryLabel}
              </a>
            </div>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2">
            {data.benefits.map((benefit) => (
              <li
                key={benefit.title}
                className="rounded-2xl border border-stone-200 bg-white p-5"
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="size-5 text-[#800020]"
                />
                <h3 className="mt-3 font-display text-xl leading-snug">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  {benefit.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** 04: Permanent Creative Profile. */
export function PermanentCreativeProfileSection() {
  const data = PERMANENT_CREATIVE_PROFILE;

  return (
    <section
      id="permanent-creative-profile"
      className="section-space"
      aria-labelledby="permanent-creative-profile-heading"
    >
      <SectionHeading
        headingId="permanent-creative-profile-heading"
        kicker="Your Name, On Record"
        title="Permanent Creative Profile"
        description={data.description}
        action={
          <SectionLink href={data.primaryHref}>
            Explore Designer Profiles
          </SectionLink>
        }
      />

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {data.features.map((feature, index) => (
          <article
            key={feature.title}
            className="rounded-2xl border border-stone-200 bg-[#f8f5ef] p-5"
          >
            <span className="text-xs uppercase tracking-[.18em] text-stone-400">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="mt-3 font-display text-xl leading-snug">
              {feature.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              {feature.description}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {data.profiles.map((profile) => (
          <article
            key={profile.slug}
            className="person-card flex flex-col overflow-hidden rounded-[1.5rem] border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-xl"
          >
            <div
              className={`relative flex h-36 items-end bg-gradient-to-br p-5 ${profile.tone}`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-0 font-display text-8xl leading-none text-white/20"
              >
                {profile.mark}
              </span>
              <span className="grid size-14 flex-none place-items-center rounded-2xl border border-white/25 bg-black/20 font-display text-lg text-white backdrop-blur-sm">
                {profile.mark}
              </span>
              <span className="ml-auto rounded-full bg-black/25 px-3 py-1 text-[.58rem] font-semibold uppercase tracking-[.14em] text-white backdrop-blur-sm">
                Since {profile.joinedYear}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <h3 className="flex items-center gap-1.5 font-display text-2xl">
                <a
                  href={profile.href}
                  className="truncate hover:text-[#800020]"
                >
                  {profile.name}
                </a>
                {profile.verified ? (
                  <BadgeCheck
                    aria-hidden="true"
                    className="size-4 shrink-0 fill-[#800020] text-white"
                  />
                ) : null}
              </h3>
              <p className="mt-1 text-sm text-stone-500">
                {profile.specialisation} · {profile.place}
              </p>
              <p className="mt-3 flex-1 text-sm leading-6 text-stone-600">
                {profile.tagline}
              </p>
              <p className="mt-4 text-xs text-stone-500">
                {profile.collections}{' '}
                {profile.collections === 1 ? 'collection' : 'collections'} ·{' '}
                {profile.followers} followers
              </p>
              <div className="mt-4 border-t border-stone-100 pt-4">
                <a className="section-link" href={profile.href}>
                  View Profile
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

/** 05: Portfolio Showcase. */
export function PortfolioShowcaseSection() {
  const data = PORTFOLIO_SHOWCASE;

  return (
    <section
      id="portfolio-showcase"
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="portfolio-showcase-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="portfolio-showcase-heading"
          kicker="The Work, Front and Centre"
          title="Portfolio Showcase"
          description={data.description}
          action={
            <SectionLink href={data.primaryHref}>
              Explore Collections
            </SectionLink>
          }
        />

        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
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

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {data.pieces.map((piece, index) => (
            <a
              key={piece.slug}
              href={piece.href}
              className="collection-card group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-xl"
            >
              <div
                className={`collection-art relative bg-gradient-to-br ${piece.tone}`}
              >
                <span className="collection-shape" />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 grid place-items-center font-display text-5xl text-white/65"
                >
                  {piece.mark}
                </span>
                {piece.verified ? (
                  <span className="absolute left-4 top-4 z-[2] inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3 py-1 text-[.58rem] uppercase tracking-[.14em] text-white backdrop-blur-sm">
                    <BadgeCheck aria-hidden="true" className="size-3.5" />
                    Verified
                  </span>
                ) : null}
                <span className="collection-number">
                  {String(index + 1).padStart(2, '0')} /{' '}
                  {String(data.pieces.length).padStart(2, '0')}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-[#800020]">
                  {piece.type}
                </p>
                <h3 className="mt-2 font-display text-2xl leading-snug">
                  {piece.name}
                </h3>
                <p className="mt-1 text-sm text-stone-500">
                  By {piece.designerName} · {piece.collectionName}
                </p>
                <p className="mt-3 text-sm leading-6 text-stone-600">
                  {piece.description}
                </p>
                <p className="mt-3 text-xs text-stone-500">{piece.materials}</p>
                <p className="mt-1 text-xs text-stone-500">
                  {piece.edition} · {piece.season}
                </p>

                <div className="mt-auto pt-4">
                  <div className="flex items-center justify-between gap-3 border-t border-stone-100 pt-4">
                    <span className="text-[.58rem] uppercase tracking-[.14em] text-stone-400">
                      {piece.passportId}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[.64rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                      View Piece
                    </span>
                  </div>
                </div>
              </div>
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
