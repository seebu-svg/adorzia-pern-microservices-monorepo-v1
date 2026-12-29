import {
  BadgeCheck,
  Calendar,
  Check,
  CircleAlert,
  Flag,
  MapPin,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react';

import type {
  PassportPerson,
  PassportProfile,
} from '../../../data/passportProfiles';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';
import type { VerifyLookupState } from '../types';

function IdleResultCard() {
  const previews = [
    {
      icon: ShieldCheck,
      title: 'Verification status',
      description: 'Whether the passport is verified or still in review.',
    },
    {
      icon: BadgeCheck,
      title: 'Piece and house',
      description: 'The design, its publishing house and collection.',
    },
    {
      icon: Check,
      title: 'Attribution checks',
      description: 'The ledger checks completed before publication.',
    },
    {
      icon: Users,
      title: 'Creative credits',
      description: 'The lead designer, co-designers and craft specialists.',
    },
    {
      icon: MapPin,
      title: 'Origin of record',
      description: 'The city, country and atelier the piece was made in.',
    },
  ];

  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
      <article className="flex flex-col rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <span className="grid size-12 flex-none place-items-center rounded-full bg-[#f4ece2] text-[#800020]">
            <Search aria-hidden="true" className="size-5" />
          </span>
          <div>
            <p className="eyebrow">Awaiting Lookup</p>
            <p className="text-sm text-stone-500">
              Nothing has been verified yet
            </p>
          </div>
        </div>

        <h3 className="editorial-heading mt-5 text-3xl leading-tight">
          Scan a QR code or enter a Design ID to see the result.
        </h3>
        <p className="mt-3 text-sm leading-7 text-stone-600">
          Results appear here the moment a passport is located. The lookup runs
          against the public registry and doesn’t store what you enter.
        </p>

        <div className="mt-auto flex flex-wrap gap-3 pt-8">
          <a href="#verify-qr" className="cta-primary">
            Scan QR Code
          </a>
          <a href="#verify-search" className="cta-secondary">
            Search by Design ID
          </a>
        </div>
      </article>

      <aside className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
        <p className="eyebrow">What the Result Shows</p>
        <h3 className="editorial-heading mt-2 text-3xl leading-tight">
          What you will confirm
        </h3>
        <ul className="mt-6 grid gap-4">
          {previews.map((preview) => (
            <li key={preview.title} className="flex items-start gap-3">
              <span className="mt-0.5 grid size-9 flex-none place-items-center rounded-full bg-[#f4ece2] text-[#800020]">
                <preview.icon aria-hidden="true" className="size-4" />
              </span>
              <div>
                <p className="text-sm font-semibold text-stone-800">
                  {preview.title}
                </p>
                <p className="mt-0.5 text-xs leading-5 text-stone-500">
                  {preview.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}

function MissingResultCard({ id }: { id: string }) {
  const tips = [
    'Check characters that look alike: letters like O and 0, or I and 1.',
    'Confirm the year segment matches the collection release year.',
    'Use the full link encoded in the passport QR code if you have it.',
    'If the ID appears on a physical label, report the issue so the record can be checked.',
  ];

  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
      <article className="flex flex-col rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <span className="grid size-12 flex-none place-items-center rounded-full bg-[#f7ecec] text-[#800020]">
            <CircleAlert aria-hidden="true" className="size-5" />
          </span>
          <div>
            <p className="eyebrow">No Match Found</p>
            <p className="font-mono text-sm text-stone-500">{id}</p>
          </div>
        </div>

        <h3 className="editorial-heading mt-5 text-3xl leading-tight">
          No passport found for {id}.
        </h3>
        <p className="mt-3 text-sm leading-7 text-stone-600">
          We couldn’t match that identifier to a published Digital Design
          Passport. Check the ID for typos: it follows the format ADZ-YYYY-NNNN,
          or scan the QR code again.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#verify-search" className="cta-primary">
            Try another Design ID
            <Search aria-hidden="true" className="size-4" />
          </a>
          <a href="/design-passport" className="cta-secondary">
            Explore Design Passports
          </a>
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-4 border-t border-stone-100 pt-6">
          <a
            href={`/report-attribution?passport=${encodeURIComponent(id)}`}
            className="section-link"
          >
            Report an attribution issue
            <Flag aria-hidden="true" className="size-4" />
          </a>
          <a href="#verify-qr" className="section-link">
            Scan QR instead
          </a>
        </div>
      </article>

      <aside className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
        <p className="eyebrow">Troubleshooting</p>
        <h3 className="editorial-heading mt-2 text-3xl leading-tight">
          Before trying again
        </h3>
        <ul className="mt-6 grid gap-3">
          {tips.map((tip) => (
            <li
              key={tip}
              className="flex items-start gap-3 text-sm leading-6 text-stone-600"
            >
              <span className="mt-0.5 grid size-5 flex-none place-items-center rounded-full bg-[#f4ece2] text-[#800020]">
                <Check aria-hidden="true" className="size-3" />
              </span>
              {tip}
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}

function FoundResultCard({ profile }: { profile: PassportProfile }) {
  const facts: [string, string][] = [
    ['Status', profile.status],
    ['Passport', profile.id],
    ['House', profile.house.name],
    ['Collection', profile.collection.name],
    ['Published', profile.issued],
    ['Origin', `${profile.origin.city}, ${profile.origin.country}`],
  ];

  return (
    <div className="mt-8 space-y-6">
      <article
        className={`flex flex-col gap-4 rounded-2xl border p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8 ${
          profile.verified
            ? 'border-[#3b514c]/25 bg-[#eef2ec]'
            : 'border-[#c6a76d]/50 bg-[#fdf7ec]'
        }`}
      >
        <div className="flex items-start gap-4">
          <span
            className={`grid size-12 flex-none place-items-center rounded-full ${
              profile.verified
                ? 'bg-[#3b514c] text-white'
                : 'bg-[#c6a76d] text-[#1c1c1c]'
            }`}
          >
            {profile.verified ? (
              <BadgeCheck aria-hidden="true" className="size-6" />
            ) : (
              <ShieldCheck aria-hidden="true" className="size-6" />
            )}
          </span>
          <div>
            <p className="eyebrow text-[#3b514c]">
              {profile.verified ? 'Verified Record' : 'Review In Progress'}
            </p>
            <h3 className="editorial-heading mt-1 text-3xl leading-tight text-stone-900">
              Passport {profile.id} is{' '}
              {profile.verified ? 'verified' : 'in review'}.
            </h3>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              {profile.verified
                ? `${profile.piece} matches the ${profile.house.name} record and the ${profile.verification.ledger}.`
                : `The record for ${profile.piece} exists with ${profile.house.name}, but its attribution checks are still being completed.`}
            </p>
          </div>
        </div>
        <span
          className={`self-start whitespace-nowrap rounded-full bg-white px-3 py-1 text-[.62rem] font-semibold uppercase tracking-[.14em] sm:self-center ${
            profile.verified ? 'text-[#3b514c]' : 'text-[#8b5a13]'
          }`}
        >
          {profile.status}
        </span>
      </article>

      <div className="grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
        <article className="passport-card rounded-2xl p-6 pb-28 sm:p-8 sm:pb-28">
          <div className="flex items-start justify-between">
            <div>
              <p className="font-logo text-xl tracking-[.18em] text-stone-900">
                ADORZIA
              </p>
              <p className="mt-1 text-[.6rem] uppercase tracking-[.18em] text-stone-500">
                Digital Design Passport
              </p>
            </div>
            {profile.verified ? (
              <BadgeCheck
                aria-hidden="true"
                className="size-5 fill-[#800020] text-white"
              />
            ) : (
              <ShieldCheck
                aria-hidden="true"
                className="size-5 text-[#800020]"
              />
            )}
          </div>

          <p className="mt-8 font-display text-3xl leading-tight text-stone-900">
            {profile.piece}
          </p>
          <p className="mt-1 font-mono text-sm text-[#800020]">{profile.id}</p>

          <dl className="mt-6 grid gap-2 text-xs text-stone-500">
            {facts.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-3">
                <dt className="uppercase tracking-[.14em]">{label}</dt>
                <dd className="text-right text-stone-800">
                  {label === 'Status' ? (
                    <span className="font-semibold text-[#800020]">
                      {value}
                    </span>
                  ) : label === 'Passport' ? (
                    <span className="font-mono text-stone-800">{value}</span>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <span className="passport-stamp" aria-hidden="true">
            ADZ
            <span>{profile.status}</span>
          </span>
        </article>

        <article className="flex flex-col rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="grid size-11 flex-none place-items-center rounded-full bg-[#f4ece2] text-[#800020]">
              <ShieldCheck aria-hidden="true" className="size-5" />
            </span>
            <div>
              <h3 className="font-display text-2xl">Attribution checks</h3>
              <p className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                {profile.verification.ledger}
              </p>
            </div>
          </div>

          <ul className="mt-6 grid gap-3">
            {profile.verification.checks.map((check) => (
              <li key={check} className="flex items-start gap-3">
                <span className="mt-0.5 grid size-6 flex-none place-items-center rounded-full bg-[#eef2ec] text-[#3b514c]">
                  <Check aria-hidden="true" className="size-3.5" />
                </span>
                <span className="text-sm leading-6 text-stone-600">
                  {check}
                </span>
              </li>
            ))}
          </ul>

          <dl className="mt-6 grid gap-3 border-t border-stone-100 pt-5 text-sm">
            <div className="flex items-start justify-between gap-4">
              <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                Holder
              </dt>
              <dd className="text-right font-medium text-stone-800">
                {profile.verification.holder}
              </dd>
            </div>
            <div className="flex items-start justify-between gap-4">
              <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                Published
              </dt>
              <dd className="flex items-center gap-1.5 text-right font-medium text-stone-800">
                <Calendar
                  aria-hidden="true"
                  className="size-4 text-[#800020]"
                />
                {profile.issued}
              </dd>
            </div>
            <div className="flex items-start justify-between gap-4">
              <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                Attested by
              </dt>
              <dd className="text-right font-medium text-stone-800">
                {profile.house.name}
              </dd>
            </div>
          </dl>

          <div className="mt-auto flex flex-wrap items-center gap-4 pt-6">
            <a href="#verify-credits" className="cta-primary">
              Review credits
            </a>
            <a href="#verify-passport" className="section-link">
              View full passport
            </a>
          </div>
        </article>
      </div>
    </div>
  );
}

/** 03: Verification result. */
export function VerificationResultSection({
  lookup,
}: {
  lookup: VerifyLookupState;
}) {
  return (
    <section
      id="verify-result"
      className="section-space scroll-mt-24 border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="verify-result-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="verify-result-heading"
          kicker="Step 03 · Result"
          title="Verification Result"
          description="The registry response for the Design ID or QR code you scanned, confirmed against the house record and the Adorzia attribution ledger."
        />

        {lookup.status === 'idle' ? (
          <IdleResultCard />
        ) : lookup.status === 'missing' ? (
          <MissingResultCard id={lookup.id} />
        ) : (
          <FoundResultCard profile={lookup.profile} />
        )}
      </div>
    </section>
  );
}

function CreditsEmpty({ lookup }: { lookup: VerifyLookupState }) {
  return (
    <div className="mt-8 flex flex-col gap-4 rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:flex-row sm:items-start sm:p-8">
      <span className="grid size-12 flex-none place-items-center rounded-full bg-[#f4ece2] text-[#800020]">
        <Users aria-hidden="true" className="size-5" />
      </span>
      <div>
        <h3 className="font-display text-2xl">
          {lookup.status === 'missing'
            ? `No credits matched ${lookup.id}`
            : 'Credits appear once a passport is found'}
        </h3>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-stone-600">
          {lookup.status === 'missing'
            ? 'When a Design ID resolves to a published passport, the lead designer, co-designers and craft specialists confirmed on it are listed here.'
            : 'Verify a passport first to see the lead designer, co-designers, textile designer, embroidery designer, pattern maker and additional contributors confirmed on the record.'}
        </p>
        <div className="mt-4 flex flex-wrap gap-4">
          <a href="#verify-search" className="section-link">
            Search by Design ID
          </a>
          <a href="#verify-qr" className="section-link">
            Scan a QR code
          </a>
        </div>
      </div>
    </div>
  );
}

function SpecialistCard({
  title,
  person,
}: {
  title: string;
  person: PassportPerson;
}) {
  return (
    <article className="flex flex-col rounded-2xl border border-stone-200 bg-white p-5">
      <div className="flex items-center justify-between gap-3">
        <span
          className={`grid size-11 place-items-center rounded-full bg-gradient-to-br font-display text-base text-white ${person.tone}`}
        >
          {person.mark}
        </span>
        {person.verified ? (
          <BadgeCheck
            aria-label={`${person.name} verified`}
            className="size-4 fill-[#800020] text-white"
          />
        ) : (
          <ShieldCheck
            aria-label={`${person.name} credit in review`}
            className="size-4 text-stone-400"
          />
        )}
      </div>
      <p className="mt-3 text-[.6rem] font-semibold uppercase tracking-[.16em] text-stone-400">
        {title}
      </p>
      <h4 className="mt-1 font-display text-xl leading-snug">{person.name}</h4>
      <p className="mt-0.5 text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
        {person.role}
      </p>
      <p className="mt-2 flex-1 text-xs leading-5 text-stone-500">
        {person.note}
      </p>
      <a href={person.href} className="section-link mt-3 text-xs">
        View profile
      </a>
    </article>
  );
}

function CreditsFound({ profile }: { profile: PassportProfile }) {
  const lead = profile.leadDesigner;
  const specialists: { title: string; person: PassportPerson }[] = [
    { title: 'Textile Designer', person: profile.textileDesigner },
    { title: 'Embroidery Designer', person: profile.embroideryDesigner },
    { title: 'Pattern Maker', person: profile.patternMaker },
  ];
  const namedCredits = 1 + profile.coDesigners.length + specialists.length;
  const verifiedCredits =
    (lead.verified ? 1 : 0) +
    profile.coDesigners.filter((person) => person.verified).length +
    specialists.filter((item) => item.person.verified).length;

  return (
    <div className="mt-8 space-y-6">
      {!profile.verified ? (
        <p className="flex items-start gap-3 rounded-2xl border border-[#c6a76d]/50 bg-[#fdf7ec] p-5 text-sm leading-6 text-stone-700">
          <ShieldCheck
            aria-hidden="true"
            className="mt-0.5 size-5 flex-none text-[#8b5a13]"
          />
          These credits are recorded on passport {profile.id}, but verification
          is still in progress: confirm each role before relying on it.
        </p>
      ) : null}

      <article className="overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white">
        <div className="grid lg:grid-cols-[.45fr_1.55fr]">
          <div
            className={`relative flex min-h-52 flex-col justify-between overflow-hidden bg-gradient-to-br p-6 text-white sm:p-8 ${lead.tone}`}
          >
            <span
              aria-hidden="true"
              className="absolute -right-8 -top-10 font-logo text-[10rem] leading-none text-white/15"
            >
              {lead.mark}
            </span>
            <span className="relative z-10 self-start rounded-full bg-black/25 px-3 py-1 text-[.6rem] uppercase tracking-[.16em] text-white backdrop-blur-sm">
              {lead.role}
            </span>
            <div className="relative z-10">
              <p className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-white/70">
                Lead Designer
              </p>
              <h3 className="editorial-heading mt-1 flex items-center gap-2 text-3xl leading-tight">
                {lead.name}
                {lead.verified ? (
                  <BadgeCheck
                    aria-hidden="true"
                    className="size-5 shrink-0 fill-[#800020] text-white"
                  />
                ) : null}
              </h3>
            </div>
          </div>

          <div className="flex flex-col p-6 sm:p-8">
            <p className="eyebrow">Confirmed on {profile.id}</p>
            <p className="mt-2 text-sm leading-7 text-stone-600">{lead.bio}</p>
            <p className="mt-2 text-xs uppercase tracking-[.14em] text-stone-400">
              {lead.note}
            </p>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[.14em] text-[#3b514c]">
                <BadgeCheck aria-hidden="true" className="size-4" />
                {lead.verified ? 'Verified credit' : 'Credit in review'}
              </span>
              <a href={lead.href} className="section-link">
                View designer profile
              </a>
            </div>
          </div>
        </div>
      </article>

      {profile.coDesigners.length > 0 ? (
        <div>
          <p className="eyebrow">Co-Designers</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {profile.coDesigners.map((person) => (
              <article
                key={`${person.name}-${person.role}`}
                className="flex flex-col rounded-2xl border border-stone-200 bg-white p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`grid size-11 place-items-center rounded-full bg-gradient-to-br font-display text-base text-white ${person.tone}`}
                  >
                    {person.mark}
                  </span>
                  {person.verified ? (
                    <BadgeCheck
                      aria-label={`${person.name} verified`}
                      className="size-4 fill-[#800020] text-white"
                    />
                  ) : (
                    <ShieldCheck
                      aria-label={`${person.name} credit in review`}
                      className="size-4 text-stone-400"
                    />
                  )}
                </div>
                <h4 className="mt-3 font-display text-xl leading-snug">
                  {person.name}
                </h4>
                <p className="mt-0.5 text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                  {person.role}
                </p>
                <p className="mt-2 flex-1 text-xs leading-5 text-stone-500">
                  {person.note}
                </p>
                <a href={person.href} className="section-link mt-3 text-xs">
                  View profile
                </a>
              </article>
            ))}
          </div>
        </div>
      ) : null}

      <div>
        <p className="eyebrow">Craft Specialists</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {specialists.map((item) => (
            <SpecialistCard
              key={item.title}
              title={item.title}
              person={item.person}
            />
          ))}
        </div>
      </div>

      {profile.contributors.length > 0 ? (
        <div>
          <p className="eyebrow">Additional Creative Contributors</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {profile.contributors.map((contributor) => (
              <article
                key={`${contributor.name}-${contributor.role}`}
                className="rounded-2xl border border-stone-200 bg-white p-5"
              >
                <span
                  className={`grid size-11 place-items-center rounded-full bg-gradient-to-br font-display text-base text-white ${contributor.tone}`}
                >
                  {contributor.initials}
                </span>
                <h4 className="mt-3 font-display text-xl leading-snug">
                  {contributor.name}
                </h4>
                <p className="mt-0.5 text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#800020]">
                  {contributor.role}
                </p>
                <p className="mt-2 text-xs leading-6 text-stone-600">
                  {contributor.craft}
                </p>
              </article>
            ))}
          </div>
        </div>
      ) : null}

      <p className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
        <Check aria-hidden="true" className="size-4 text-[#800020]" />
        {verifiedCredits} of {namedCredits} named design credits marked verified
        on this record.
      </p>
    </div>
  );
}

/** 04: Verified creative credits. */
export function VerifiedCreditsSection({
  lookup,
}: {
  lookup: VerifyLookupState;
}) {
  return (
    <section
      id="verify-credits"
      className="section-space scroll-mt-24"
      aria-labelledby="verify-credits-heading"
    >
      <SectionHeading
        headingId="verify-credits-heading"
        kicker="Step 04 · Credits"
        title="Verified Creative Credits"
        description="The designers, makers and studio specialists confirmed against this passport, matched role by role to the attribution record."
      />

      {lookup.status === 'found' ? (
        <CreditsFound profile={lookup.profile} />
      ) : (
        <CreditsEmpty lookup={lookup} />
      )}
    </section>
  );
}

function FoundPassportCard({ profile }: { profile: PassportProfile }) {
  const inside = [
    {
      label: 'Fashion Creation Gallery',
      value: `${profile.gallery.length} views`,
    },
    {
      label: 'Verified Credits',
      value: `${1 + profile.coDesigners.length + 3 + profile.contributors.length} credited people`,
    },
    {
      label: 'Materials & Techniques',
      value: `${profile.materials.length} cloths · ${profile.techniques.length} techniques`,
    },
    {
      label: 'Country of Origin',
      value: `${profile.origin.city}, ${profile.origin.country}`,
    },
    {
      label: 'Publication Date',
      value: profile.issued,
    },
    {
      label: 'Attribution History',
      value: `${profile.attributionHistory.length} recorded events`,
    },
    {
      label: 'QR Code',
      value: `Verify record ${profile.id}`,
    },
    {
      label: 'Share Design Passport',
      value: 'Copy link & social sharing',
    },
  ];

  return (
    <article className="mt-8 overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white">
      <div
        className={`relative flex flex-col justify-between gap-6 overflow-hidden bg-gradient-to-br p-6 text-white sm:p-10 lg:flex-row lg:items-end ${profile.tone}`}
      >
        <span
          aria-hidden="true"
          className="absolute -right-6 -top-10 font-logo text-[12rem] leading-none text-white/15"
        >
          {profile.mark}
        </span>
        <div className="relative z-10">
          <p className="text-[.62rem] font-semibold uppercase tracking-[.18em] text-white/70">
            Digital Design Passport
          </p>
          <h3 className="editorial-heading mt-2 flex items-center gap-2 text-4xl leading-tight">
            {profile.piece}
            {profile.verified ? (
              <BadgeCheck
                aria-hidden="true"
                className="size-6 shrink-0 fill-[#800020] text-white"
              />
            ) : null}
          </h3>
          <p className="mt-2 text-sm text-white/80">
            {profile.house.name} · {profile.collection.name} ·{' '}
            {profile.collection.season} {profile.collection.year}
          </p>
          <p className="mt-3 font-mono text-xs uppercase tracking-[.16em] text-white/70">
            {profile.id}
          </p>
        </div>
        <div className="relative z-10 flex flex-wrap gap-3">
          <a href={`/design-passport/${profile.id}`} className="cta-light">
            View Full Design Passport
          </a>
          {profile.creationHref ? (
            <a href={profile.creationHref} className="cta-outline">
              View Creation
            </a>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 p-6 sm:grid-cols-2 lg:grid-cols-4 sm:p-8">
        {inside.map((item) => (
          <div key={item.label}>
            <p className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
              {item.label}
            </p>
            <p className="mt-1 text-sm font-medium text-stone-800">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-4 border-t border-stone-100 px-6 py-5 sm:px-8">
        <a href={`/design-passport/${profile.id}`} className="section-link">
          Open passport {profile.id}
        </a>
        <a href={profile.verifyHref} className="section-link">
          Verification link
          <ShieldCheck aria-hidden="true" className="size-4" />
        </a>
        <a href={profile.reportHref} className="section-link">
          Report an issue
          <Flag aria-hidden="true" className="size-4" />
        </a>
      </div>
    </article>
  );
}

/** 05: View full design passport. */
export function FullPassportSection({
  lookup,
  sampleId,
  onVerify,
}: {
  lookup: VerifyLookupState;
  sampleId: string;
  onVerify: (id: string) => void;
}) {
  return (
    <section
      id="verify-passport"
      className="section-space scroll-mt-24 border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="verify-passport-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="verify-passport-heading"
          kicker="Step 05 · Explore"
          title="View Full Design Passport"
          description="Open the complete public record: gallery, brand information, contributor credits, materials, country of origin, attribution history, QR code and sharing tools."
          action={
            <SectionLink href="/design-passport">Browse Passports</SectionLink>
          }
        />

        {lookup.status === 'found' ? (
          <FoundPassportCard profile={lookup.profile} />
        ) : (
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
            <article className="flex flex-col rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
              <p className="eyebrow">Full Passport</p>
              <h3 className="editorial-heading mt-2 text-3xl leading-tight">
                {lookup.status === 'missing'
                  ? 'Explore other published passports'
                  : 'Open any Design Passport'}
              </h3>
              <p className="mt-3 text-sm leading-7 text-stone-600">
                {lookup.status === 'missing'
                  ? `Passport ${lookup.id} wasn’t found, but every published creation on Adorzia has a full Digital Design Passport to explore.`
                  : 'Once a Design ID is verified, its full passport opens here with one tap. You can also browse the public passport directory.'}
              </p>
              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                <a href="/design-passport" className="cta-primary">
                  Explore Design Passports
                </a>
                <a href="/collections" className="cta-secondary">
                  Browse Collections
                </a>
              </div>
            </article>

            {sampleId ? (
              <aside className="flex flex-col rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
                <p className="eyebrow">Try a Passport</p>
                <h3 className="editorial-heading mt-2 text-3xl leading-tight">
                  Verify the sample design
                </h3>
                <p className="mt-3 text-sm leading-7 text-stone-600">
                  Use the sample passport ID from the registry to preview a
                  complete verification result and its full passport.
                </p>
                <p className="mt-4 rounded-xl border border-stone-200 bg-[#faf8f4] p-4 font-mono text-sm text-stone-800">
                  {sampleId}
                </p>
                <div className="mt-auto pt-6">
                  <button
                    type="button"
                    onClick={() => onVerify(sampleId)}
                    className="cta-primary"
                  >
                    Verify sample passport
                    <ShieldCheck aria-hidden="true" className="size-4" />
                  </button>
                </div>
              </aside>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
