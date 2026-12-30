import { BookOpen, Clock, Eye, FileCheck } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Badge, DashboardGrid, MetricCard, PageShell } from '@adorzia/ui';

import { StudioPageBanner } from '../components/editorial';
import { STUDIO_HEROES } from '../data/studioImagery';

import { usePersistedState } from '../hooks/usePersistedState';
import {
  createPublication,
  submitPublication,
} from '../services/live/studioApi';
import {
  isUuid,
  publicationDtoToRecord,
  publicationRecordToCreatePayload,
} from '../services/live/studioMappers';
import { hasLiveSession } from '../services/live/session';
import { useLivePublicationsRepository } from '../services/repositories/publicationsRepository';

import {
  EDITORIAL_FEATURES,
  PUBLICATIONS_LIBRARY,
  PUBLISHED_DESIGNS,
  type PublicationStatusFilter,
  type StudioPublicationRecord,
} from '../data/publications';
import {
  ApprovedPublicationsPanel,
  CreativeAttributionPanel,
  EditorialFeaturesPanel,
  MyPublicationsPanel,
  PublicationDetailsPanel,
  PublicationHistoryPanel,
  PublicationInsightsPanel,
  PublishedDesignsPanel,
  RejectedSubmissionsPanel,
  ReviewerFeedbackPanel,
  RevisionRequestedPanel,
  SubmitPublicationPanel,
  UnderReviewPanel,
} from '../features/publications/components/PublicationPanels';

/**
 * Publications: the editorial publication pipeline covering my publications,
 * submissions, details, review states, revisions, approvals, rejections,
 * published designs, editorial features, history, reviewer feedback and
 * creative attribution.
 */
export function PublicationsPage() {
  const [publications, setPublications] = usePersistedState<
    readonly StudioPublicationRecord[]
  >('adorzia.studio.publications', PUBLICATIONS_LIBRARY);
  const [filter, setFilter] = useState<PublicationStatusFilter>('all');
  const [selectedId, setSelectedId] = useState(
    PUBLICATIONS_LIBRARY[0]?.id ?? '',
  );
  const livePublications = useLivePublicationsRepository();

  useEffect(() => {
    if (livePublications.data) setPublications(livePublications.data);
  }, [livePublications.data, setPublications]);

  const selectedPublication =
    publications.find((publication) => publication.id === selectedId) ??
    publications[0] ??
    PUBLICATIONS_LIBRARY[0]!;

  const inReview = useMemo(
    () =>
      publications.filter(
        (publication) =>
          publication.status === 'In review' ||
          publication.status === 'Submitted',
      ),
    [publications],
  );
  const revisions = useMemo(
    () =>
      publications.filter(
        (publication) => publication.status === 'Changes requested',
      ),
    [publications],
  );
  const approved = useMemo(
    () =>
      publications.filter(
        (publication) =>
          publication.status === 'Approved' ||
          publication.status === 'Published',
      ),
    [publications],
  );
  const rejected = useMemo(
    () =>
      publications.filter((publication) => publication.status === 'Rejected'),
    [publications],
  );

  function handleSubmitPublication(publication: StudioPublicationRecord) {
    setPublications((current) => [publication, ...current]);
    setSelectedId(publication.id);
    setFilter('all');
    if (!hasLiveSession()) return;
    void createPublication(publicationRecordToCreatePayload(publication))
      .then((created) => submitPublication(created.id))
      .then((submitted) => {
        const mapped = publicationDtoToRecord(submitted);
        setPublications((current) =>
          current.map((item) =>
            item.id === publication.id ? mapped : item,
          ),
        );
        setSelectedId(mapped.id);
      })
      .catch(() => undefined);
  }

  function handleSubmitForApproval(publicationId: string) {
    setPublications((current) =>
      current.map((publication) =>
        publication.id === publicationId
          ? {
              ...publication,
              status: 'Submitted',
              stage: 'Awaiting editorial triage',
              progress: Math.max(publication.progress, 50),
              submitted: 'Today',
              reviewer: 'Adorzia editorial',
              note: undefined,
              adminApproval: 'Not requested',
              history: [
                {
                  id: `history-${publication.id}-${publication.history.length + 1}`,
                  date: 'Today',
                  event: 'Submitted for approval',
                  actor: 'Amara Okafor',
                  status: 'Submitted',
                },
                ...publication.history,
              ],
            }
          : publication,
      ),
    );
    setSelectedId(publicationId);
    setFilter('all');
    if (hasLiveSession() && isUuid(publicationId)) {
      void submitPublication(publicationId)
        .then((dto) => {
          const mapped = publicationDtoToRecord(dto);
          setPublications((current) =>
            current.map((item) =>
              item.id === publicationId ? mapped : item,
            ),
          );
        })
        .catch(() => undefined);
    }
  }

  return (
    <PageShell title="Publications" layout="wide" hideHeader>
      <div className="flex flex-col gap-5">
        <StudioPageBanner
          image={STUDIO_HEROES.publications.src}
          imageAlt={STUDIO_HEROES.publications.alt}
          eyebrow="Editorial pipeline"
          title="Publications"
          description="Prepare, submit and track editorial publication and administrative approval of your collections and stories."
          breadcrumbs={[{ label: 'Creative' }, { label: 'Publications' }]}
          meta={
            <Badge variant="muted">{publications.length} submissions</Badge>
          }
        />
        <DashboardGrid>
          <MetricCard
            className="sm:col-span-1 lg:col-span-3"
            label="My publications"
            value={publications.length}
            icon={<BookOpen aria-hidden="true" className="size-4" />}
            tone="primary"
            context="Lookbooks, editorials and campaigns"
          />
          <MetricCard
            className="sm:col-span-1 lg:col-span-3"
            label="Under review"
            value={inReview.length}
            icon={<Clock aria-hidden="true" className="size-4" />}
            tone="warning"
            context="Editorial triage and brand sign-off"
          />
          <MetricCard
            className="sm:col-span-1 lg:col-span-3"
            label="Approved publications"
            value={approved.length}
            icon={<FileCheck aria-hidden="true" className="size-4" />}
            tone="accent"
            context="Cleared by editorial"
          />
          <MetricCard
            className="sm:col-span-1 lg:col-span-3"
            label="Published designs"
            value={PUBLISHED_DESIGNS.length}
            icon={<Eye aria-hidden="true" className="size-4" />}
            tone="success"
            context="Live on Adorzia"
          />

          <PublicationInsightsPanel publications={publications} />

          <MyPublicationsPanel
            publications={publications}
            filter={filter}
            selectedId={selectedPublication.id}
            onFilterChange={setFilter}
            onSelect={setSelectedId}
            onSubmitForApproval={handleSubmitForApproval}
          />
          <SubmitPublicationPanel
            onSubmitPublication={handleSubmitPublication}
          />

          <PublicationDetailsPanel publication={selectedPublication} />
          <UnderReviewPanel publications={inReview} />

          <RevisionRequestedPanel
            publications={revisions}
            onSubmitForApproval={handleSubmitForApproval}
          />
          <ApprovedPublicationsPanel publications={approved} />
          <RejectedSubmissionsPanel publications={rejected} />

          <PublishedDesignsPanel designs={PUBLISHED_DESIGNS} />
          <EditorialFeaturesPanel features={EDITORIAL_FEATURES} />

          <ReviewerFeedbackPanel publication={selectedPublication} />
          <CreativeAttributionPanel publication={selectedPublication} />

          <PublicationHistoryPanel publication={selectedPublication} />
        </DashboardGrid>
      </div>
    </PageShell>
  );
}
