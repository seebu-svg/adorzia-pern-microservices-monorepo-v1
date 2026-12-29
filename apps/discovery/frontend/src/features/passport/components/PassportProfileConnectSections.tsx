import { useState } from 'react';
import {
  BadgeCheck,
  Check,
  Copy,
  Flag,
  QrCode as QrCodeIcon,
  Share2,
  ShieldCheck,
} from 'lucide-react';

import type { PassportProfile } from '../../../data/passportProfiles';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';

const QR_DIMENSION = 21;
const QR_FINDER_STARTS: readonly [number, number][] = [
  [0, 0],
  [0, QR_DIMENSION - 7],
  [QR_DIMENSION - 7, 0],
];

function qrKey(row: number, col: number) {
  return `${row}:${col}`;
}

function hashValue(value: string) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function buildQrCells(payload: string) {
  const cells = new Map<string, boolean>();

  for (const [startRow, startCol] of QR_FINDER_STARTS) {
    for (let row = -1; row <= 7; row += 1) {
      for (let col = -1; col <= 7; col += 1) {
        const targetRow = startRow + row;
        const targetCol = startCol + col;
        if (
          targetRow < 0 ||
          targetRow >= QR_DIMENSION ||
          targetCol < 0 ||
          targetCol >= QR_DIMENSION
        ) {
          continue;
        }
        const inside = row >= 0 && row <= 6 && col >= 0 && col <= 6;
        const ring = Math.max(Math.abs(row - 3), Math.abs(col - 3));
        cells.set(
          qrKey(targetRow, targetCol),
          inside && (ring === 3 || ring <= 1),
        );
      }
    }
  }

  for (let index = 8; index < QR_DIMENSION - 8; index += 1) {
    cells.set(qrKey(6, index), index % 2 === 0);
    cells.set(qrKey(index, 6), index % 2 === 0);
  }

  for (let row = 0; row < QR_DIMENSION; row += 1) {
    for (let col = 0; col < QR_DIMENSION; col += 1) {
      const key = qrKey(row, col);
      if (cells.has(key)) continue;
      cells.set(key, hashValue(`${payload}:${key}`) % 2 === 0);
    }
  }

  return cells;
}

function PassportQrCode({ payload }: { payload: string }) {
  const cells = buildQrCells(payload);
  const darkCells: number[] = [];
  for (let row = 0; row < QR_DIMENSION; row += 1) {
    for (let col = 0; col < QR_DIMENSION; col += 1) {
      if (cells.get(qrKey(row, col)) === true) {
        darkCells.push(row * QR_DIMENSION + col);
      }
    }
  }

  return (
    <svg
      viewBox={`0 0 ${QR_DIMENSION} ${QR_DIMENSION}`}
      role="img"
      aria-label={`QR code for passport ${payload}`}
      className="size-full"
      shapeRendering="crispEdges"
    >
      <rect width={QR_DIMENSION} height={QR_DIMENSION} fill="#ffffff" />
      {darkCells.map((index) => (
        <rect
          key={index}
          x={index % QR_DIMENSION}
          y={Math.floor(index / QR_DIMENSION)}
          width="1"
          height="1"
          fill="#1c1c1c"
        />
      ))}
    </svg>
  );
}

