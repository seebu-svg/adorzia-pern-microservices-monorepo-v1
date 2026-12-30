import {
  Bell,
  Check,
  CreditCard,
  Palette,
  ShieldCheck,
  UserRound,
  type LucideIcon,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import {
  Badge,
  Button,
  DashboardCard,
  DashboardGrid,
  PageShell,
  Tabs,
  cn,
} from '@adorzia/ui';

import { SwatchRibbon, TextureSurface } from '../components/editorial';
import { DESIGNER } from '../components/navigation/data';
import { ThemeToggle } from '../components/ThemeToggle';
import type { MeAvailability } from '../data/meWorkspace';
import { usePersistedState } from '../hooks/usePersistedState';
import { availabilityMeta, useProfileStore } from '../stores/useProfileStore';

type SettingsTab =
  | 'profile'
  | 'account'
  | 'notifications'
  | 'payouts'
  | 'appearance';

const SETTINGS_TABS: readonly {
  id: SettingsTab;
  label: string;
  icon: LucideIcon;
}[] = [
  { id: 'profile', label: 'Profile', icon: UserRound },
  { id: 'account', label: 'Account', icon: ShieldCheck },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'payouts', label: 'Payouts', icon: CreditCard },
  { id: 'appearance', label: 'Appearance', icon: Palette },
];

const INPUT_CLASS =
  'h-9 w-full rounded-button border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

const THEME_PREVIEWS: readonly {
  id: string;
  label: string;
  description: string;
  surface: string;
  text: string;
  muted: string;
  accent: string;
  bar: string;
  swatches: readonly string[];
}[] = [
  {
    id: 'light',
    label: 'Light',
    description: 'Ivory canvas with charcoal ink and burgundy accents.',
    surface: 'border-[#e6e0d8] bg-[#faf8f5]',
    text: 'text-[#1c1c1c]',
    muted: 'text-[#6b6259]',
    accent: 'bg-[#800020]',
    bar: 'bg-[#c6a76d]',
    swatches: ['#800020', '#C6A76D', '#1C1C1C', '#FFFFFF'],
  },
  {
    id: 'dark',
    label: 'Dark',
    description: 'Charcoal canvas with champagne gold highlights.',
    surface: 'border-[#2c2c2c] bg-[#141414]',
    text: 'text-[#f3ede3]',
    muted: 'text-[#a89f95]',
    accent: 'bg-[#c6a76d]',
    bar: 'bg-[#800020]',
    swatches: ['#C6A76D', '#800020', '#F3EDE3', '#141414'],
  },
  {
    id: 'system',
    label: 'System',
    description: 'Follows your device light or dark preference.',
    surface:
      'border-border bg-gradient-to-r from-[#faf8f5] via-[#d8cfc4] to-[#141414]',
    text: 'text-foreground',
    muted: 'text-muted-foreground',
    accent: 'bg-[#800020]',
    bar: 'bg-[#c6a76d]',
    swatches: ['#800014', '#C6A76D', '#F3EDE3', '#141414'],
  },
];

interface ToggleRowProps {
  label: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

function ToggleRow({ label, description, checked, onChange }: ToggleRowProps) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-button border border-border bg-background/60 px-4 py-3">
      <div className="min-w-0">
        <p className="text-sm font-medium text-foreground">{label}</p>
        <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative mt-0.5 inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          checked ? 'border-primary bg-primary' : 'border-border bg-muted',
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            'inline-block size-4 rounded-full bg-background shadow-sm transition-transform',
            checked ? 'translate-x-[18px]' : 'translate-x-0.5',
          )}
        />
      </button>
    </div>
  );
}

