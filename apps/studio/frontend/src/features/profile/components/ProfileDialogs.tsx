import {
  Award,
  BadgeCheck,
  Check,
  MapPin,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { Badge, buttonVariants, cn, type DashboardTone } from '@adorzia/ui';

import {
  DESIGNER_PROFILE_MEDIA,
  PROFILE_VERIFICATION,
} from '../../../data/designerProfile';
import { ME_AVAILABILITY_OPTIONS } from '../../../data/meWorkspace';
import { CURRENT_DESIGNER_RANKING } from '../../../data/rankings';
import { STUDIO_HEROES } from '../../../data/studioImagery';
import { saveOwnerProfile } from '../../../services/repositories/profileRepository';
import { PortfolioCover } from '../../portfolio/components/PortfolioCover';
import { getCoverMedia } from '../../portfolio/model/portfolio';
import { usePortfolioStore } from '../../portfolio/store/usePortfolioStore';
import {
  useProfileStore,
  type EditableProfile,
  type EditableSocialLinks,
} from '../../../stores/useProfileStore';

export type ProfileDialogMode = 'edit' | 'preview';

type BadgeVariant =
  | 'default'
  | 'muted'
  | 'gold'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info';

const AVAILABILITY_BADGE: Record<DashboardTone, BadgeVariant> = {
  primary: 'default',
  accent: 'gold',
  info: 'info',
  success: 'success',
  warning: 'warning',
  danger: 'danger',
  muted: 'muted',
};

const FIELD_CLASS =
  'mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

const SOCIAL_FIELDS: readonly {
  key: keyof EditableSocialLinks;
  label: string;
  placeholder: string;
}[] = [
  {
    key: 'website',
    label: 'Portfolio website',
    placeholder: 'https://yourstudio.com',
  },
  {
    key: 'instagram',
    label: 'Instagram',
    placeholder: 'https://instagram.com/handle',
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    placeholder: 'https://linkedin.com/in/handle',
  },
  {
    key: 'behance',
    label: 'Behance',
    placeholder: 'https://behance.net/handle',
  },
];

function DialogFrame({
  label,
  title,
  description,
  wide = false,
  onClose,
  children,
}: {
  label: string;
  title: string;
  description: string;
  wide?: boolean;
  onClose: () => void;
  children: ReactNode;
}) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/45 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className={cn(
          'max-h-[90vh] w-full overflow-y-auto rounded-2xl border border-border bg-card p-5 shadow-2xl sm:p-6',
          wide ? 'max-w-3xl' : 'max-w-2xl',
        )}
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="font-display text-lg font-semibold text-foreground">
              {title}
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">{description}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="size-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

/** Consolidated editor for identity, biography, specializations, availability and links. */
export function ProfileEditDialog({
  onClose,
  onSaved,
}: {
  onClose: () => void;
  onSaved: () => void;
}) {
  const storedProfile = useProfileStore((state) => state.profile);
  const storedAvailability = useProfileStore((state) => state.availability);
  const setAvailability = useProfileStore((state) => state.setAvailability);
  const updateProfile = useProfileStore((state) => state.updateProfile);
  const [draft, setDraft] = useState<EditableProfile>(() => ({
    ...storedProfile,
    specializations: [...storedProfile.specializations],
    socialLinks: { ...storedProfile.socialLinks },
  }));
  const [draftAvailability, setDraftAvailability] =
    useState(storedAvailability);

  function updateField<K extends keyof EditableProfile>(
    key: K,
    value: EditableProfile[K],
  ) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  function updateSocial(key: keyof EditableSocialLinks, value: string) {
    setDraft((current) => ({
      ...current,
      socialLinks: { ...current.socialLinks, [key]: value },
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    updateProfile(draft);
    setAvailability(draftAvailability);
    void saveOwnerProfile(draft, draftAvailability).catch(() => undefined);
    onSaved();
  }

  return (
    <DialogFrame
      label="Edit profile"
      title="Edit profile"
      description="Keep your professional identity, biography and links up to date."
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <fieldset className="space-y-3">
          <legend className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Identity
          </legend>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-xs font-medium text-foreground">
              Full name
              <input
                required
                value={draft.name}
                onChange={(event) => updateField('name', event.target.value)}
                className={FIELD_CLASS}
              />
            </label>
            <label className="block text-xs font-medium text-foreground">
              Professional title
              <input
                required
                value={draft.professionalTitle}
                onChange={(event) =>
                  updateField('professionalTitle', event.target.value)
                }
                className={FIELD_CLASS}
              />
              <span className="mt-1 block text-[11px] font-normal text-muted-foreground">
                Your job title. Adorzia ranks are earned separately through
                evaluated StyleBoxes.
              </span>
            </label>
            <label className="block text-xs font-medium text-foreground">
              Studio or practice
              <input
                required
                value={draft.studio}
                onChange={(event) => updateField('studio', event.target.value)}
                className={FIELD_CLASS}
              />
            </label>
            <label className="block text-xs font-medium text-foreground">
              Location
              <input
                required
                value={draft.location}
                onChange={(event) =>
                  updateField('location', event.target.value)
                }
                className={FIELD_CLASS}
              />
            </label>
            <label className="block text-xs font-medium text-foreground sm:col-span-2">
              Profile handle
              <input
                required
                value={draft.handle}
                onChange={(event) => updateField('handle', event.target.value)}
                className={FIELD_CLASS}
              />
            </label>
          </div>
        </fieldset>

        <fieldset className="space-y-3">
          <legend className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Biography
          </legend>
          <label className="block text-xs font-medium text-foreground">
            Headline
            <input
              required
              value={draft.headline}
              onChange={(event) => updateField('headline', event.target.value)}
              className={FIELD_CLASS}
            />
          </label>
          <label className="block text-xs font-medium text-foreground">
            Professional biography
            <textarea
              required
              minLength={30}
              rows={5}
              value={draft.biography}
              onChange={(event) => updateField('biography', event.target.value)}
              className="mt-1.5 w-full rounded-lg border border-border bg-background p-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <span className="mt-1 block text-right text-[10px] font-normal text-muted-foreground">
              {draft.biography.length} characters · Separate paragraphs with a
              blank line.
            </span>
          </label>
        </fieldset>

        <fieldset className="space-y-3">
          <legend className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Creative specializations
          </legend>
          <ul className="flex flex-col gap-2">
            {draft.specializations.map((value, index) => (
              <li key={index} className="flex items-center gap-2">
                <input
                  aria-label={`Specialization ${index + 1}`}
                  value={value}
                  placeholder="e.g. Eveningwear"
                  onChange={(event) =>
                    updateField(
                      'specializations',
                      draft.specializations.map((item, itemIndex) =>
                        itemIndex === index ? event.target.value : item,
                      ),
                    )
                  }
                  className="h-10 min-w-0 flex-1 rounded-lg border border-border bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
                <button
                  type="button"
                  aria-label={`Remove specialization ${index + 1}`}
                  disabled={draft.specializations.length <= 1}
                  onClick={() =>
                    updateField(
                      'specializations',
                      draft.specializations.filter(
                        (_, itemIndex) => itemIndex !== index,
                      ),
                    )
                  }
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-error/50 hover:text-error-text disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Trash2 aria-hidden="true" className="size-3.5" />
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() =>
              updateField('specializations', [...draft.specializations, ''])
            }
            className="inline-flex items-center gap-1 text-xs font-medium text-link underline-offset-4 hover:underline"
          >
            <Plus aria-hidden="true" className="size-3.5" />
            Add specialization
          </button>
        </fieldset>

        <fieldset className="space-y-3">
          <legend className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Availability
          </legend>
          <div
            role="group"
            aria-label="Profile availability"
            className="grid max-w-sm grid-cols-3 gap-1.5 rounded-button border border-border bg-background/60 p-1"
          >
            {ME_AVAILABILITY_OPTIONS.map((option) => {
              const active = option.id === draftAvailability;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDraftAvailability(option.id)}
                  className={cn(
                    'rounded-button px-2.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    active
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'text-muted-foreground hover:bg-background hover:text-foreground',
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
          <p className="text-[11px] text-muted-foreground">
            Shown publicly as your current commissioning status.
          </p>
        </fieldset>

        <fieldset className="space-y-3">
          <legend className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Social links
          </legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {SOCIAL_FIELDS.map((field) => (
              <label
                key={field.key}
                className="block text-xs font-medium text-foreground"
              >
                {field.label}
                <input
                  inputMode="url"
                  value={draft.socialLinks[field.key]}
                  placeholder={field.placeholder}
                  onChange={(event) =>
                    updateSocial(field.key, event.target.value)
                  }
                  className={FIELD_CLASS}
                />
              </label>
            ))}
          </div>
        </fieldset>

        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-border px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Cancel
          </button>
          <button
            className={buttonVariants({ variant: 'primary', size: 'sm' })}
          >
            <Check aria-hidden="true" className="size-3.5" />
            Save profile
          </button>
        </div>
      </form>
    </DialogFrame>
  );
}

/** Public-facing preview of the designer identity as brands and editors see it. */
export function ProfilePreviewDialog({ onClose }: { onClose: () => void }) {
  const profile = useProfileStore((state) => state.profile);
  const availability = useProfileStore((state) => state.availability);
  const projects = usePortfolioStore((state) => state.projects);
  const current =
    ME_AVAILABILITY_OPTIONS.find((option) => option.id === availability) ??
    ME_AVAILABILITY_OPTIONS[0]!;
  const paragraphs = profile.biography
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
  const publicProjects = projects.filter(
    (project) => project.visibility === 'public',
  );
  const highlights = [
    ...publicProjects.filter((project) => project.featured),
    ...publicProjects.filter((project) => !project.featured),
  ].slice(0, 3);

  return (
    <DialogFrame
      label="Public profile preview"
      title="Public profile preview"
      description="How brands, editors and collaborators see your professional identity."
      wide
      onClose={onClose}
    >
      <div className="overflow-hidden rounded-xl border border-border">
        <div className="relative h-28 sm:h-36">
          <img
            src={STUDIO_HEROES.profile.src}
            alt={STUDIO_HEROES.profile.alt}
            loading="lazy"
            decoding="async"
            className="size-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent"
          />
          <p className="absolute bottom-3 left-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/85">
            Profile · Public view
          </p>
        </div>
        <div className="bg-background/40 px-4 pb-5 sm:px-5">
          <div className="-mt-10 flex flex-wrap items-end gap-3">
            <img
              src={DESIGNER_PROFILE_MEDIA.profileImage}
              alt={`Portrait of ${profile.name}`}
              loading="lazy"
              decoding="async"
              className="size-20 shrink-0 rounded-2xl border-4 border-card object-cover shadow-card"
            />
            <div className="min-w-0 pb-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-lg font-semibold text-foreground">
                  {profile.name}
                </h3>
                <Badge variant="gold">
                  <BadgeCheck aria-hidden="true" className="size-3.5" />
                  {PROFILE_VERIFICATION.status}
                </Badge>
              </div>
              <p className="mt-0.5 text-xs text-muted-foreground">
                <span className="font-medium text-foreground">
                  {profile.professionalTitle}
                </span>{' '}
                · {profile.studio}
              </p>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Badge variant="muted">
              <MapPin aria-hidden="true" className="size-3" />
              {profile.location}
            </Badge>
            <Badge variant="muted">
              <Award aria-hidden="true" className="size-3" />
              Adorzia rank · {CURRENT_DESIGNER_RANKING.achieved.title}
            </Badge>
            <Badge variant={AVAILABILITY_BADGE[current.tone]}>
              {current.availabilityLabel}
            </Badge>
          </div>
          <p className="mt-4 text-sm font-medium text-foreground">
            {profile.headline}
          </p>
          <div className="mt-2 flex flex-col gap-2">
            {paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-xs leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </div>
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {profile.specializations.map((specialization) => (
              <li key={specialization}>
                <Badge variant="muted">{specialization}</Badge>
              </li>
            ))}
          </ul>
          {highlights.length > 0 ? (
            <div className="mt-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Featured creative work
              </p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {highlights.map((project) => (
                  <PortfolioCover
                    key={project.id}
                    title={project.title}
                    categoryId={project.categoryId}
                    media={getCoverMedia(project.media)}
                    aspectClassName="aspect-square"
                    className="rounded-lg"
                  />
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </DialogFrame>
  );
}
