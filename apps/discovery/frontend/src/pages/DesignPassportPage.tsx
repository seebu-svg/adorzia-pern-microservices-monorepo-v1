import {
  PassportBrandSection,
  PassportCoDesignersSection,
  PassportContributorsSection,
  PassportEmbroideryDesignerSection,
  PassportLeadDesignerSection,
  PassportPatternMakerSection,
  PassportTextileDesignerSection,
} from '../features/passport/components/PassportProfileCreditSections';
import {
  PassportNotFound,
  PassportQrSection,
  PassportReportSection,
  PassportShareSection,
} from '../features/passport/components/PassportProfileConnectSections';
import {
  PassportGallerySection,
  PassportHero,
  PassportIdentitySection,
  PassportVerificationSection,
} from '../features/passport/components/PassportProfileHeroSections';
import {
  PassportCollectionSection,
  PassportHistorySection,
  PassportMaterialsSection,
  PassportOriginSection,
  PassportPublicationSection,
} from '../features/passport/components/PassportProfileRecordSections';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { AppShell } from '../layouts/AppShell';
import { useLivePassportProfile } from '../services/catalog/useLiveCatalog';

/** Public Digital Design Passport page: /design-passport/:id. */
export function DesignPassportPage({ passportId }: { passportId: string }) {
  const profile = useLivePassportProfile(passportId);

  useDocumentTitle(
    profile
      ? `${profile.piece} · Digital Design Passport · Adorzia`
      : 'Passport not found · Adorzia',
  );

  if (!profile) {
    return (
      <AppShell>
        <div>
          <PassportNotFound passportId={passportId} />
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div>
        <PassportHero profile={profile} />
        <PassportIdentitySection profile={profile} />
        <PassportVerificationSection profile={profile} />
        <PassportGallerySection profile={profile} />
        <PassportBrandSection profile={profile} />
        <PassportLeadDesignerSection profile={profile} />
        <PassportCoDesignersSection profile={profile} />
        <PassportTextileDesignerSection profile={profile} />
        <PassportEmbroideryDesignerSection profile={profile} />
        <PassportPatternMakerSection profile={profile} />
        <PassportContributorsSection profile={profile} />
        <PassportCollectionSection profile={profile} />
        <PassportMaterialsSection profile={profile} />
        <PassportOriginSection profile={profile} />
        <PassportPublicationSection profile={profile} />
        <PassportHistorySection profile={profile} />
        <PassportQrSection profile={profile} />
        <PassportShareSection profile={profile} />
        <PassportReportSection profile={profile} />
      </div>
    </AppShell>
  );
}
