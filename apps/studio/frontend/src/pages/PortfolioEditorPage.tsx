import { ArrowLeft, Search, TriangleAlert } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  Button,
  EmptyState,
  Link,
  PageShell,
  buttonVariants,
  useNavigate,
} from '@adorzia/ui';

import { MeSectionNav } from '../features/portfolio/components/MeSectionNav';
import { PortfolioVisibilityBadge } from '../features/portfolio/components/PortfolioBadges';
import {
  PortfolioBasicsSection,
  PortfolioMediaSection,
  PortfolioProcessSection,
  PortfolioPublishingSection,
} from '../features/portfolio/components/PortfolioEditorSections';
import {
  PortfolioCompletenessCard,
  PortfolioEditorPreview,
  PortfolioGuidanceCard,
} from '../features/portfolio/components/PortfolioEditorAside';
import {
  buildProjectFromDraft,
  createEmptyPortfolioDraft,
  createMediaItemFromUpload,
  createProcessStage,
  draftFromProject,
  moveListItem,
  nextPortfolioEntryId,
  normalizeMediaCover,
  parseListInput,
  validatePortfolioDraft,
  type PortfolioDraft,
  type PortfolioDraftErrors,
  type PortfolioMediaItem,
  type PortfolioProcessStage,
  type PortfolioProject,
} from '../features/portfolio/model/portfolio';
import { usePortfolioStore } from '../features/portfolio/store/usePortfolioStore';

const EDITOR_BREADCRUMB = [
  { label: 'Me', to: '/me' },
  { label: 'Portfolio', to: '/me/portfolio' },
] as const;

function EditorNotFound({ projectId }: { projectId: string }) {
  return (
    <PageShell
      title="Project not found"
      description="This portfolio project may have been deleted or the link is out of date."
      layout="wide"
      breadcrumbs={[...EDITOR_BREADCRUMB, { label: 'Project not found' }]}
      actions={
        <Link
          to="/me/portfolio"
          className={buttonVariants({ variant: 'secondary', size: 'sm' })}
        >
          <ArrowLeft aria-hidden="true" className="size-3.5" />
          Back to portfolio
        </Link>
      }
    >
      <div className="flex flex-col gap-5">
        <MeSectionNav active="portfolio" />
        <EmptyState
          title="We couldn't find that project"
          description={`No portfolio project matches “${projectId}”. It may have been removed or renamed.`}
          icon={<Search className="size-4" />}
          action={
            <Link
              to="/me/portfolio"
              className={buttonVariants({ variant: 'primary', size: 'sm' })}
            >
              Back to portfolio
            </Link>
          }
        />
      </div>
    </PageShell>
  );
}

interface PortfolioEditorFormProps {
  existing?: PortfolioProject;
  existingIds: readonly string[];
}

