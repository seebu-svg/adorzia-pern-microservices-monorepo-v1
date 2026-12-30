import type { DashboardTone } from '@adorzia/ui';

import type { StudioBadgeVariant } from '../../../data/studioModules';

export type ProjectStatus =
  | 'In progress'
  | 'Review'
  | 'Brief'
  | 'Completed'
  | 'On hold';

export type ProjectMilestoneStatus = 'done' | 'active' | 'upcoming';

export interface ProjectMilestone {
  id: string;
  name: string;
  due: string;
  status: ProjectMilestoneStatus;
}

export interface ProjectTask {
  id: string;
  title: string;
  owner: string;
  done: boolean;
}

export type ProjectDeliverableStatus = 'Delivered' | 'In review' | 'Pending';

export interface ProjectDeliverable {
  id: string;
  name: string;
  status: ProjectDeliverableStatus;
}

export interface StudioProjectRecord {
  id: string;
  title: string;
  brand: string;
  status: ProjectStatus;
  progress: number;
  stage: string;
  due: string;
  description: string;
  tags: readonly string[];
  collaborators: readonly string[];
  milestones: readonly ProjectMilestone[];
  tasks: readonly ProjectTask[];
  deliverables: readonly ProjectDeliverable[];
  createdAt: string;
}

export const PROJECT_STATUSES: readonly ProjectStatus[] = [
  'In progress',
  'Review',
  'Brief',
  'Completed',
  'On hold',
];

export const PROJECT_STATUS_BADGE: Record<ProjectStatus, StudioBadgeVariant> = {
  'In progress': 'info',
  Review: 'gold',
  Brief: 'muted',
  Completed: 'success',
  'On hold': 'warning',
};

export const PROJECT_STATUS_TONE: Record<ProjectStatus, DashboardTone> = {
  'In progress': 'info',
  Review: 'accent',
  Brief: 'muted',
  Completed: 'success',
  'On hold': 'warning',
};

export const PROJECT_DELIVERABLE_BADGE: Record<
  ProjectDeliverableStatus,
  StudioBadgeVariant
> = {
  Delivered: 'success',
  'In review': 'gold',
  Pending: 'muted',
};

export const PROJECT_MILESTONE_LABEL: Record<ProjectMilestoneStatus, string> = {
  done: 'Complete',
  active: 'In progress',
  upcoming: 'Upcoming',
};

