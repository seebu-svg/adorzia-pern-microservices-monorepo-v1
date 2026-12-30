export type PublicationStatusValue =
  | 'draft'
  | 'submitted'
  | 'in_review'
  | 'changes_requested'
  | 'approved'
  | 'scheduled'
  | 'published'
  | 'rejected'
  | 'withdrawn'
  | 'unpublished'
  | 'taken_down'
  | 'archived';

export type GateTypeValue = 'editorial' | 'administrative' | 'brand';
export type GateStateValue = 'not_requested' | 'pending' | 'approved' | 'changes_requested' | 'rejected';

export interface GateSnapshot {
  gate: GateTypeValue;
  required: boolean;
  state: GateStateValue;
}

export interface PublicationVisibilityInput {
  status: PublicationStatusValue;
  scheduledFor: Date | null;
  deletedAt: Date | null;
  profile: {
    profileVisibility: 'private' | 'unlisted' | 'public';
    verificationStatus: 'unverified' | 'pending' | 'verified' | 'suspended' | 'expired';
    deletedAt: Date | null;
  };
}

/** A publication is publicly visible only when published (or scheduled time reached) and not removed. */
export function isPublicationPublic(
  publication: PublicationVisibilityInput,
  now: Date = new Date(),
): boolean {
  if (publication.deletedAt) return false;
  if (publication.profile.deletedAt) return false;
  if (publication.profile.profileVisibility !== 'public') return false;
  if (publication.profile.verificationStatus === 'suspended') return false;
  if (publication.status === 'published') return true;
  if (publication.status === 'scheduled') {
    return publication.scheduledFor !== null && publication.scheduledFor.getTime() <= now.getTime();
  }
  return false;
}

export const EDITABLE_PUBLICATION_STATUSES: readonly PublicationStatusValue[] = [
  'draft',
  'changes_requested',
  'rejected',
];

export const SUBMITTABLE_PUBLICATION_STATUSES: readonly PublicationStatusValue[] = [
  'draft',
  'changes_requested',
  'rejected',
];

export function buildInitialGates(hasBrandGate: boolean): GateSnapshot[] {
  return [
    { gate: 'editorial', required: true, state: 'pending' },
    { gate: 'administrative', required: true, state: 'pending' },
    {
      gate: 'brand',
      required: hasBrandGate,
      state: hasBrandGate ? 'pending' : 'not_requested',
    },
  ];
}

export interface GateEvaluation {
  outcome: 'pending' | 'approved' | 'changes_requested' | 'rejected';
  gate?: GateTypeValue;
}

/** Reduces the gate table into the next publication decision. */
export function evaluatePublicationGates(gates: readonly GateSnapshot[]): GateEvaluation {
  const required = gates.filter((gate) => gate.required);
  const changesRequested = required.find((gate) => gate.state === 'changes_requested');
  if (changesRequested) return { outcome: 'changes_requested', gate: changesRequested.gate };
  const rejected = required.find((gate) => gate.state === 'rejected');
  if (rejected) return { outcome: 'rejected', gate: rejected.gate };
  const pending = required.find((gate) => gate.state !== 'approved');
  if (pending) return { outcome: 'pending', gate: pending.gate };
  return { outcome: 'approved' };
}

export function nextStatusOnApproval(
  scheduledFor: Date | null,
  now: Date = new Date(),
): 'scheduled' | 'published' {
  if (scheduledFor && scheduledFor.getTime() > now.getTime()) return 'scheduled';
  return 'published';
}

export function isPublicationStatus(status: string): status is PublicationStatusValue {
  return [
    'draft',
    'submitted',
    'in_review',
    'changes_requested',
    'approved',
    'scheduled',
    'published',
    'rejected',
    'withdrawn',
    'unpublished',
    'taken_down',
    'archived',
  ].includes(status);
}