/** Settings: account, workspace, notification, payout and appearance controls. */
export function SettingsPage() {
  const [tab, setTab] = useState<SettingsTab>('profile');
  const [savedNotice, setSavedNotice] = useState('');
  const [name, setName] = usePersistedState(
    'adorzia.studio.settings.name',
    DESIGNER.name,
  );
  const [handle, setHandle] = usePersistedState(
    'adorzia.studio.settings.handle',
    DESIGNER.handle,
  );
  const [studio, setStudio] = usePersistedState(
    'adorzia.studio.settings.studio',
    DESIGNER.studio,
  );
  const [location, setLocation] = usePersistedState(
    'adorzia.studio.settings.location',
    DESIGNER.location,
  );
  const availability = useProfileStore((state) => state.availability);
  const setAvailability = useProfileStore((state) => state.setAvailability);
  const [emailAlerts, setEmailAlerts] = usePersistedState(
    'adorzia.studio.settings.emailAlerts',
    true,
  );
  const [reviewAlerts, setReviewAlerts] = usePersistedState(
    'adorzia.studio.settings.reviewAlerts',
    true,
  );
  const [collabAlerts, setCollabAlerts] = usePersistedState(
    'adorzia.studio.settings.collabAlerts',
    true,
  );
  const [payoutAlerts, setPayoutAlerts] = usePersistedState(
    'adorzia.studio.settings.payoutAlerts',
    true,
  );
  const [publicProfile, setPublicProfile] = usePersistedState(
    'adorzia.studio.settings.publicProfile',
    true,
  );
  const [twoFactor, setTwoFactor] = usePersistedState(
    'adorzia.studio.settings.twoFactor',
    true,
  );

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSavedNotice('Workspace settings saved.');
  }

  return (
    <PageShell
      title="Settings"
      description="Account and workspace management for your Studio profile, notifications, payouts and appearance."
      layout="centered"
      meta={<Badge variant="muted">Workspace</Badge>}
      actions={
        <Button
          type="submit"
          form="studio-settings-form"
          variant="primary"
          size="sm"
        >
          <Check aria-hidden="true" className="size-3.5" />
          Save changes
        </Button>
      }
    >
      <form
        id="studio-settings-form"
        onSubmit={handleSave}
        className="flex flex-col gap-4"
      >
        {savedNotice ? (
          <p
            role="status"
            className="inline-flex items-center gap-2 rounded-button border border-success/30 bg-success/10 px-3 py-2 text-xs font-medium text-success-text"
          >
            <Check aria-hidden="true" className="size-3.5" />
            {savedNotice}
          </p>
        ) : null}

        <Tabs
          ariaLabel="Settings sections"
          value={tab}
          onChange={(value) => {
            setTab(value as SettingsTab);
            setSavedNotice('');
          }}
          items={SETTINGS_TABS.map((item) => ({
            id: item.id,
            label: item.label,
          }))}
        />

        <DashboardGrid>
          {tab === 'profile' ? (
            <>
              <DashboardCard
                span={12}
                eyebrow="Live preview"
                title="Profile preview"
                description="A quick look at how your identity appears across Studio."
              >
                <div className="flex flex-wrap items-center gap-4 rounded-button border border-border bg-background/60 p-4">
                  <span
                    aria-hidden="true"
                    className="inline-flex size-14 shrink-0 items-center justify-center rounded-full border-2 border-accent/50 bg-accent/10 font-display text-lg font-semibold text-gold-text ring-2 ring-accent/20"
                  >
                    {DESIGNER.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-lg font-semibold text-foreground">
                      {name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {handle} · {studio} · {location}
                    </p>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      Availability:{' '}
                      {availabilityMeta(availability).availabilityLabel}
                    </p>
                  </div>
                  <Badge variant="gold" className="ml-auto">
                    {DESIGNER.verification.label}
                  </Badge>
                </div>
              </DashboardCard>
              <DashboardCard
                span={8}
                eyebrow="Public identity"
                title="Designer profile"
                description="Shown on your public profile and brand brief responses."
              >
                <TextureSurface texture="paper" className="p-4 shadow-none">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="flex flex-col gap-1 text-xs">
                      <span className="font-medium text-muted-foreground">
                        Full name
                      </span>
                      <input
                        type="text"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        className={INPUT_CLASS}
                      />
                    </label>
                    <label className="flex flex-col gap-1 text-xs">
                      <span className="font-medium text-muted-foreground">
                        Handle
                      </span>
                      <input
                        type="text"
                        value={handle}
                        onChange={(event) => setHandle(event.target.value)}
                        className={INPUT_CLASS}
                      />
                    </label>
                    <label className="flex flex-col gap-1 text-xs">
                      <span className="font-medium text-muted-foreground">
                        Studio
                      </span>
                      <input
                        type="text"
                        value={studio}
                        onChange={(event) => setStudio(event.target.value)}
                        className={INPUT_CLASS}
                      />
                    </label>
                    <label className="flex flex-col gap-1 text-xs">
                      <span className="font-medium text-muted-foreground">
                        Location
                      </span>
                      <input
                        type="text"
                        value={location}
                        onChange={(event) => setLocation(event.target.value)}
                        className={INPUT_CLASS}
                      />
                    </label>
                    <label className="flex flex-col gap-1 text-xs sm:col-span-2">
                      <span className="font-medium text-muted-foreground">
                        Availability
                      </span>
                      <select
                        value={availability}
                        onChange={(event) =>
                          setAvailability(event.target.value as MeAvailability)
                        }
                        className={INPUT_CLASS}
                      >
                        <option value="available">
                          Available for commissions
                        </option>
                        <option value="busy">
                          Busy with current collection
                        </option>
                        <option value="away">Away</option>
                      </select>
                    </label>
                  </div>
                </TextureSurface>
              </DashboardCard>
              <DashboardCard
                span={4}
                eyebrow="Visibility"
                title="Public profile"
                description="Control how brands and editors discover your studio."
              >
                <div className="flex flex-col gap-3">
                  <ToggleRow
                    label="Public profile"
                    description="Allow brands to discover your portfolio and briefs."
                    checked={publicProfile}
                    onChange={setPublicProfile}
                  />
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Verification status: {DESIGNER.verification.label}.{' '}
                    {DESIGNER.verification.detail}.
                  </p>
                </div>
              </DashboardCard>
            </>
          ) : null}

          {tab === 'account' ? (
            <DashboardCard
              span={12}
              eyebrow="Account"
              title="Security and access"
              description="Protect your Studio account and connected services."
            >
              <TextureSurface texture="paper" className="p-4 shadow-none">
                <div className="flex flex-col gap-3">
                  <ToggleRow
                    label="Two-factor authentication"
                    description="Require a verification code when signing in on a new device."
                    checked={twoFactor}
                    onChange={setTwoFactor}
                  />
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-button border border-border bg-background/60 px-4 py-3">
                      <p className="text-sm font-medium text-foreground">
                        Email address
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {handle}@maisonokafor.com
                      </p>
                    </div>
                    <div className="rounded-button border border-border bg-background/60 px-4 py-3">
                      <p className="text-sm font-medium text-foreground">
                        Connected workspace
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        Adorzia Studio · Maison Okafor
                      </p>
                    </div>
                  </div>
                </div>
              </TextureSurface>
            </DashboardCard>
          ) : null}

          {tab === 'notifications' ? (
            <DashboardCard
              span={12}
              eyebrow="Notifications"
              title="Activity preferences"
              description="Choose which Studio updates reach your inbox."
            >
              <TextureSurface texture="paper" className="p-4 shadow-none">
                <div className="flex flex-col gap-3">
                  <ToggleRow
                    label="Email alerts"
                    description="Weekly workspace summary and important account updates."
                    checked={emailAlerts}
                    onChange={setEmailAlerts}
                  />
                  <ToggleRow
                    label="Review alerts"
                    description="StyleBox and publication review milestones."
                    checked={reviewAlerts}
                    onChange={setReviewAlerts}
                  />
                  <ToggleRow
                    label="Collaboration alerts"
                    description="New brand invitations, team requests and mentions."
                    checked={collabAlerts}
                    onChange={setCollabAlerts}
                  />
                  <ToggleRow
                    label="Payout alerts"
                    description="Milestone approvals and payout transfers."
                    checked={payoutAlerts}
                    onChange={setPayoutAlerts}
                  />
                </div>
              </TextureSurface>
            </DashboardCard>
          ) : null}

          {tab === 'payouts' ? (
            <DashboardCard
              span={12}
              eyebrow="Payouts"
              title="Payout account"
              description="Where Adorzia sends cleared earnings."
            >
              <TextureSurface texture="paper" className="p-4 shadow-none">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1 text-xs">
                    <span className="font-medium text-muted-foreground">
                      Account holder
                    </span>
                    <input
                      type="text"
                      defaultValue={DESIGNER.name}
                      className={INPUT_CLASS}
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-xs">
                    <span className="font-medium text-muted-foreground">
                      Bank account
                    </span>
                    <input
                      type="text"
                      defaultValue="GTB ···· 4021"
                      className={INPUT_CLASS}
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-xs">
                    <span className="font-medium text-muted-foreground">
                      Currency
                    </span>
                    <select className={INPUT_CLASS} defaultValue="EUR">
                      <option value="EUR">EUR · Euro</option>
                      <option value="GBP">GBP · British Pound</option>
                      <option value="USD">USD · US Dollar</option>
                    </select>
                  </label>
                  <label className="flex flex-col gap-1 text-xs">
                    <span className="font-medium text-muted-foreground">
                      Payout schedule
                    </span>
                    <select className={INPUT_CLASS} defaultValue="monthly">
                      <option value="monthly">Monthly</option>
                      <option value="milestone">On milestone approval</option>
                    </select>
                  </label>
                </div>
              </TextureSurface>
            </DashboardCard>
          ) : null}

          {tab === 'appearance' ? (
            <DashboardCard
              span={12}
              eyebrow="Appearance"
              title="Theme"
              description="Light, dark or follow your system preference. Your choice is saved automatically."
            >
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-button border border-border bg-background/60 px-4 py-3">
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Workspace theme
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Applies across every Studio workspace view.
                  </p>
                </div>
                <ThemeToggle />
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {THEME_PREVIEWS.map((preview) => (
                  <div
                    key={preview.id}
                    className={cn('rounded-card border p-3', preview.surface)}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className={cn('text-xs font-semibold', preview.text)}>
                        {preview.label}
                      </p>
                      <SwatchRibbon colors={preview.swatches} size="xs" />
                    </div>
                    <div className="mt-2 flex items-center gap-1.5">
                      <span
                        aria-hidden="true"
                        className={cn('h-2 w-10 rounded-full', preview.accent)}
                      />
                      <span
                        aria-hidden="true"
                        className={cn('h-2 flex-1 rounded-full', preview.bar)}
                      />
                    </div>
                    <p
                      className={cn(
                        'mt-2 text-[10px] leading-relaxed',
                        preview.muted,
                      )}
                    >
                      {preview.description}
                    </p>
                  </div>
                ))}
              </div>
            </DashboardCard>
          ) : null}
        </DashboardGrid>
      </form>
    </PageShell>
  );
}