/** Seeded Studio projects mirrored by the Projects workspace module. */
export const STUDIO_PROJECT_RECORDS: readonly StudioProjectRecord[] = [
  {
    id: 'project-maison-lumiere',
    title: 'Maison Lumière Resort Capsule',
    brand: 'Maison Lumière',
    status: 'In progress',
    progress: 64,
    stage: 'Pattern making',
    due: '18 Jan',
    description:
      'Co-created resort capsule with Maison Lumière across six interchange looks.',
    tags: ['Resort', 'Collaboration'],
    collaborators: ['Lena Fischer', 'Marcus Chen', 'Amara Okafor'],
    milestones: [
      { id: 'ml-1', name: 'Brief sign-off', due: 'Week 1', status: 'done' },
      { id: 'ml-2', name: 'Fabric sourcing', due: 'Week 2', status: 'done' },
      {
        id: 'ml-3',
        name: 'Pattern making',
        due: 'Week 4',
        status: 'active',
      },
      { id: 'ml-4', name: 'Sample review', due: '12 Jan', status: 'upcoming' },
    ],
    tasks: [
      {
        id: 'ml-t1',
        title: 'Grade bodice block for six looks',
        owner: 'Marcus Chen',
        done: true,
      },
      {
        id: 'ml-t2',
        title: 'Confirm ivory silk supplier',
        owner: 'Amara Okafor',
        done: false,
      },
      {
        id: 'ml-t3',
        title: 'Share toiles with brand director',
        owner: 'Lena Fischer',
        done: false,
      },
    ],
    deliverables: [
      { id: 'ml-d1', name: 'Line sheet v2', status: 'Delivered' },
      { id: 'ml-d2', name: 'Tech pack pack', status: 'In review' },
      { id: 'ml-d3', name: 'Sample set', status: 'Pending' },
    ],
    createdAt: 'Nov 2026',
  },
  {
    id: 'project-runway-edits',
    title: 'Atelier Noir Runway Edits',
    brand: 'Atelier Noir',
    status: 'Review',
    progress: 80,
    stage: 'Brand review',
    due: '09 Jan',
    description: 'Final runway edits awaiting brand review sign-off.',
    tags: ['Runway'],
    collaborators: ['Lena Fischer', 'Malik Johnson'],
    milestones: [
      { id: 're-1', name: 'Look selection', due: 'Week 2', status: 'done' },
      { id: 're-2', name: 'Garment edits', due: 'Week 3', status: 'done' },
      { id: 're-3', name: 'Brand review', due: '09 Jan', status: 'active' },
    ],
    tasks: [
      {
        id: 're-t1',
        title: 'Resolve Look 04 hem note',
        owner: 'Amara Okafor',
        done: false,
      },
      {
        id: 're-t2',
        title: 'Upload final lookbook renders',
        owner: 'Malik Johnson',
        done: true,
      },
    ],
    deliverables: [
      { id: 're-d1', name: 'Final lookboard', status: 'In review' },
      { id: 're-d2', name: 'Campaign renders', status: 'Delivered' },
    ],
    createdAt: 'Oct 2026',
  },
  {
    id: 'project-kora-bridal',
    title: 'Kora Atelier Bridal Capsule',
    brand: 'Kora Atelier',
    status: 'Brief',
    progress: 20,
    stage: 'Brief',
    due: '02 Feb',
    description: 'Early brief exploring hand-embroidered bridal separates.',
    tags: ['Bridal'],
    collaborators: ['Amara Okafor', 'Sofia Rossi'],
    milestones: [
      { id: 'kb-1', name: 'Brand brief', due: 'Week 1', status: 'active' },
      { id: 'kb-2', name: 'Moodboard', due: '22 Jan', status: 'upcoming' },
      {
        id: 'kb-3',
        name: 'Concept sketches',
        due: '02 Feb',
        status: 'upcoming',
      },
    ],
    tasks: [
      {
        id: 'kb-t1',
        title: 'Collect embroidery references',
        owner: 'Amara Okafor',
        done: false,
      },
      {
        id: 'kb-t2',
        title: 'Agree commercial scope with Kora',
        owner: 'Sofia Rossi',
        done: false,
      },
    ],
    deliverables: [
      { id: 'kb-d1', name: 'Signed brief', status: 'Pending' },
      { id: 'kb-d2', name: 'Initial moodboard', status: 'Pending' },
    ],
    createdAt: 'Dec 2026',
  },
  {
    id: 'project-marchetti-embroidery',
    title: 'Studio Marchetti Embroidery Capsule',
    brand: 'Studio Marchetti',
    status: 'In progress',
    progress: 45,
    stage: 'Sampling',
    due: '24 Feb',
    description:
      'Paid collaboration exploring hand-embroidered eveningwear finishes.',
    tags: ['Couture', 'Embroidery'],
    collaborators: ['Amara Okafor', 'Marcus Chen'],
    milestones: [
      { id: 'me-1', name: 'Technique research', due: 'Week 2', status: 'done' },
      { id: 'me-2', name: 'Sampling', due: 'Week 5', status: 'active' },
      { id: 'me-3', name: 'Capsule review', due: '24 Feb', status: 'upcoming' },
    ],
    tasks: [
      {
        id: 'me-t1',
        title: 'Approve gold thread samples',
        owner: 'Marcus Chen',
        done: true,
      },
      {
        id: 'me-t2',
        title: 'Test beadwork on silk organza',
        owner: 'Amara Okafor',
        done: false,
      },
    ],
    deliverables: [
      { id: 'me-d1', name: 'Sampling report', status: 'In review' },
      { id: 'me-d2', name: 'Capsule sketch set', status: 'Pending' },
    ],
    createdAt: 'Dec 2026',
  },
  {
    id: 'project-bridal-lookbook',
    title: 'Bridal Lookbook 26 Production',
    brand: 'Maison Okafor',
    status: 'Completed',
    progress: 100,
    stage: 'Delivered',
    due: '12 Dec',
    description:
      'Published bridal lookbook production with campaign imagery and credits.',
    tags: ['Bridal', 'Lookbook'],
    collaborators: ['Malik Johnson', 'Sofia Rossi'],
    milestones: [
      { id: 'bl-1', name: 'Shoot production', due: 'Nov', status: 'done' },
      { id: 'bl-2', name: 'Edit and retouch', due: 'Dec', status: 'done' },
      { id: 'bl-3', name: 'Release', due: '12 Dec', status: 'done' },
    ],
    tasks: [
      {
        id: 'bl-t1',
        title: 'Final delivery to editorial partners',
        owner: 'Sofia Rossi',
        done: true,
      },
    ],
    deliverables: [
      { id: 'bl-d1', name: 'Lookbook PDF', status: 'Delivered' },
      { id: 'bl-d2', name: 'Press kit', status: 'Delivered' },
    ],
    createdAt: 'Sep 2026',
  },
  {
    id: 'project-capsule-04',
    title: 'Atelier Capsule 04 Exploration',
    brand: 'Maison Okafor',
    status: 'On hold',
    progress: 30,
    stage: 'Concept',
    due: 'TBD',
    description:
      'Exploratory capsule of interchange pieces for resort, paused pending fabric availability.',
    tags: ['Resort', 'Internal'],
    collaborators: ['Amara Okafor'],
    milestones: [
      { id: 'ac-1', name: 'Concept sketches', due: 'Week 3', status: 'done' },
      { id: 'ac-2', name: 'Fabric hold', due: 'TBD', status: 'upcoming' },
    ],
    tasks: [
      {
        id: 'ac-t1',
        title: 'Source alternative linen blend',
        owner: 'Amara Okafor',
        done: false,
      },
    ],
    deliverables: [
      { id: 'ac-d1', name: 'Concept deck', status: 'Delivered' },
      { id: 'ac-d2', name: 'Fabric shortlist', status: 'Pending' },
    ],
    createdAt: 'Nov 2026',
  },
];

