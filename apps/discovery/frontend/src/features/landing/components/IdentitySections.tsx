import { ArrowRight, BadgeCheck } from 'lucide-react';

import { SectionHeading, SectionLink } from './SectionHeading';

const PASSPORT_FIELDS = [
  { label: 'Designer', value: 'Amara Okafor' },
  { label: 'Brand', value: 'Vela Studio' },
  { label: 'Origin', value: 'Lagos, Nigeria' },
  { label: 'Passport ID', value: 'ADZ-2026-0417' },
] as const;

/** 08 — Digital Design Passport. */
export function DesignPassportSection() {
  return (
    <section
      className="section-space"
      aria-labelledby="design-passport-heading"
    >
      <div className="rounded-[2rem] border border-[#e6dfd5] bg-[#f8f5ef] p-8 sm:p-12 lg:p-14">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <p className="eyebrow text-[#800020]">
              The Identity Behind Every Creation
            </p>
            <h2
              id="design-passport-heading"
              className="editorial-heading mt-3 text-4xl leading-[1.05] sm:text-5xl"
            >
              Every Design Deserves a Signature.
            </h2>
            <p className="mt-5 max-w-xl leading-7 text-stone-600">
              Introducing the Adorzia Digital Design Passport, a digital record
              connecting fashion creations to the designers, brands and creative
              contributors behind them.
            </p>
            <p className="mt-4 max-w-xl leading-7 text-stone-600">
              Discover the origin, craftsmanship and creative identity of a
              fashion creation.
            </p>
            <p className="mt-6 font-display text-2xl text-[#800020] sm:text-3xl">
              Creative Attribution. Verified Identity. Lasting Recognition.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="cta-primary" href="/design-passport">
                Explore Digital Design Passports
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
              <a className="cta-secondary" href="/verify">
                <BadgeCheck
                  aria-hidden="true"
                  className="size-4 text-[#800020]"
                />
                Verify a Design
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-2xl border border-[#e6dfd5] bg-white p-6 shadow-[0_20px_60px_-25px_rgba(28,28,28,0.25)] sm:p-8">
              <div className="flex items-center justify-between">
                <span className="font-logo text-sm font-semibold tracking-[0.18em] text-stone-500">
                  ADORZIA
                </span>
                <BadgeCheck
                  aria-hidden="true"
                  className="size-5 text-[#800020]"
                />
              </div>
              <p className="eyebrow mt-8 text-[#800020]">
                Digital Design Passport
              </p>
              <p className="mt-2 font-display text-4xl">The Quiet Form</p>
              <p className="mt-1 text-sm text-stone-500">
                Look 04 · Vela Studio
              </p>
              <dl className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-stone-200 pt-6 text-xs">
                {PASSPORT_FIELDS.map((field) => (
                  <div key={field.label}>
                    <dt className="uppercase tracking-[.16em] text-stone-400">
                      {field.label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-stone-800">
                      {field.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="passport-stamp" aria-hidden="true">
              AD
              <br />
              <span>VERIFIED</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** 11 — Adorzia Spotlight. */
export function SpotlightSection() {
  return (
    <section
      className="section-space border-t border-stone-200"
      aria-labelledby="spotlight-heading"
    >
      <SectionHeading
        headingId="spotlight-heading"
        kicker="Recognising Creative Excellence"
        title="Exceptional Talent Deserves the Spotlight."
        description="Celebrating the designers, collections and creative achievements that deserve the attention of the fashion industry."
        action={<SectionLink href="/spotlight">Explore Spotlight</SectionLink>}
      />
      <p className="mt-4 max-w-2xl text-sm leading-6 text-stone-500">
        From emerging talent to established visionaries, Spotlight exists to
        recognise creativity that makes a difference.
      </p>

      <div className="spotlight-banner mt-10">
        <div className="spotlight-letter" aria-hidden="true">
          S
        </div>
        <div className="relative z-10 max-w-lg">
          <p className="eyebrow text-[#c6a76d]">Spotlight 2026</p>
          <h3 className="editorial-heading mt-3 text-4xl text-white sm:text-5xl">
            Creativity that makes a difference.
          </h3>
          <p className="mt-3 text-sm leading-6 text-white/65">
            Celebrating the designers, collections and creative achievements
            that deserve the attention of the fashion industry.
          </p>
          <a href="/spotlight/current" className="cta-light mt-6">
            Discover this year's talent
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
