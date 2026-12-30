import { useState } from 'react';

import { getSamplePassportId } from '../data/passportProfiles';
import { useLiveVerifyLookup } from '../services/catalog/useLiveCatalog';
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
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { AppShell } from '../layouts/AppShell';

function readInitialPassportId(): string {
  if (typeof window === 'undefined') return '';
  const params = new URLSearchParams(window.location.search);
  return (params.get('passport') ?? '').trim().toUpperCase();
}

/** Public Verify Design Passport page: /verify and /verify-design. */
export function VerifyDesignPage() {
  useDocumentTitle('Verify a Design Passport · Adorzia');

  const [initialId] = useState(readInitialPassportId);
  const [queryId, setQueryId] = useState(initialId);
  const [sampleId] = useState(() => getSamplePassportId() ?? '');

  const lookup = useLiveVerifyLookup(queryId);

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
