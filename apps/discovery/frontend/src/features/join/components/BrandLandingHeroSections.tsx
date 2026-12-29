import {
  BadgeCheck,
  Box,
  CheckCircle2,
  ClipboardList,
  Compass,
  CreditCard,
  Fingerprint,
  QrCode,
  UserPlus,
  type LucideIcon,
} from 'lucide-react';

import {
  BRAND_BENEFITS,
  BRAND_LANDING_HERO,
  COMMERCIAL_STYLEBOXES,
  DESIGNER_DISCOVERY,
  TALENT_RECRUITMENT,
  type BrandBenefitKey,
} from '../../../data/brandLanding';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';

const BENEFIT_ICONS: Record<BrandBenefitKey, LucideIcon> = {
  discovery: Compass,
  talent: UserPlus,
  stylebox: Box,
  projects: ClipboardList,
  attribution: BadgeCheck,
  passport: Fingerprint,
  qr: QrCode,
  plans: CreditCard,
};

/** 01: Hero Section. */
export function BrandLandingHeroSection() {
  const hero = BRAND_LANDING_HERO;
  const preview = hero.preview;

  return (
    <section
      id="brand-hero"
      className="designers-hero hero-secondary hero-panel relative overflow-hidden rounded-[2rem] p-4 text-white sm:p-5 lg:p-6"
      aria-labelledby="brand-hero-heading"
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
            id="brand-hero-heading"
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
              {preview.category} · Since {preview.foundedYear}
            </span>
            {preview.verified ? (
              <span className="absolute right-4 top-4 z-[2] inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] text-white backdrop-blur-sm">
                <BadgeCheck aria-hidden="true" className="size-3.5" />
                Verified Brand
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
                  {preview.category} · {preview.city}, {preview.country}
                </p>
              </div>
            </div>

            <p className="mt-1 line-clamp-1 text-xs text-white/65">
              {preview.tagline}
            </p>

            <dl className="mt-2 grid grid-cols-4 gap-2 border-t border-white/10 pt-2">
              <div>
                <dt className="text-[.52rem] uppercase tracking-[.12em] text-white/50">
                  Collections
                </dt>
                <dd className="mt-0.5 font-display text-lg text-[#e2c992]">
                  {preview.collections}
                </dd>
              </div>
              <div>
                <dt className="text-[.52rem] uppercase tracking-[.12em] text-white/50">
                  Collaborators
                </dt>
                <dd className="mt-0.5 font-display text-lg text-[#e2c992]">
                  {preview.collaborators}
                </dd>
              </div>
              <div>
                <dt className="text-[.52rem] uppercase tracking-[.12em] text-white/50">
                  Followers
                </dt>
                <dd className="mt-0.5 font-display text-lg text-[#e2c992]">
                  {preview.followers}
                </dd>
              </div>
              <div>
                <dt className="text-[.52rem] uppercase tracking-[.12em] text-white/50">
                  Founded
                </dt>
                <dd className="mt-0.5 font-display text-lg text-[#e2c992]">
                  {preview.foundedYear}
                </dd>
              </div>
            </dl>

            {preview.seekingFor ? (
              <p className="mt-1 line-clamp-1 text-[.62rem] text-white/55">
                Seeking · {preview.seekingFor}
              </p>
            ) : null}

            <a
              href={preview.collectionHref}
              className="section-link section-link-on-dark mt-1.5"
            >
              Latest collection · {preview.collectionName}
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}

/** 02: Brand Benefits. */
export function BrandBenefitsSection() {
  return (
    <section
      id="brand-benefits"
      className="section-space"
      aria-labelledby="brand-benefits-heading"
    >
      <SectionHeading
        headingId="brand-benefits-heading"
        kicker="What Your House Gets"
        title="Brand Benefits"
        description="Everything that comes with an Adorzia brand identity, from designer discovery to attribution, passports and QR-ready verification."
        action={<SectionLink href="/brands">Explore Brands</SectionLink>}
      />

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {BRAND_BENEFITS.map((benefit) => {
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

/** 03: Designer Discovery. */
export function DesignerDiscoverySection() {
  const data = DESIGNER_DISCOVERY;

  return (
    <section
      id="designer-discovery"
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="designer-discovery-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="designer-discovery-heading"
          kicker="Find Your Designers"
          title="Designer Discovery"
          description={data.description}
          action={
            <SectionLink href={data.primaryHref}>Browse Designers</SectionLink>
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

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {data.designers.map((designer) => (
            <article
              key={designer.slug}
              className="person-card flex flex-col overflow-hidden rounded-[1.5rem] border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-xl"
            >
              <div
                className={`relative flex h-32 items-end bg-gradient-to-br p-4 ${designer.tone}`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-0 font-display text-7xl leading-none text-white/20"
                >
                  {designer.mark}
                </span>
                <span className="grid size-12 flex-none place-items-center rounded-2xl border border-white/25 bg-black/20 font-display text-base text-white backdrop-blur-sm">
                  {designer.mark}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="flex items-center gap-1.5 font-display text-xl">
                  <a
                    href={designer.href}
                    className="truncate hover:text-[#800020]"
                  >
                    {designer.name}
                  </a>
                  {designer.verified ? (
                    <BadgeCheck
                      aria-hidden="true"
                      className="size-4 shrink-0 fill-[#800020] text-white"
                    />
                  ) : null}
                </h3>
                <p className="mt-1 text-xs text-stone-500">
                  {designer.specialisation} · {designer.place}
                </p>
                <p className="mt-2 flex-1 text-sm leading-6 text-stone-600">
                  {designer.tagline}
                </p>
                <p className="mt-3 text-xs text-stone-500">
                  {designer.collections}{' '}
                  {designer.collections === 1 ? 'collection' : 'collections'}
                </p>
                <div className="mt-4 border-t border-stone-100 pt-4">
                  <a className="section-link" href={designer.href}>
                    View Profile
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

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
      </div>
    </section>
  );
}

/** 04: Talent Recruitment. */
export function TalentRecruitmentSection() {
  const data = TALENT_RECRUITMENT;

  return (
    <section
      id="talent-recruitment"
      className="section-space"
      aria-labelledby="talent-recruitment-heading"
    >
      <SectionHeading
        headingId="talent-recruitment-heading"
        kicker="Hire the Right Voice"
        title="Talent Recruitment"
        description={data.description}
        action={
          <SectionLink href={data.primaryHref}>Browse All Brands</SectionLink>
        }
      />

      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {data.brands.map((brand) => (
          <article
            key={brand.slug}
            className="flex flex-col rounded-2xl border border-stone-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-xl"
          >
            <div className="flex items-start gap-3">
              <span
                className={`grid size-12 flex-none place-items-center rounded-2xl bg-gradient-to-br font-display text-lg text-white ${brand.tone}`}
              >
                {brand.mark}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="flex items-center gap-1.5 font-display text-xl leading-snug">
                  <a
                    href={brand.href}
                    className="truncate hover:text-[#800020]"
                  >
                    {brand.name}
                  </a>
                  {brand.verified ? (
                    <BadgeCheck
                      aria-hidden="true"
                      className="size-4 shrink-0 fill-[#800020] text-white"
                    />
                  ) : null}
                </h3>
                <p className="mt-0.5 text-xs text-stone-500">
                  {brand.category} · {brand.place}
                </p>
              </div>
            </div>
            <p className="mt-4 flex-1 rounded-xl bg-[#f8f5ef] p-3 text-sm leading-6 text-stone-600">
              Seeking · {brand.seekingFor}
            </p>
            <p className="mt-3 text-xs text-stone-500">
              {brand.collections} collections · {brand.collaborators}{' '}
              collaborators
            </p>
            <div className="mt-4 border-t border-stone-100 pt-4">
              <a className="section-link" href={brand.href}>
                View Brand
              </a>
            </div>
          </article>
        ))}
      </div>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {data.highlights.map((highlight) => (
          <li
            key={highlight}
            className="flex items-start gap-2.5 rounded-2xl border border-stone-200 bg-[#f8f5ef] px-4 py-3 text-sm leading-6 text-stone-600"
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

/** 05: Commercial StyleBoxes. */
export function CommercialStyleBoxesSection() {
  const data = COMMERCIAL_STYLEBOXES;

  return (
    <section
      id="commercial-styleboxes"
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="commercial-styleboxes-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="commercial-styleboxes-heading"
          kicker="Briefs Designers Can Answer"
          title="Commercial StyleBoxes"
          description={data.description}
          action={
            <SectionLink href={data.primaryHref}>
              Explore StyleBoxes
            </SectionLink>
          }
        />

        <div className="mt-8 rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
          <p className="eyebrow flex items-center gap-2 text-[#800020]">
            <Box aria-hidden="true" className="size-4" />
            What is a commercial StyleBox?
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
      </div>
    </section>
  );
}
