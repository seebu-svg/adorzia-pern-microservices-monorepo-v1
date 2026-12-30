import { getSimilarDesigners } from '../data/designerProfiles';
import {
  DesignerNotFound,
  FollowCollaborationSection,
  SimilarDesignersSection,
  SocialLinksSection,
} from '../features/designers/components/profile/ProfileConnectSections';
import {
  ProfileHero,
  ProfessionalBiographySection,
} from '../features/designers/components/profile/ProfileHeroSections';
import {
  AwardsSection,
  CareerTimelineSection,
  DesignerStoriesSection,
  EducationExperienceSection,
  FashionFilmsSection,
  StyleathonRecognitionSection,
} from '../features/designers/components/profile/ProfileJourneySections';
import {
  BrandCollaborationsSection,
  BrandsWorkedWithSection,
  DigitalPassportsSection,
  PublicPortfolioSection,
  PublishedCollectionsSection,
  SignatureStyleSection,
  VerifiedCreditsSection,
} from '../features/designers/components/profile/ProfileWorkSections';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { AppShell } from '../layouts/AppShell';
import { useLiveDesignerProfile } from '../services/catalog/useLiveCatalog';

/** Public Designer Profile page: /designers/:username. */
export function DesignerProfilePage({ username }: { username: string }) {
  const profile = useLiveDesignerProfile(username);

  useDocumentTitle(
    profile ? `${profile.name} · Adorzia` : 'Designer not found · Adorzia',
  );

  if (!profile) {
    return (
      <AppShell>
        <div>
          <DesignerNotFound username={username} />
        </div>
      </AppShell>
    );
  }

  const similarDesigners = getSimilarDesigners(profile);

  return (
    <AppShell>
      <div>
        <ProfileHero profile={profile} />
        <ProfessionalBiographySection profile={profile} />
        <SignatureStyleSection profile={profile} />
        <PublicPortfolioSection profile={profile} />
        <PublishedCollectionsSection profile={profile} />
        <VerifiedCreditsSection profile={profile} />
        <DigitalPassportsSection profile={profile} />
        <BrandsWorkedWithSection profile={profile} />
        <BrandCollaborationsSection profile={profile} />
        <CareerTimelineSection profile={profile} />
        <EducationExperienceSection profile={profile} />
        <AwardsSection profile={profile} />
        <StyleathonRecognitionSection profile={profile} />
        <DesignerStoriesSection profile={profile} />
        <FashionFilmsSection profile={profile} />
        <SocialLinksSection profile={profile} />
        <FollowCollaborationSection profile={profile} />
        <SimilarDesignersSection designers={similarDesigners} />
      </div>
    </AppShell>
  );
}