export interface NewProjectDraft {
  title: string;
  brand: string;
  due: string;
  description: string;
  tags: readonly string[];
}

/** Clones a project record so callers cannot mutate the seeded data. */
export function cloneProjectRecord(
  project: StudioProjectRecord,
): StudioProjectRecord {
  return {
    ...project,
    tags: [...project.tags],
    collaborators: [...project.collaborators],
    milestones: project.milestones.map((milestone) => ({ ...milestone })),
    tasks: project.tasks.map((task) => ({ ...task })),
    deliverables: project.deliverables.map((deliverable) => ({
      ...deliverable,
    })),
  };
}

/** Fresh deep copy of the seeded project catalogue. */
export function createInitialProjectRecords(): StudioProjectRecord[] {
  return STUDIO_PROJECT_RECORDS.map(cloneProjectRecord);
}

/** Builds a new project record in the Brief stage from the creation form. */
export function buildProjectFromDraft(
  draft: NewProjectDraft,
  existing: readonly StudioProjectRecord[],
): StudioProjectRecord {
  const slug =
    draft.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || 'project';
  let id = `project-${slug}`;
  let suffix = 2;
  while (existing.some((project) => project.id === id)) {
    id = `project-${slug}-${suffix}`;
    suffix += 1;
  }
  const trimmedTags = draft.tags
    .map((tag) => tag.trim())
    .filter((tag) => tag.length > 0);

  return {
    id,
    title: draft.title.trim(),
    brand: draft.brand.trim() || 'Independent',
    status: 'Brief',
    progress: 0,
    stage: 'Brief',
    due: draft.due.trim() || 'TBD',
    description:
      draft.description.trim() ||
      'New creative collaboration prepared inside Studio.',
    tags: trimmedTags.length > 0 ? trimmedTags : ['New'],
    collaborators: ['Amara Okafor'],
    milestones: [
      { id: `${id}-m1`, name: 'Brand brief', due: 'Week 1', status: 'active' },
      {
        id: `${id}-m2`,
        name: 'Concept direction',
        due: 'Week 3',
        status: 'upcoming',
      },
    ],
    tasks: [
      {
        id: `${id}-t1`,
        title: 'Draft the project brief',
        owner: 'Amara Okafor',
        done: false,
      },
    ],
    deliverables: [{ id: `${id}-d1`, name: 'Signed brief', status: 'Pending' }],
    createdAt: 'Today',
  };
}