function PortfolioEditorForm({
  existing,
  existingIds,
}: PortfolioEditorFormProps) {
  const saveProject = usePortfolioStore((state) => state.saveProject);
  const [draft, setDraft] = useState<PortfolioDraft>(() =>
    existing ? draftFromProject(existing) : createEmptyPortfolioDraft(),
  );
  const [tagsText, setTagsText] = useState(() =>
    existing ? existing.tags.join(', ') : '',
  );
  const [materialsText, setMaterialsText] = useState(() =>
    existing ? existing.materials.join(', ') : '',
  );
  const [errors, setErrors] = useState<PortfolioDraftErrors>({});
  const navigate = useNavigate();

  const errorList = useMemo(
    () =>
      Object.values(errors).filter((message): message is string =>
        Boolean(message),
      ),
    [errors],
  );

  function clearFieldErrors(patch: Partial<PortfolioDraft>) {
    setErrors((current) => {
      if (Object.keys(current).length === 0) return current;
      const next = { ...current };
      if ('title' in patch) delete next.title;
      if ('categoryId' in patch) delete next.categoryId;
      if ('tagline' in patch) delete next.tagline;
      if ('description' in patch) delete next.description;
      if ('processStatement' in patch) delete next.processStatement;
      return next;
    });
  }

  function updateDraft(patch: Partial<PortfolioDraft>) {
    clearFieldErrors(patch);
    setDraft((current) => ({ ...current, ...patch }));
  }

  function handleTagsTextChange(value: string) {
    setTagsText(value);
    updateDraft({ tags: parseListInput(value) });
  }

  function handleMaterialsTextChange(value: string) {
    setMaterialsText(value);
    updateDraft({ materials: parseListInput(value) });
  }

  function handleUploadFiles(files: readonly File[]) {
    if (files.length === 0) return;
    const knownIds = draft.media.map((item) => item.id);
    const additions: PortfolioMediaItem[] = files.map((file) => {
      const id = nextPortfolioEntryId('media', knownIds);
      knownIds.push(id);
      const canPreview =
        file.type.startsWith('image/') || file.type.startsWith('video/');
      const previewUrl =
        canPreview &&
        typeof URL !== 'undefined' &&
        typeof URL.createObjectURL === 'function'
          ? URL.createObjectURL(file)
          : undefined;
      return createMediaItemFromUpload({
        id,
        name: file.name,
        type: file.type,
        size: file.size,
        previewUrl,
      });
    });
    setErrors((current) => {
      const next = { ...current };
      delete next.coverMedia;
      return next;
    });
    setDraft((current) => ({
      ...current,
      media: normalizeMediaCover([...current.media, ...additions]),
    }));
  }

  function handleUpdateMedia(id: string, patch: Partial<PortfolioMediaItem>) {
    setDraft((current) => ({
      ...current,
      media: current.media.map((item) =>
        item.id === id ? { ...item, ...patch } : item,
      ),
    }));
  }

  function handleSetCover(id: string) {
    setErrors((current) => {
      const next = { ...current };
      delete next.coverMedia;
      return next;
    });
    setDraft((current) => ({
      ...current,
      media: normalizeMediaCover(
        current.media.map((item) => ({
          ...item,
          isCover: item.id === id,
        })),
      ),
    }));
  }

  function handleRemoveMedia(id: string) {
    const removed = draft.media.find((item) => item.id === id);
    if (
      removed?.previewUrl?.startsWith('blob:') &&
      typeof URL !== 'undefined' &&
      typeof URL.revokeObjectURL === 'function'
    ) {
      URL.revokeObjectURL(removed.previewUrl);
    }
    setDraft((current) => ({
      ...current,
      media: normalizeMediaCover(
        current.media.filter((item) => item.id !== id),
      ),
    }));
  }

  function handleAddStage() {
    setErrors((current) => {
      const next = { ...current };
      delete next.process;
      return next;
    });
    setDraft((current) => {
      const id = nextPortfolioEntryId(
        'stage',
        current.process.map((stage) => stage.id),
      );
      return {
        ...current,
        process: [
          ...current.process,
          createProcessStage(id, current.process.length),
        ],
      };
    });
  }

  function handleUpdateStage(
    id: string,
    patch: Partial<PortfolioProcessStage>,
  ) {
    if (patch.title && patch.title.trim()) {
      setErrors((current) => {
        const next = { ...current };
        delete next.process;
        return next;
      });
    }
    setDraft((current) => ({
      ...current,
      process: current.process.map((stage) =>
        stage.id === id ? { ...stage, ...patch } : stage,
      ),
    }));
  }

  function handleRemoveStage(id: string) {
    setDraft((current) => ({
      ...current,
      process: current.process.filter((stage) => stage.id !== id),
    }));
  }

  function handleMoveStage(from: number, to: number) {
    setDraft((current) => ({
      ...current,
      process: moveListItem(current.process, from, to),
    }));
  }

  function persist(mode: 'primary' | 'draft') {
    const visibility = mode === 'draft' ? 'draft' : draft.visibility;
    const candidate: PortfolioDraft = { ...draft, visibility };
    const validationMode = visibility === 'public' ? 'publish' : 'draft';
    const nextErrors = validatePortfolioDraft(candidate, validationMode);
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    const project = buildProjectFromDraft(candidate, {
      existing,
      existingIds,
    });
    saveProject(project);
    navigate('/me/portfolio');
  }

  const primaryLabel = existing
    ? 'Save changes'
    : draft.visibility === 'public'
      ? 'Publish project'
      : draft.visibility === 'private'
        ? 'Save private project'
        : 'Save draft';
  const showSaveDraft = draft.visibility !== 'draft';
  const title = existing ? 'Edit project' : 'New portfolio project';

  return (
    <PageShell
      title={title}
      description={
        existing
          ? `Refine ${existing.title}: update its story, media, creative process and publishing state.`
          : 'Create a portfolio project: tell the story, upload media, document the creative process and choose how it is published.'
      }
      layout="wide"
      meta={<PortfolioVisibilityBadge visibility={draft.visibility} />}
      breadcrumbs={[
        ...EDITOR_BREADCRUMB,
        { label: existing ? existing.title : 'New project' },
      ]}
      actions={
        <>
          <Link
            to="/me/portfolio"
            className={buttonVariants({ variant: 'secondary', size: 'sm' })}
          >
            <ArrowLeft aria-hidden="true" className="size-3.5" />
            Back to portfolio
          </Link>
          <Button
            type="submit"
            form="portfolio-editor-form"
            variant="primary"
            size="sm"
          >
            {primaryLabel}
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-5">
        <MeSectionNav active="portfolio" />

        <form
          id="portfolio-editor-form"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            persist('primary');
          }}
          className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]"
        >
          <div className="flex min-w-0 flex-col gap-5">
            {errorList.length > 0 ? (
              <div
                role="alert"
                className="flex items-start gap-3 rounded-card border border-error/30 bg-error/5 p-4"
              >
                <TriangleAlert
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-error-text"
                />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-error-text">
                    Please fix {errorList.length}{' '}
                    {errorList.length === 1 ? 'issue' : 'issues'} before saving
                  </p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[11px] leading-relaxed text-muted-foreground">
                    {errorList.map((message) => (
                      <li key={message}>{message}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : null}

            <PortfolioBasicsSection
              draft={draft}
              tagsText={tagsText}
              materialsText={materialsText}
              errors={errors}
              onChange={updateDraft}
              onTagsTextChange={handleTagsTextChange}
              onMaterialsTextChange={handleMaterialsTextChange}
            />

            <PortfolioMediaSection
              draft={draft}
              errors={errors}
              onUploadFiles={handleUploadFiles}
              onUpdateMedia={handleUpdateMedia}
              onSetCover={handleSetCover}
              onRemoveMedia={handleRemoveMedia}
            />

            <PortfolioProcessSection
              draft={draft}
              errors={errors}
              onChange={updateDraft}
              onAddStage={handleAddStage}
              onUpdateStage={handleUpdateStage}
              onRemoveStage={handleRemoveStage}
              onMoveStage={handleMoveStage}
            />

            <PortfolioPublishingSection draft={draft} onChange={updateDraft} />

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-card border border-border bg-card p-4 shadow-card">
              <Link
                to="/me/portfolio"
                className={buttonVariants({ variant: 'ghost', size: 'sm' })}
              >
                Cancel
              </Link>
              <div className="flex flex-wrap items-center gap-2">
                {showSaveDraft ? (
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => persist('draft')}
                  >
                    Save draft
                  </Button>
                ) : null}
                <Button type="submit" variant="primary" size="sm">
                  {primaryLabel}
                </Button>
              </div>
            </div>
          </div>

          <aside
            aria-label="Project preview and readiness"
            className="flex min-w-0 flex-col gap-5 lg:sticky lg:top-4 lg:self-start"
          >
            <PortfolioEditorPreview draft={draft} />
            <PortfolioCompletenessCard draft={draft} />
            <PortfolioGuidanceCard />
          </aside>
        </form>
      </div>
    </PageShell>
  );
}

export interface PortfolioEditorPageProps {
  /** Existing project id for edit mode; omit to create a new project. */
  projectId?: string;
}

/** Portfolio Editor — create and edit projects with media, process and publishing. */
export function PortfolioEditorPage({ projectId }: PortfolioEditorPageProps) {
  const projects = usePortfolioStore((state) => state.projects);
  const existing = projectId
    ? projects.find((project) => project.id === projectId)
    : undefined;

  if (projectId && !existing) {
    return <EditorNotFound projectId={projectId} />;
  }

  return (
    <PortfolioEditorForm
      key={projectId ?? 'new'}
      existing={existing}
      existingIds={projects.map((project) => project.id)}
    />
  );
}
