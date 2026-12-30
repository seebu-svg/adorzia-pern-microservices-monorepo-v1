import {
  Award,
  BadgeCheck,
  CalendarClock,
  ChevronDown,
  Globe,
  LogOut,
  Settings,
  UserRound,
  type LucideIcon,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { hostFromPublicUrl } from '@adorzia/types';
import { cn, Link } from '@adorzia/ui';

import { ThemeToggle } from '../ThemeToggle';
import {
  availabilityMeta,
  useProfileStore,
} from '../../stores/useProfileStore';
import { DesignerAvatar } from './DesignerAvatar';
import { NavigationDropdown } from './NavigationDropdown';
import { DESIGNER } from './data';
import { PANEL_DIVIDER } from './styles';
import { logout } from '../../services/auth';
import { appUrls } from '../../utils/env';

const DISCOVERY_HOST = hostFromPublicUrl(appUrls.discovery);

interface MenuLinkProps {
  to: string;
  icon: LucideIcon;
  label: string;
  description: string;
  iconClassName?: string;
  trailing?: ReactNode;
  onSelect: () => void;
}

function MenuLink({
  to,
  icon: Icon,
  label,
  description,
  iconClassName,
  trailing,
  onSelect,
}: MenuLinkProps) {
  return (
    <Link
      to={to}
      onClick={onSelect}
      className="flex items-center gap-3 rounded-button px-2.5 py-2 transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Icon
        aria-hidden="true"
        className={cn('size-4 shrink-0 text-muted-foreground', iconClassName)}
      />
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-medium text-foreground">
          {label}
        </span>
        <span className="block truncate text-[11px] text-muted-foreground">
          {description}
        </span>
      </span>
      {trailing}
    </Link>
  );
}

const AVAILABILITY_DOT_CLASS = {
  available: 'bg-success',
  busy: 'bg-warning',
  away: 'bg-muted-foreground',
} as const;

/** Designer account dropdown: profile, portfolio, progress, verification and appearance. */
export function AccountMenu() {
  const { level, verification } = DESIGNER;
  const availability = useProfileStore((state) => state.availability);
  const availabilityCopy = availabilityMeta(availability);

  return (
    <NavigationDropdown
      label="Account menu"
      align="right"
      panelClassName="w-[min(22rem,calc(100vw-2rem))]"
      trigger={({ open, toggle, triggerId, panelId }) => (
        <button
          id={triggerId}
          type="button"
          onClick={toggle}
          aria-label={`Account menu for ${DESIGNER.name}, ${availabilityCopy.availabilityLabel}`}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={open ? panelId : undefined}
          className={cn(
            'flex items-center gap-2 rounded-button p-1 pl-1.5 pr-1.5 text-left transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:gap-2.5 sm:pr-2',
            open && 'bg-background',
          )}
        >
          <DesignerAvatar
            initials={DESIGNER.initials}
            availability={availability}
          />
          <span className="hidden flex-col items-start leading-tight lg:flex">
            <span className="text-[13px] font-medium text-foreground">
              {DESIGNER.name}
            </span>
            <span className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <span
                className={cn(
                  'size-1.5 rounded-full',
                  AVAILABILITY_DOT_CLASS[availability],
                )}
                aria-hidden="true"
              />
              {availabilityCopy.label}
            </span>
          </span>
          <ChevronDown
            aria-hidden="true"
            className={cn(
              'hidden size-4 shrink-0 text-muted-foreground transition-transform duration-200 lg:block',
              open && 'rotate-180',
            )}
          />
        </button>
      )}
    >
      {({ close }) => (
        <div className="flex flex-col">
          <div className="flex items-start gap-3 rounded-button bg-background/60 p-3">
            <DesignerAvatar
              initials={DESIGNER.initials}
              size="lg"
              availability={availability}
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <p className="truncate text-sm font-semibold text-foreground">
                  {DESIGNER.name}
                </p>
                <BadgeCheck
                  aria-label={verification.label}
                  className="size-4 shrink-0 text-accent"
                />
              </div>
              <p className="truncate text-xs text-muted-foreground">
                {DESIGNER.role} · {DESIGNER.studio}
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <span
                  className={cn(
                    'size-1.5 shrink-0 rounded-full',
                    AVAILABILITY_DOT_CLASS[availability],
                  )}
                  aria-hidden="true"
                />
                {availabilityCopy.availabilityLabel}
              </p>
            </div>
          </div>

          <div className={PANEL_DIVIDER} />

          <div className="flex flex-col gap-0.5">
            <MenuLink
              to="/profile"
              icon={UserRound}
              label="Professional profile"
              description={`${DESIGNER.role} · ${DESIGNER.location}`}
              onSelect={close}
            />
            <MenuLink
              to="/portfolio/designs"
              icon={Globe}
              label="Public portfolio"
              description={`${DISCOVERY_HOST}/@${DESIGNER.handle}`}
              onSelect={close}
            />
            <MenuLink
              to="/profile"
              icon={CalendarClock}
              label="Availability"
              description={`${DESIGNER.openSlots} open commission slots`}
              trailing={
                <span
                  className={cn(
                    'size-2 shrink-0 rounded-full',
                    AVAILABILITY_DOT_CLASS[availability],
                  )}
                  aria-hidden="true"
                />
              }
              onSelect={close}
            />
          </div>

          <div className={PANEL_DIVIDER} />

          <div className="rounded-button border border-border bg-background/50 p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-xs font-medium text-foreground">
                <Award aria-hidden="true" className="size-3.5 text-accent" />
                Designer progress
              </span>
              <span className="text-[11px] font-medium text-gold-text">
                {level.title}
              </span>
            </div>
            <div
              className="mt-2 h-1.5 overflow-hidden rounded-full bg-border"
              role="progressbar"
              aria-label="Designer level progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={level.progress}
            >
              <div
                className="h-full rounded-full bg-accent transition-[width] duration-300"
                style={{ width: `${level.progress}%` }}
              />
            </div>
            <p className="mt-1.5 text-[11px] text-muted-foreground">
              {level.tier} · {level.points.toLocaleString('en-US')} /{' '}
              {level.nextLevelPoints.toLocaleString('en-US')} SC to{' '}
              {level.nextLevel}
            </p>
          </div>

          <div className={PANEL_DIVIDER} />

          <div className="flex flex-col gap-0.5">
            <MenuLink
              to="/profile"
              icon={BadgeCheck}
              iconClassName="text-accent"
              label={verification.label}
              description={verification.detail}
              trailing={
                <span className="rounded-full border border-accent/40 bg-accent/15 px-2 py-0.5 text-[10px] font-medium text-gold-text">
                  Verified
                </span>
              }
              onSelect={close}
            />
            <MenuLink
              to="/settings"
              icon={Settings}
              label="Account settings"
              description="Security, billing and workspace preferences"
              onSelect={close}
            />
          </div>

          <div className={PANEL_DIVIDER} />

          <div className="flex items-center justify-between gap-3 px-2.5 py-1.5">
            <div>
              <p className="text-xs font-medium text-foreground">Appearance</p>
              <p className="text-[11px] text-muted-foreground">
                Light, dark or system
              </p>
            </div>
            <ThemeToggle />
          </div>

          <div className={PANEL_DIVIDER} />

          <button
            type="button"
            onClick={() => {
              close();
              logout();
            }}
            className="flex w-full items-center gap-2.5 rounded-button px-2.5 py-2 text-sm font-medium text-error-text transition-colors hover:bg-error/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <LogOut aria-hidden="true" className="size-4 shrink-0" />
            Sign out
          </button>
        </div>
      )}
    </NavigationDropdown>
  );
}
