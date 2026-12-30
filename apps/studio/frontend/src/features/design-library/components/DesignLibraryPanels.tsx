import {
  FileText,
  FolderOpen,
  Layers,
  LayoutGrid,
  List,
  Palette,
  Search,
  Upload,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useRef, type FormEvent } from 'react';
import {
  Badge,
  Button,
  DashboardCard,
  Link,
  MetricCard,
  Tabs,
  buttonVariants,
  cn,
  useAppDrawer,
  type ContextualDrawerContent,
} from '@adorzia/ui';

import {
  EditorialCard,
  EditorialEmpty,
  Moodboard,
  SwatchRibbon,
  TextureSurface,
} from '../../../components/editorial';
import {
  STUDIO_ILLUSTRATIONS,
  STUDIO_MOODBOARD_TILES,
  getLibraryAssetImagery,
} from '../../../data/studioImagery';
import { useProjectsStore } from '../../projects/store/useProjectsStore';
import {
  LIBRARY_ASSET_BADGE,
  LIBRARY_ASSET_TYPES,
  type LibraryAsset,
  type LibraryAssetType,
  type NewAssetDraft,
} from '../data/library';
import { useDesignLibraryStore } from '../store/useDesignLibraryStore';

const INPUT_CLASS =
  'h-9 w-full rounded-button border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

const TEXTAREA_CLASS =
  'min-h-20 w-full rounded-button border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

function AssetThumbnail({
  asset,
  className,
}: {
  asset: LibraryAsset;
  className?: string;
}) {
  const image = getLibraryAssetImagery(asset.type, asset.id);
  return (
    <div
      className={cn(
        'relative isolate overflow-hidden rounded-button border border-border bg-muted',
        className,
      )}
    >
      <img
        src={image.src}
        alt={image.alt}
        loading="lazy"
        decoding="async"
        className="img-zoom absolute inset-0 size-full object-cover"
      />
    </div>
  );
}

/** KPI row summarising the design library catalogue. */
export function DesignLibraryMetricsRow({
  assets,
}: {
  assets: readonly LibraryAsset[];
}) {
  const linked = assets.filter((asset) => asset.linkedProjectId).length;
  const sketches = assets.filter(
    (asset) => asset.type === 'Sketch' || asset.type === 'Swatch',
  ).length;
  const editorial = assets.filter(
    (asset) => asset.type === 'Lookbook' || asset.type === 'Reference',
  ).length;

  return (
    <>
      <MetricCard
        className="sm:col-span-1 lg:col-span-3"
        label="Total assets"
        value={assets.length}
        icon={<Layers aria-hidden="true" className="size-4" />}
        tone="primary"
        context="Sketches, swatches, references and lookbooks"
      />
      <MetricCard
        className="sm:col-span-1 lg:col-span-3"
        label="Linked to projects"
        value={linked}
        icon={<FolderOpen aria-hidden="true" className="size-4" />}
        tone="success"
        context="Connected to active collaborations"
      />
      <MetricCard
        className="sm:col-span-1 lg:col-span-3"
        label="Sketches & swatches"
        value={sketches}
        icon={<FileText aria-hidden="true" className="size-4" />}
        tone="info"
        context="Design and material studies"
      />
      <MetricCard
        className="sm:col-span-1 lg:col-span-3"
        label="Lookbooks & references"
        value={editorial}
        icon={<Palette aria-hidden="true" className="size-4" />}
        tone="accent"
        context="Editorial and research material"
      />
    </>
  );
}

export interface DesignLibraryBrowserPanelProps {
  allAssets: readonly LibraryAsset[];
  assets: readonly LibraryAsset[];
  totalCount: number;
  typeFilter: LibraryAssetType | 'all';
  onTypeFilterChange: (value: LibraryAssetType | 'all') => void;
  view: 'grid' | 'list';
  onViewChange: (view: 'grid' | 'list') => void;
  query: string;
  onQueryChange: (value: string) => void;
  onPreview: (asset: LibraryAsset) => void;
}

