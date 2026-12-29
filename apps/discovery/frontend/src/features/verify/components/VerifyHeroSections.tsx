import { useState, type FormEvent } from 'react';
import {
  BadgeCheck,
  Camera,
  Check,
  KeyRound,
  QrCode,
  ScanLine,
  Search,
  ShieldCheck,
} from 'lucide-react';

import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';
import type { VerifyLookupState } from '../types';

/** Page hero for /verify and /verify-design. */
export function VerifyHero({ lookup }: { lookup: VerifyLookupState }) {
  const steps = [
    {
      label: 'Step 01',
      title: 'Scan or search',
      description: 'Use a passport QR code or type the Design ID.',
    },
    {
      label: 'Step 02',
      title: 'Match the record',
      description: 'The ID is checked against the public registry.',
    },
    {
      label: 'Step 03',
      title: 'Review the credits',
      description: 'Confirm the house, designers and origin of record.',
    },
  ];

  return (
    <section className="pt-6 sm:pt-8" aria-labelledby="verify-hero-heading">
      <nav
        aria-label="Breadcrumb"
        className="mb-3 flex flex-wrap items-center gap-2 text-xs text-stone-500"
      >
        <a
          href="/design-passport"
          className="underline-offset-4 transition hover:text-[#800020] hover:underline"
        >
          Digital Design Passports
        </a>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="text-stone-400">
          Verify a Design
        </span>
      </nav>

      <div className="hero-secondary hero-panel flex flex-col overflow-hidden rounded-[2rem] border border-stone-200 bg-[#1c1c1c] text-white shadow-sm">
        <div className="relative flex min-h-0 flex-1 flex-col justify-center overflow-hidden bg-gradient-to-br from-[#800020] via-[#4c1420] to-[#1c1c1c] px-5 py-3 sm:px-10 sm:py-4 lg:px-12">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 border border-[#e2c992]/15 sm:inset-4"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-5 font-logo text-[.65rem] tracking-[.28em] text-white/25 sm:bottom-4 sm:right-8"
          >
            ADORZIA
          </span>
          <div className="relative z-10 max-w-3xl">
            <p className="eyebrow hero-kicker hero-kicker-gold">
              Authenticity Check
            </p>
            <h1
              id="verify-hero-heading"
              className="editorial-heading mt-2 text-2xl leading-[1.03] sm:text-3xl lg:text-4xl"
            >
              Verify a Design Passport
            </h1>
            <p className="mt-2 hidden max-w-2xl line-clamp-2 text-xs leading-5 text-white/70 sm:block sm:text-sm sm:leading-6">
              Scan the QR code on a passport certificate, care label or screen,
              or enter the Design ID directly, to confirm the piece, its house
              and its credited makers against the Adorzia registry.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a href="#verify-qr" className="cta-light">
                Scan QR Code
                <ScanLine aria-hidden="true" className="size-4" />
              </a>
              <a href="#verify-search" className="cta-outline">
                Search by Design ID
                <Search aria-hidden="true" className="size-4" />
              </a>
            </div>
            {lookup.status === 'found' ? (
              <p className="mt-2 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[.62rem] text-white/80 backdrop-blur-sm">
                <BadgeCheck
                  aria-hidden="true"
                  className="size-4 text-[#e2c992]"
                />
                Viewing passport {lookup.id} · {lookup.profile.piece}
              </p>
            ) : null}
          </div>
        </div>

        <dl className="hidden border-t border-white/10 px-5 py-3 sm:px-10 lg:grid lg:grid-cols-3">
          {steps.map((step) => (
            <div key={step.label}>
              <dt className="text-[.62rem] font-semibold uppercase tracking-[.18em] text-[#e2c992]">
                {step.label}
              </dt>
              <dd className="mt-0.5 font-display text-base text-white lg:text-lg">
                {step.title}
              </dd>
              <dd className="hidden text-xs leading-5 text-white/55">
                {step.description}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** 01: QR code scanner. */
export function QrCodeScannerSection({
  sampleId,
  lookup,
  onScan,
}: {
  sampleId: string;
  lookup: VerifyLookupState;
  onScan: (id: string) => void;
}) {
  const [link, setLink] = useState('');
  const [error, setError] = useState('');

  function handleSample() {
    if (!sampleId) return;
    setError('');
    setLink(`https://adorzia.com/verify?passport=${sampleId}`);
    onScan(sampleId);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const match = /ADZ-\d{4}-\d{4}/i.exec(link.trim());
    if (!match) {
      setError(
        'We couldn’t read a Design ID from that QR link. Paste the full verification link printed under the code, or use the sample scan.',
      );
      return;
    }
    setError('');
    onScan(match[0].toUpperCase());
  }

  const facts: [string, string][] = [
    ['Example passport', sampleId || 'ADZ-2026-1000'],
    ['QR target', `/verify?passport=${sampleId || 'ADZ-2026-1000'}`],
    ['Printed on', 'Passport certificate & care label'],
  ];

  return (
    <section
      id="verify-qr"
      className="section-space scroll-mt-24 border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="verify-qr-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="verify-qr-heading"
          kicker="Step 01 · Scan"
          title="QR Code Scanner"
          description="Hold the QR code on a passport certificate, care label or screen inside the frame below, or paste the verification link encoded in the code."
          action={
            <SectionLink href="#verify-search">Search by Design ID</SectionLink>
          }
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-[.95fr_1.05fr]">
          <article className="relative overflow-hidden rounded-[1.75rem] border border-stone-200 bg-[#1c1c1c] p-6 text-white sm:p-8">
            <div className="relative mx-auto grid aspect-square w-full max-w-72 place-items-center rounded-3xl border border-white/10 bg-gradient-to-br from-white/[.07] to-white/[.02] p-10">
              <span
                aria-hidden="true"
                className="absolute left-5 top-5 size-9 rounded-tl-xl border-l-2 border-t-2 border-[#c6a76d]"
              />
              <span
                aria-hidden="true"
                className="absolute right-5 top-5 size-9 rounded-tr-xl border-r-2 border-t-2 border-[#c6a76d]"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-5 left-5 size-9 rounded-bl-xl border-b-2 border-l-2 border-[#c6a76d]"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-5 right-5 size-9 rounded-br-xl border-b-2 border-r-2 border-[#c6a76d]"
              />
              <span
                aria-hidden="true"
                className="absolute left-8 right-8 top-1/2 h-px bg-gradient-to-r from-transparent via-[#c6a76d] to-transparent"
              />
              <span className="grid size-24 place-items-center rounded-2xl border border-[#c6a76d]/40 bg-[#c6a76d]/10 text-[#e2c992]">
                <QrCode aria-hidden="true" className="size-10" />
              </span>
            </div>

            <p className="mt-6 flex items-center justify-center gap-2 text-[.62rem] font-semibold uppercase tracking-[.16em] text-white/50">
              <Camera aria-hidden="true" className="size-3.5 text-[#e2c992]" />
              {lookup.status === 'found'
                ? `Last scan matched ${lookup.id}`
                : lookup.status === 'missing'
                  ? `Last scan ${lookup.id} · no match`
                  : 'Awaiting a QR code'}
            </p>

            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={handleSample}
                disabled={!sampleId}
                className="cta-light disabled:cursor-not-allowed disabled:opacity-50"
              >
                Scan sample passport QR
                <ScanLine aria-hidden="true" className="size-4" />
              </button>
            </div>
            <p className="mt-4 text-center text-xs leading-5 text-white/45">
              No camera available? Scan the sample QR code to preview a complete
              verification result.
            </p>
          </article>

          <article className="flex flex-col rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid size-12 flex-none place-items-center rounded-full bg-[#f4ece2] text-[#800020]">
                <QrCode aria-hidden="true" className="size-5" />
              </span>
              <div>
                <p className="eyebrow">QR Link Lookup</p>
                <p className="text-sm text-stone-500">
                  Paste the address encoded in the code
                </p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-7 text-stone-600">
              Every Adorzia QR code encodes a verification link containing the
              passport Design ID. Paste that link, or just the Design ID, and
              the scanner reads it for you.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6">
              <label
                htmlFor="verify-qr-link"
                className="block text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400"
              >
                Verification link or Design ID
              </label>
              <input
                id="verify-qr-link"
                type="text"
                autoComplete="off"
                spellCheck={false}
                value={link}
                onChange={(event) => setLink(event.target.value)}
                placeholder={`https://adorzia.com/verify?passport=${sampleId || 'ADZ-2026-1000'}`}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? 'verify-qr-link-error' : undefined}
                className="mt-2 w-full rounded-xl border border-stone-200 bg-[#faf8f4] px-4 py-3 font-mono text-sm text-stone-800 outline-none transition focus:border-[#800020]"
              />
              {error ? (
                <p
                  id="verify-qr-link-error"
                  role="alert"
                  className="mt-2 text-xs leading-5 text-[#800020]"
                >
                  {error}
                </p>
              ) : null}
              <div className="mt-4 flex flex-wrap gap-3">
                <button type="submit" className="cta-primary">
                  Read QR Link
                  <QrCode aria-hidden="true" className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={handleSample}
                  disabled={!sampleId}
                  className="cta-secondary disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Scan sample QR
                </button>
              </div>
            </form>

            <dl className="mt-6 grid gap-3 border-t border-stone-100 pt-5 text-sm">
              {facts.map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-start justify-between gap-4 border-b border-stone-100 pb-3 last:border-b-0 last:pb-0"
                >
                  <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                    {label}
                  </dt>
                  <dd className="max-w-[64%] break-all text-right font-medium text-stone-800">
                    {label === 'Printed on' ? (
                      value
                    ) : (
                      <span className="font-mono text-xs">{value}</span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-auto flex items-center gap-2 pt-5 text-xs text-stone-500">
              <ShieldCheck
                aria-hidden="true"
                className="size-4 text-[#800020]"
              />
              QR codes always resolve to an Adorzia verification record.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

/** 02: Design ID search. */
export function DesignIdSearchSection({
  initialId,
  sampleId,
  lookup,
  onSubmit,
}: {
  initialId: string;
  sampleId: string;
  lookup: VerifyLookupState;
  onSubmit: (id: string) => void;
}) {
  const [value, setValue] = useState(initialId);
  const [error, setError] = useState('');
  const normalized = value.trim().toUpperCase();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^ADZ-\d{4}-\d{4}$/.test(normalized)) {
      setError(
        `Enter a Design ID in the format ADZ-YYYY-NNNN, for example ${sampleId || 'ADZ-2026-1000'}.`,
      );
      return;
    }
    setError('');
    onSubmit(normalized);
  }

  function handleExample() {
    if (!sampleId) return;
    setValue(sampleId);
    setError('');
    onSubmit(sampleId);
  }

  const statusMessage =
    lookup.status === 'found'
      ? `Passport ${lookup.id} located. See the verification result below.`
      : lookup.status === 'missing'
        ? `No verified record matched ${lookup.id}.`
        : '';

  const spots = [
    'Printed on the Digital Design Passport certificate',
    'On the care label or swing tag attached to the piece',
    'On the creation page under Digital Design Passport',
    'Inside the verification link encoded in the QR code',
  ];

  return (
    <section
      id="verify-search"
      className="section-space scroll-mt-24"
      aria-labelledby="verify-search-heading"
    >
      <SectionHeading
        headingId="verify-search-heading"
        kicker="Step 02 · Search"
        title="Design ID Search"
        description="Every published creation carries one Design ID in the format ADZ-YYYY-NNNN. Enter it exactly as it appears on the passport or label."
        action={
          <SectionLink href="/design-passport">Browse Passports</SectionLink>
        }
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8"
        >
          <div className="flex items-center gap-3">
            <span className="grid size-12 flex-none place-items-center rounded-full bg-[#f4ece2] text-[#800020]">
              <KeyRound aria-hidden="true" className="size-5" />
            </span>
            <div>
              <p className="eyebrow">Search the Registry</p>
              <p className="text-sm text-stone-500">
                Adorzia Attribution Ledger
              </p>
            </div>
          </div>

          <label
            htmlFor="verify-design-id"
            className="mt-6 block text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400"
          >
            Design ID
          </label>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <input
              id="verify-design-id"
              name="passport"
              type="text"
              autoComplete="off"
              spellCheck={false}
              value={value}
              onChange={(event) => setValue(event.target.value)}
              placeholder={sampleId || 'ADZ-2026-1000'}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? 'verify-design-id-error' : undefined}
              className="w-full rounded-xl border border-stone-200 bg-[#faf8f4] px-4 py-3 font-mono text-sm uppercase tracking-[.08em] text-stone-800 outline-none transition focus:border-[#800020]"
            />
            <button type="submit" className="cta-primary shrink-0">
              Verify Design ID
              <Search aria-hidden="true" className="size-4" />
            </button>
          </div>
          {error ? (
            <p
              id="verify-design-id-error"
              role="alert"
              className="mt-2 text-xs leading-5 text-[#800020]"
            >
              {error}
            </p>
          ) : null}
          <p
            role="status"
            aria-live="polite"
            className="mt-3 min-h-5 text-xs text-[#800020]"
          >
            {statusMessage}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            {sampleId ? (
              <button
                type="button"
                onClick={handleExample}
                className="cta-secondary"
              >
                Try example {sampleId}
              </button>
            ) : null}
            <a href="#verify-result" className="section-link">
              Jump to result
            </a>
          </div>
        </form>

        <aside className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
          <p className="eyebrow">Accepted Formats</p>
          <h3 className="editorial-heading mt-2 text-3xl leading-tight">
            Where to find the Design ID
          </h3>
          <ul className="mt-6 grid gap-3">
            {spots.map((spot) => (
              <li
                key={spot}
                className="flex items-start gap-3 text-sm leading-6 text-stone-600"
              >
                <span className="mt-0.5 grid size-5 flex-none place-items-center rounded-full bg-[#f4ece2] text-[#800020]">
                  <Check aria-hidden="true" className="size-3" />
                </span>
                {spot}
              </li>
            ))}
          </ul>
          <div className="mt-6 rounded-xl border border-stone-200 bg-[#faf8f4] p-4">
            <p className="text-[.6rem] font-semibold uppercase tracking-[.16em] text-stone-400">
              Format
            </p>
            <p className="mt-1 font-mono text-sm text-stone-800">
              ADZ-YYYY-NNNN
            </p>
            {sampleId ? (
              <p className="mt-2 text-xs text-stone-500">
                Example: <span className="font-mono">{sampleId}</span>
              </p>
            ) : null}
          </div>
        </aside>
      </div>
    </section>
  );
}
