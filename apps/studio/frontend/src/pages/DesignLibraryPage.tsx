import { Upload } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  Badge,
  Button,
  DashboardCard,
  DashboardGrid,
  DashboardLoadingLayout,
  DataStateBoundary,
  PageShell,
  SelectField,
  type DashboardDataState,
} from '@adorzia/ui';

import { EditorialEmpty, StudioPageBanner } from '../components/editorial';
import { STUDIO_HEROES, STUDIO_ILLUSTRATIONS } from '../data/studioImagery';
import {
  DesignLibraryBrowserPanel,
  DesignLibraryCollectionsPanel,
  DesignLibraryMetricsRow,
  UploadAssetDialog,
  useAssetPreviewDrawer,
} from '../features/design-library/components/DesignLibraryPanels';
import type { LibraryAssetType } from '../features/design-library/data/library';
import { useDesignLibraryStore } from '../features/design-library/store/useDesignLibraryStore';

const STATE_OPTIONS: readonly { value: DashboardDataState; label: string }[] = [
  { value: 'ready', label: 'Ready' },
  { value: 'loading', label: 'Loading' },
  { value: 'empty', label: 'Empty' },
  { value: 'error', label: 'Error' },
];

const LIBRARY_SKELETON_SPANS = [3, 3, 3, 3, 12] as const;

/**
 * Design Library: grid/list asset browser with type filters, search, asset
 * preview drawer, upload dialog and project linking.
 */
export function DesignLibraryPage() {
  const assets = useDesignLibraryStore((state) => state.assets);
  const addAsset = useDesignLibraryStore((state) => state.addAsset);
  const openAssetPreview = useAssetPreviewDrawer();
  const [typeFilter, setTypeFilter] = useState<LibraryAssetType | 'all'>('all');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [query, setQuery] = useState('');
  const [uploadOpen, setUploadOpen] = useState(false);
  const [dataState, setDataState] = useState<DashboardDataState>('ready');

  const filteredAssets = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return assets.filter((asset) => {
      if (typeFilter !== 'all' && asset.type !== typeFilter) return false;
      if (!needle) return true;
      return `${asset.title} ${asset.collection} ${asset.type} ${asset.description} ${asset.tags.join(' ')} ${asset.linkedProjectTitle ?? ''}`
        .toLowerCase()
        .includes(needle);
    });
  }, [assets, query, typeFilter]);

  return (
    <PageShell title="Design Library" layout="wide" hideHeader>
      <div className="flex flex-col gap-5">
        <StudioPageBanner
          image={STUDIO_HEROES.library.src}
          imageAlt={STUDIO_HEROES.library.alt}
          breadcrumbs={[{ label: 'Creative' }, { label: 'Design Library' }]}
          eyebrow="Creative practice · Library"
          title="Design Library"
          description="Sketches, fabric swatches, references and lookbooks connected to your projects."
          meta={<Badge variant="gold">{assets.length} assets</Badge>}
          actions={
            <div className="flex flex-wrap items-end gap-2">
              <SelectField
                label="Library state"
                hideLabel
                ariaLabel="Preview design library state"
                value={dataState}
                onChange={(value) => setDataState(value as DashboardDataState)}
                options={STATE_OPTIONS}
              />
              <Button
                type="button"
                variant="primary"
                size="sm"
                aria-haspopup="dialog"
                aria-expanded={uploadOpen}
                onClick={() => setUploadOpen(true)}
              >
                <Upload aria-hidden="true" className="size-3.5" />
                Upload asset
              </Button>
            </div>
          }
        />
        <DataStateBoundary
          state={dataState}
          loading={
            <DashboardLoadingLayout
              spans={LIBRARY_SKELETON_SPANS}
              label="Loading Design Library"
            />
          }
          empty={
            <DashboardGrid>
              <DashboardCard span={12}>
                <EditorialEmpty
                  illustration={STUDIO_ILLUSTRATIONS.emptyLibrary}
                  title="No design assets yet"
                  description="Upload sketches, fabric swatches, references or lookbooks to build your library."
                  action={
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => setDataState('ready')}
                    >
                      Restore sample assets
                    </Button>
                  }
                />
              </DashboardCard>
            </DashboardGrid>
          }
          error={
            <DashboardGrid>
              <DashboardCard span={12}>
                <EditorialEmpty
                  tone="error"
                  illustration={STUDIO_ILLUSTRATIONS.errorThread}
                  title="Design Library unavailable"
                  description="We could not load your design assets. Retry to restore the library view."
                  action={
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => setDataState('ready')}
                    >
                      Retry
                    </Button>
                  }
                />
              </DashboardCard>
            </DashboardGrid>
          }
        >
          <DashboardGrid>
            <DesignLibraryMetricsRow assets={assets} />
            <DesignLibraryCollectionsPanel />
            <DesignLibraryBrowserPanel
              allAssets={assets}
              assets={filteredAssets}
              totalCount={assets.length}
              typeFilter={typeFilter}
              onTypeFilterChange={setTypeFilter}
              view={view}
              onViewChange={setView}
              query={query}
              onQueryChange={setQuery}
              onPreview={openAssetPreview}
            />
          </DashboardGrid>
        </DataStateBoundary>

        <UploadAssetDialog
          open={uploadOpen}
          onClose={() => setUploadOpen(false)}
          onUpload={(draft) => {
            const asset = addAsset(draft);
            setTypeFilter('all');
            setQuery('');
            openAssetPreview(asset);
          }}
        />
      </div>
    </PageShell>
  );
}
