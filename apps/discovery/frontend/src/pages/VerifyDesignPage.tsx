import { useState } from 'react';

import {
  getPassportProfile,
  getSamplePassportId,
} from '../data/passportProfiles';
import {
  DesignIdSearchSection,
  QrCodeScannerSection,
  VerifyHero,
} from '../features/verify/components/VerifyHeroSections';
import {
  FullPassportSection,
  VerificationResultSection,
  VerifiedCreditsSection,
} from '../features/verify/components/VerifyResultSections';
import type { VerifyLookupState } from '../features/verify/types';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { AppShell } from '../layouts/AppShell';

function readInitialPassportId(): string {
  if (typeof window === 'undefined') return '';
  const params = new URLSearchParams(window.location.search);
  return (params.get('passport') ?? '').trim().toUpperCase();
}

function resolveLookup(queryId: string): VerifyLookupState {
  if (!queryId) return { status: 'idle' };
  const profile = getPassportProfile(queryId);
  return profile
    ? { status: 'found', id: profile.id, profile }
    : { status: 'missing', id: queryId };
}

/** Public Verify Design Passport page: /verify and /verify-design. */
export function VerifyDesignPage() {
  useDocumentTitle('Verify a Design Passport · Adorzia');

  const [initialId] = useState(readInitialPassportId);
  const [queryId, setQueryId] = useState(initialId);
  const [sampleId] = useState(() => getSamplePassportId() ?? '');

  const lookup = resolveLookup(queryId);

  function handleVerify(passportId: string) {
    setQueryId(passportId.trim().toUpperCase());
  }

  return (
    <AppShell>
      <div>
        <VerifyHero lookup={lookup} />
        <QrCodeScannerSection
          sampleId={sampleId}
          lookup={lookup}
          onScan={handleVerify}
        />
        <DesignIdSearchSection
          initialId={initialId}
          sampleId={sampleId}
          lookup={lookup}
          onSubmit={handleVerify}
        />
        <VerificationResultSection lookup={lookup} />
        <VerifiedCreditsSection lookup={lookup} />
        <FullPassportSection
          lookup={lookup}
          sampleId={sampleId}
          onVerify={handleVerify}
        />
      </div>
    </AppShell>
  );
}