/** Grid/list asset browser with type tabs, search and preview triggers. */
export function DesignLibraryBrowserPanel({
  allAssets,
  assets,
  totalCount,
  typeFilter,
  onTypeFilterChange,
  view,
  onViewChange,
  query,
  onQueryChange,
  onPreview,
}: DesignLibraryBrowserPanelProps) {
  const countByType = (type: LibraryAssetType) =>
    allAssets.filter((asset) => asset.type === type).length;

  return (
    <DashboardCard
      span={12}
      eyebrow="Asset library"
      title="Sketches, swatches and references"
      description="Browse every library asset, switch between grid and list views, and open a preview to link assets to projects."
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Tabs
            ariaLabel="Filter design assets by type"
            value={typeFilter}
            onChange={(value) =>
              onTypeFilterChange(value as LibraryAssetType | 'all')
            }
            items={[
              { id: 'all', label: 'All', badge: totalCount },
              ...LIBRARY_ASSET_TYPES.map((type) => ({
                id: type,
                label: type,
                badge: countByType(type),
              })),
            ]}
          />
          <div
            role="group"
            aria-label="Asset view"
            className="flex items-center gap-1 rounded-button border border-border p-0.5"
          >
            <button
              type="button"
              aria-label="Grid view"
              aria-pressed={view === 'grid'}
              onClick={() => onViewChange('grid')}
              className={`inline-flex size-8 items-center justify-center rounded-button transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                view === 'grid'
                  ? 'bg-background text-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <LayoutGrid aria-hidden="true" className="size-4" />
            </button>
            <button
              type="button"
              aria-label="List view"
              aria-pressed={view === 'list'}
              onClick={() => onViewChange('list')}
              className={`inline-flex size-8 items-center justify-center rounded-button transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                view === 'list'
                  ? 'bg-background text-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <List aria-hidden="true" className="size-4" />
            </button>
          </div>
        </div>

        <label className="flex flex-col gap-1 text-xs sm:max-w-sm">
          <span className="font-medium text-muted-foreground">
            Search design assets
          </span>
          <span className="relative block">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Search title, collection, tag or project"
              aria-label="Search design assets"
              className="h-9 w-full rounded-button border border-border bg-background pl-8 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </span>
        </label>

        {assets.length === 0 ? (
          <EditorialEmpty
            compact
            illustration={STUDIO_ILLUSTRATIONS.emptyLibrary}
            title="No assets match this view"
            description="Try another asset type or clear the search to see the full library."
          />
        ) : view === 'grid' ? (
          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {assets.map((asset, index) => {
              const image = getLibraryAssetImagery(asset.type, asset.id);
              return (
                <li key={asset.id} className="min-w-0">
                  <EditorialCard
                    image={image.src}
                    imageAlt={image.alt}
                    aspectClassName="aspect-[4/3]"
                    eyebrow={asset.collection}
                    title={asset.title}
                    description={asset.description}
                    revealDelay={Math.min(index, 6) * 40}
                    bodyClassName="gap-2.5"
                    badge={
                      <Badge variant={LIBRARY_ASSET_BADGE[asset.type]}>
                        {asset.type}
                      </Badge>
                    }
                    footer={
                      <div className="flex flex-col gap-2.5">
                        <SwatchRibbon colors={asset.palette} size="xs" />
                        <div className="flex items-end justify-between gap-2">
                          <p className="text-[11px] leading-snug text-muted-foreground">
                            {asset.linkedProjectTitle
                              ? `Linked to ${asset.linkedProjectTitle}`
                              : 'Not linked to a project'}{' '}
                            · {asset.fileLabel} · Updated {asset.updatedAt}
                          </p>
                          <button
                            type="button"
                            onClick={() => onPreview(asset)}
                            aria-label={`Preview ${asset.title}`}
                            className={cn(
                              buttonVariants({
                                variant: 'secondary',
                                size: 'sm',
                              }),
                              'shrink-0',
                            )}
                          >
                            Preview
                          </button>
                        </div>
                      </div>
                    }
                  >
                    <div className="flex flex-wrap gap-1.5">
                      {asset.tags.map((tag) => (
                        <Badge key={tag} variant="muted">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </EditorialCard>
                </li>
              );
            })}
          </ul>
        ) : (
          <ul className="flex flex-col gap-2">
            {assets.map((asset) => (
              <li
                key={asset.id}
                className="flex flex-wrap items-center gap-3 rounded-button border border-border bg-background/60 px-3 py-2.5"
              >
                <AssetThumbnail asset={asset} className="h-12 w-16 shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="truncate text-sm font-medium text-foreground">
                      {asset.title}
                    </span>
                    <Badge variant={LIBRARY_ASSET_BADGE[asset.type]}>
                      {asset.type}
                    </Badge>
                  </div>
                  <p className="truncate text-[11px] text-muted-foreground">
                    {asset.collection} ·{' '}
                    {asset.linkedProjectTitle
                      ? `Linked to ${asset.linkedProjectTitle}`
                      : 'Not linked'}{' '}
                    · {asset.fileLabel}
                  </p>
                  <SwatchRibbon
                    colors={asset.palette}
                    size="xs"
                    className="mt-1.5"
                  />
                </div>
                <span className="text-[11px] text-muted-foreground">
                  {asset.updatedAt}
                </span>
                <button
                  type="button"
                  onClick={() => onPreview(asset)}
                  aria-label={`Preview ${asset.title}`}
                  className={buttonVariants({
                    variant: 'secondary',
                    size: 'sm',
                  })}
                >
                  Preview
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </DashboardCard>
  );
}

/** Collections: editorial moodboard strip for library research and references. */
export function DesignLibraryCollectionsPanel() {
  return (
    <DashboardCard
      span={12}
      title="Collections"
      description="A living moodboard of fabric studies, croquis, runway movement and hardware references."
      actions={<Badge variant="muted">6 tiles</Badge>}
    >
      <Moodboard
        variant="strip"
        tiles={STUDIO_MOODBOARD_TILES.map((tile) => ({
          image: tile.image.src,
          alt: tile.image.alt,
          label: tile.label,
        }))}
      />
    </DashboardCard>
  );
}

export interface UploadAssetDialogProps {
  open: boolean;
  onClose: () => void;
  onUpload: (draft: NewAssetDraft) => void;
}

/** Modal dialog for uploading a new asset into the design library store. */
export function UploadAssetDialog({
  open,
  onClose,
  onUpload,
}: UploadAssetDialogProps) {
  const titleRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    const previousFocus =
      typeof document !== 'undefined'
        ? (document.activeElement as HTMLElement | null)
        : null;
    const timer = window.setTimeout(() => titleRef.current?.focus(), 0);
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab') return;
      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusables = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusables.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }
      const first = focusables[0]!;
      const last = focusables[focusables.length - 1]!;
      const active = document.activeElement;
      if (event.shiftKey) {
        if (active === first || !dialog.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !dialog.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [open]);

  if (!open) return null;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const title = String(data.get('title') ?? '').trim();
    if (!title) return;
    const typeValue = String(data.get('type') ?? 'Sketch');
    const type =
      LIBRARY_ASSET_TYPES.find((item) => item === typeValue) ?? 'Sketch';
    const tags = String(data.get('tags') ?? '')
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean);
    onUpload({
      title,
      type,
      collection: String(data.get('collection') ?? '').trim(),
      description: String(data.get('description') ?? '').trim(),
      tags,
    });
    form.reset();
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4"
      role="presentation"
    >
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-[2px]"
        aria-hidden="true"
        onClick={onClose}
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="upload-asset-title"
        tabIndex={-1}
        className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-card border border-border bg-card text-foreground shadow-card-hover"
      >
        <TextureSurface
          texture="paper"
          className="border-0 p-5 shadow-none sm:p-6"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2
                id="upload-asset-title"
                className="text-base font-semibold text-foreground"
              >
                Upload asset
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Add a sketch, swatch, reference or lookbook to the Design
                Library.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close upload dialog"
              className="inline-flex size-8 items-center justify-center rounded-button border border-border bg-background text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-4 grid gap-3 sm:grid-cols-2"
          >
            <label className="flex flex-col gap-1 text-xs sm:col-span-2">
              <span className="font-medium text-muted-foreground">
                Asset title
              </span>
              <input
                ref={titleRef}
                name="title"
                type="text"
                required
                placeholder="e.g. Velvet Noir · Look 05"
                className={INPUT_CLASS}
              />
            </label>
            <label className="flex flex-col gap-1 text-xs">
              <span className="font-medium text-muted-foreground">
                Asset type
              </span>
              <select name="type" defaultValue="Sketch" className={INPUT_CLASS}>
                {LIBRARY_ASSET_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1 text-xs">
              <span className="font-medium text-muted-foreground">
                Collection
              </span>
              <input
                name="collection"
                type="text"
                placeholder="e.g. Resort 27"
                className={INPUT_CLASS}
              />
            </label>
            <label className="flex flex-col gap-1 text-xs sm:col-span-2">
              <span className="font-medium text-muted-foreground">
                Tags (comma separated)
              </span>
              <input
                name="tags"
                type="text"
                placeholder="Sketch, Resort"
                className={INPUT_CLASS}
              />
            </label>
            <label className="flex flex-col gap-1 text-xs sm:col-span-2">
              <span className="font-medium text-muted-foreground">
                Description
              </span>
              <textarea
                name="description"
                placeholder="What does this asset capture?"
                className={TEXTAREA_CLASS}
              />
            </label>
            <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border pt-3 sm:col-span-2">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={onClose}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm">
                <Upload aria-hidden="true" className="size-3.5" />
                Upload asset
              </Button>
            </div>
          </form>
        </TextureSurface>
      </div>
    </div>
  );
}

/** Live drawer body so project links update without reopening the drawer. */
function AssetDrawerBody({ assetId }: { assetId: string }) {
  const asset = useDesignLibraryStore((state) =>
    state.assets.find((item) => item.id === assetId),
  );
  const linkAssetToProject = useDesignLibraryStore(
    (state) => state.linkAssetToProject,
  );
  const projects = useProjectsStore((state) => state.projects);

  if (!asset) {
    return (
      <EditorialEmpty
        compact
        illustration={STUDIO_ILLUSTRATIONS.emptyLibrary}
        title="Asset unavailable"
        description="This asset may have been removed from the library."
      />
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <AssetThumbnail
        asset={asset}
        className="aspect-[16/9] w-full rounded-card"
      />
      <SwatchRibbon colors={asset.palette} />
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant={LIBRARY_ASSET_BADGE[asset.type]}>{asset.type}</Badge>
        <Badge variant="muted">{asset.collection}</Badge>
        <Badge variant="muted">{asset.fileLabel}</Badge>
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground">
        {asset.description}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {asset.tags.map((tag) => (
          <Badge key={tag} variant="muted">
            {tag}
          </Badge>
        ))}
      </div>
      <label className="flex flex-col gap-1 text-xs">
        <span className="font-semibold uppercase tracking-wide text-muted-foreground">
          Linked project
        </span>
        <select
          value={asset.linkedProjectId ?? ''}
          onChange={(event) => linkAssetToProject(asset.id, event.target.value)}
          aria-label={`Link ${asset.title} to a project`}
          className={INPUT_CLASS}
        >
          <option value="">Not linked</option>
          {projects.map((project) => (
            <option key={project.id} value={project.id}>
              {project.title}
            </option>
          ))}
        </select>
      </label>
      <p className="text-[11px] text-muted-foreground">
        Updated {asset.updatedAt}
        {asset.linkedProjectTitle
          ? ` · Linked to ${asset.linkedProjectTitle}`
          : ''}
      </p>
    </div>
  );
}

/** Opens the contextual drawer with an asset preview and project linking. */
export function useAssetPreviewDrawer() {
  const { openDrawer, closeDrawer } = useAppDrawer();

  return useCallback(
    (asset: LibraryAsset) => {
      const content: ContextualDrawerContent = {
        title: asset.title,
        subtitle: `${asset.type} · ${asset.collection}`,
        description: asset.description,
        width: 'md',
        content: <AssetDrawerBody assetId={asset.id} />,
        footer: (
          <div className="flex flex-wrap items-center justify-end gap-2">
            <button
              type="button"
              onClick={closeDrawer}
              className={buttonVariants({ variant: 'secondary', size: 'sm' })}
            >
              Close
            </button>
            <Link
              to="/creative/projects"
              onClick={closeDrawer}
              className={buttonVariants({ variant: 'primary', size: 'sm' })}
            >
              Open Projects
            </Link>
          </div>
        ),
      };
      openDrawer(content);
    },
    [closeDrawer, openDrawer],
  );
}