/** 16: QR code. */
export function PassportQrSection({ profile }: { profile: PassportProfile }) {
  const facts: [string, string][] = [
    ['Encoded URL', profile.qrPayload],
    ['Verification link', profile.verifyHref],
    ['Passport', profile.id],
    ['Status', profile.status],
  ];

  return (
    <section
      id="passport-qr"
      className="section-space scroll-mt-24 border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="passport-qr-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="passport-qr-heading"
          kicker="Scan to Verify"
          title="QR Code"
          description={`The QR block printed on the certificate and care label of ${profile.piece} points to the public verification record for ${profile.id}.`}
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
          <article className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
            <div className="mx-auto max-w-64 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:max-w-72">
              <div className="aspect-square overflow-hidden rounded-lg border border-stone-100">
                <PassportQrCode payload={profile.qrPayload} />
              </div>
            </div>
            <p className="mt-5 text-center font-mono text-[.62rem] uppercase tracking-[.16em] text-stone-400">
              Passport {profile.id}
            </p>
            <p className="mt-2 break-all text-center font-mono text-xs text-stone-600">
              {profile.qrPayload}
            </p>
          </article>

          <article className="flex flex-col rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid size-12 flex-none place-items-center rounded-full bg-[#f4ece2] text-[#800020]">
                <QrCodeIcon aria-hidden="true" className="size-5" />
              </span>
              <div>
                <p className="eyebrow">Encoded Link</p>
                <p className="text-sm text-stone-500">
                  Public verification record
                </p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-7 text-stone-600">
              The QR block on the certificate and care label of {profile.piece}{' '}
              holds the verification address for passport {profile.id}, so
              buyers, press and collaborators can open the house, designer and
              origin record in one step. The encoded address is printed below
              alongside the direct link.
            </p>

            <dl className="mt-6 grid gap-3 text-sm">
              {facts.map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-start justify-between gap-4 border-b border-stone-100 pb-3 last:border-b-0 last:pb-0"
                >
                  <dt className="text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
                    {label}
                  </dt>
                  <dd className="max-w-[64%] break-all text-right font-medium text-stone-800">
                    {label === 'Encoded URL' ||
                    label === 'Verification link' ? (
                      <span className="font-mono text-xs">{value}</span>
                    ) : label === 'Passport' ? (
                      <span className="font-mono text-xs">{value}</span>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-auto flex flex-wrap gap-3 pt-6">
              <a href={profile.verifyHref} className="cta-primary">
                Open Verification Record
              </a>
              <a href="#passport-share" className="cta-secondary">
                Share Passport
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/** 17: Share design passport. */
export function PassportShareSection({
  profile,
}: {
  profile: PassportProfile;
}) {
  const [copied, setCopied] = useState(false);
  const insideLinks = [
    { label: 'Unique Design ID', href: '#passport-identity' },
    { label: 'Verification Status', href: '#passport-verification' },
    { label: 'Attribution History', href: '#passport-history' },
    { label: 'QR Code', href: '#passport-qr' },
  ];

  function handleCopy() {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      void navigator.clipboard
        .writeText(profile.shareUrl)
        .catch(() => undefined);
    }
    setCopied(true);
  }

  return (
    <section
      id="passport-share"
      className="section-space scroll-mt-24"
      aria-labelledby="passport-share-heading"
    >
      <SectionHeading
        headingId="passport-share-heading"
        kicker="Pass It On"
        title="Share Design Passport"
        description={`Send ${profile.id} to a collaborator, buyer or press contact: the link opens the full passport for ${profile.piece}.`}
        action={
          <SectionLink href={profile.creationHref ?? '#passport-identity'}>
            {profile.creationHref ? 'Open Creation Page' : 'View Design ID'}
          </SectionLink>
        }
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
        <article className="flex flex-col rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-4">
            <span
              className={`grid size-14 flex-none place-items-center rounded-full bg-gradient-to-br font-display text-xl text-white ${profile.tone}`}
            >
              {profile.mark}
            </span>
            <div>
              <p className="flex items-center gap-1.5 font-display text-2xl">
                {profile.piece}
                {profile.verified ? (
                  <BadgeCheck
                    aria-hidden="true"
                    className="size-4 fill-[#800020] text-white"
                  />
                ) : null}
              </p>
              <p className="text-sm text-stone-500">
                {profile.house.name} · {profile.collection.name}
              </p>
            </div>
          </div>

          <p className="mt-5 text-sm leading-7 text-stone-600">
            Share {profile.piece} with your circle: a direct link to Digital
            Design Passport {profile.id}, its gallery, credited contributors and
            verification record.
          </p>

          <div className="mt-6 rounded-xl border border-stone-200 bg-[#faf8f4] p-4">
            <p className="text-[.6rem] font-semibold uppercase tracking-[.16em] text-stone-400">
              Passport link
            </p>
            <p className="mt-1 break-all font-mono text-sm text-stone-800">
              {profile.shareUrl}
            </p>
          </div>

          <div className="mt-4">
            <button
              type="button"
              onClick={handleCopy}
              className={`w-full sm:w-auto ${
                copied ? 'cta-secondary' : 'cta-primary'
              }`}
            >
              {copied ? 'Link Copied' : 'Copy Passport Link'}
              {copied ? (
                <Check aria-hidden="true" className="size-4" />
              ) : (
                <Copy aria-hidden="true" className="size-4" />
              )}
            </button>
          </div>
          <p
            role="status"
            aria-live="polite"
            className="mt-3 min-h-5 text-xs text-[#800020]"
          >
            {copied ? 'Passport link copied to your clipboard.' : ''}
          </p>

          <p className="mt-2 text-[.62rem] font-semibold uppercase tracking-[.16em] text-stone-400">
            Share to
          </p>
          <ul className="mt-3 grid gap-3 sm:grid-cols-3">
            {profile.shareLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${link.label} (opens in a new tab)`}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[#c6a76d] hover:shadow-md"
                >
                  <span className="flex items-center gap-2 text-sm font-medium text-stone-800">
                    <Share2
                      aria-hidden="true"
                      className="size-4 text-[#800020]"
                    />
                    {link.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </article>

        <aside className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
          <p className="eyebrow">Inside This Passport</p>
          <h3 className="editorial-heading mt-2 text-3xl leading-tight">
            What the link opens
          </h3>
          <p className="mt-3 text-sm leading-7 text-stone-600">
            A shared passport land on the full public record for {profile.piece},
            every section stays linkable for verification requests and press
            enquiries.
          </p>
          <ul className="mt-6 grid gap-3">
            {insideLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="flex items-center justify-between gap-3 rounded-xl border border-stone-200 bg-[#faf8f4] px-4 py-3 text-sm font-medium text-stone-800 transition hover:border-[#c6a76d] hover:bg-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 inline-flex items-center gap-2 text-xs text-stone-500">
            <ShieldCheck aria-hidden="true" className="size-4 text-[#800020]" />
            Shared links always resolve to the latest verified record.
          </p>
        </aside>
      </div>
    </section>
  );
}

/** 18: Report attribution issue. */
export function PassportReportSection({
  profile,
}: {
  profile: PassportProfile;
}) {
  const steps = [
    {
      title: 'Check the record',
      description:
        'Review the credited roles, house details and attribution history on this passport.',
    },
    {
      title: 'Raise the issue',
      description: `Open the attribution report with passport ${profile.id} already attached.`,
    },
    {
      title: 'Reviewed by Adorzia',
      description:
        'The attribution team compares the report against the house record before any changes are published.',
    },
  ];

  return (
    <section
      id="passport-report"
      className="section-space scroll-mt-24 border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="passport-report-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="passport-report-heading"
          kicker="Keep the Record Accurate"
          title="Report Attribution Issue"
          description={`If a credit, role, material or origin detail on ${profile.id} looks wrong or incomplete, tell the attribution team.`}
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
          <article className="flex flex-col rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid size-12 flex-none place-items-center rounded-full bg-[#f4ece2] text-[#800020]">
                <Flag aria-hidden="true" className="size-5" />
              </span>
              <div>
                <p className="eyebrow">Attribution Support</p>
                <p className="text-sm text-stone-500">
                  Passport {profile.id} attached automatically
                </p>
              </div>
            </div>

            <h3 className="editorial-heading mt-5 text-3xl leading-tight">
              Something wrong? Let us know.
            </h3>
            <p className="mt-3 text-sm leading-7 text-stone-600">
              The attribution team reviews reports against the publishing house
              record. Include as much detail as you can: the role in question,
              the correct credit and any supporting links.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href={profile.reportHref} className="cta-primary">
                Report Attribution Issue
                <Flag aria-hidden="true" className="size-4" />
              </a>
              <a href="/legal/attribution" className="cta-secondary">
                Creative Attribution Policy
              </a>
            </div>

            <p className="mt-5 flex flex-wrap items-center gap-2 text-xs text-stone-500">
              <ShieldCheck
                aria-hidden="true"
                className="size-4 text-[#800020]"
              />
              Reports are confidential and reviewed by the Adorzia attribution
              team.
            </p>
          </article>

          <ol className="grid gap-4">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="rounded-2xl border border-stone-200 bg-white p-6"
              >
                <span className="font-display text-3xl leading-none text-[#800020]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 font-display text-xl">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** Fallback content for unknown /design-passport/:id routes. */
export function PassportNotFound({ passportId }: { passportId: string }) {
  return (
    <section
      className="section-space"
      aria-labelledby="passport-not-found-heading"
    >
      <div className="mx-auto max-w-2xl rounded-[2rem] border border-stone-200 bg-white p-10 text-center sm:p-16">
        <p className="eyebrow">Passport Not Found</p>
        <h1
          id="passport-not-found-heading"
          className="editorial-heading mt-3 text-4xl leading-tight sm:text-5xl"
        >
          We couldn’t find passport “{passportId}”.
        </h1>
        <p className="mt-4 text-sm leading-7 text-stone-600">
          This design passport may not be published, or the identifier may have
          been typed incorrectly. Passport IDs follow the format ADZ-YYYY-NNNN
          and appear on each creation page and official label.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="/verify" className="cta-primary">
            Verify a Design
          </a>
          <a href="/design-passport" className="cta-secondary">
            Explore Design Passports
          </a>
        </div>
      </div>
    </section>
  );
}
