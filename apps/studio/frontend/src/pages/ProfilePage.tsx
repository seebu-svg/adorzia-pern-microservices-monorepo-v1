import { useEffect, useState, type ReactNode } from 'react';
import { Check } from 'lucide-react';
import { DashboardGrid, PageShell, cn, useNavigate } from '@adorzia/ui';

import { DesignCreditsPage } from '../features/design-credits/DesignCreditsPage';
import {
  BiographyPanel,
  DesignerRankPanel,
  EducationPanel,
  FeaturedWorkPanel,
  ProfileIdentityPanel,
  ProfileStatsRow,
  ProfessionalDetailsPanel,
  ProfessionalExperiencePanel,
  SkillsExpertisePanel,
  VerificationStatusPanel,
} from '../features/profile/components/ProfilePanels';
import {
  AwardsAchievementsPanel,
  BrandCollaborationsPanel,
  ContributionLedgerPanel,
  CreativeRecognitionPanel,
  DigitalPassportPanel,
  ProfessionalTimelinePanel,
  VerifiedContributionsPanel,
} from '../features/profile/components/DigitalPassportPanels';
import {
  ProfileEditDialog,
  ProfilePreviewDialog,
  type ProfileDialogMode,
} from '../features/profile/components/ProfileDialogs';

export type ProfileTabId =
  | 'overview'
  | 'experience'
  | 'skills'
  | 'recognition'
  | 'passport';

export const PROFILE_TABS: readonly { id: ProfileTabId; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'recognition', label: 'Recognition' },
  { id: 'passport', label: 'Digital Design Passport' },
];

function modalFromPath(path: string): ProfileDialogMode | null {
  if (path === '/profile/edit') return 'edit';
  if (path === '/profile/preview') return 'preview';
  return null;
}

function tabFromHash(hash: string): ProfileTabId | null {
  switch (hash.replace(/^#/, '')) {
    case 'about':
      return 'overview';
    case 'experience':
      return 'experience';
    case 'skills':
      return 'skills';
    case 'recognition':
    case 'achievements':
      return 'recognition';
    case 'passport':
      return 'passport';
    default:
      return null;
  }
}

function ProfileTabs({
  active,
  onChange,
}: {
  active: ProfileTabId;
  onChange: (tab: ProfileTabId) => void;
}) {
  return (
    <div
      role="tablist"
      aria-label="Profile sections"
      className="flex flex-wrap items-center gap-x-1 overflow-x-auto border-b border-border sm:col-span-2 lg:col-span-12"
    >
      {PROFILE_TABS.map((tab) => {
        const selected = tab.id === active;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`profile-tab-${tab.id}`}
            aria-selected={selected}
            aria-controls={`profile-panel-${tab.id}`}
            onClick={() => onChange(tab.id)}
            className={cn(
              '-mb-px whitespace-nowrap border-b-2 px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              selected
                ? 'border-primary text-foreground'
                : 'border-transparent text-muted-foreground hover:border-border hover:text-foreground',
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

function ProfileTabPanel({
  id,
  active,
  gridId,
  children,
}: {
  id: ProfileTabId;
  active: ProfileTabId;
  gridId?: string;
  children: ReactNode;
}) {
  return (
    <div
      role="tabpanel"
      id={`profile-panel-${id}`}
      aria-labelledby={`profile-tab-${id}`}
      hidden={active !== id}
      className="sm:col-span-2 lg:col-span-12"
    >
      <DashboardGrid id={gridId}>{children}</DashboardGrid>
    </div>
  );
}

/**
 * Profile: a premium professional designer identity interface. The editorial
 * header consolidates portrait, title, specializations and availability, then
 * structured tabs separate biography, featured work, rank, experience, skills,
 * recognition and the Digital Design Passport.
 */
export function ProfilePage({ path = '/profile' }: { path?: string } = {}) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<ProfileTabId>('overview');
  const [modal, setModal] = useState<ProfileDialogMode | null>(() =>
    modalFromPath(path),
  );
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setModal(modalFromPath(path));
    if (typeof window === 'undefined') return;
    const hashedTab = tabFromHash(window.location.hash);
    if (hashedTab) setActiveTab(hashedTab);
  }, [path]);

  useEffect(() => {
    if (!saved) return;
    const timer = window.setTimeout(() => setSaved(false), 2600);
    return () => window.clearTimeout(timer);
  }, [saved]);

  if (path.startsWith('/profile/credits')) {
    return <DesignCreditsPage path={path} />;
  }

  function closeModal() {
    setModal(null);
    if (path !== '/profile') navigate('/profile');
  }

  return (
    <PageShell title="Profile" layout="wide" hideHeader>
      <DashboardGrid>
        <ProfileIdentityPanel />
        <ProfileStatsRow />
        <ProfileTabs active={activeTab} onChange={setActiveTab} />

        <ProfileTabPanel id="overview" active={activeTab}>
          <div className="flex min-w-0 flex-col gap-4 sm:col-span-2 lg:col-span-8">
            <BiographyPanel id="about" />
            <FeaturedWorkPanel />
          </div>
          <div className="flex min-w-0 flex-col gap-4 sm:col-span-2 lg:col-span-4">
            <DesignerRankPanel />
            <ProfessionalDetailsPanel />
            <VerificationStatusPanel />
          </div>
        </ProfileTabPanel>

        <ProfileTabPanel id="experience" active={activeTab}>
          <ProfessionalExperiencePanel id="experience" />
          <EducationPanel />
          <ProfessionalTimelinePanel />
        </ProfileTabPanel>

        <ProfileTabPanel id="skills" active={activeTab}>
          <SkillsExpertisePanel id="skills" />
        </ProfileTabPanel>

        <ProfileTabPanel
          id="recognition"
          active={activeTab}
          gridId="recognition"
        >
          <AwardsAchievementsPanel id="achievements" />
          <CreativeRecognitionPanel />
        </ProfileTabPanel>

        <ProfileTabPanel id="passport" active={activeTab}>
          <DigitalPassportPanel id="passport" />
          <VerifiedContributionsPanel />
          <ContributionLedgerPanel />
          <BrandCollaborationsPanel />
        </ProfileTabPanel>
      </DashboardGrid>

      {modal === 'edit' ? (
        <ProfileEditDialog
          onClose={closeModal}
          onSaved={() => {
            setSaved(true);
            closeModal();
          }}
        />
      ) : null}
      {modal === 'preview' ? (
        <ProfilePreviewDialog onClose={closeModal} />
      ) : null}
      {saved ? (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-[110] flex items-center gap-2 rounded-button border border-border bg-card px-3.5 py-2.5 text-xs font-medium text-foreground shadow-card"
        >
          <Check aria-hidden="true" className="size-3.5 text-success-text" />
          Profile details saved
        </div>
      ) : null}
    </PageShell>
  );
}
