export type CreditStatusValue =
  | 'draft'
  | 'submitted'
  | 'awaiting_brand_confirmation'
  | 'brand_confirmed'
  | 'under_review'
  | 'verified'
  | 'disputed'
  | 'rejected'
  | 'withdrawn';

export const CREDIT_STATUSES: readonly CreditStatusValue[] = [
  'draft',
  'submitted',
  'awaiting_brand_confirmation',
  'brand_confirmed',
  'under_review',
  'verified',
  'disputed',
  'rejected',
  'withdrawn',
];

/** Credits are publicly visible only once verified by Admin. */
export function isCreditPublic(status: string): boolean {
  return status === 'verified';
}

export function isCreditEditable(status: string): boolean {
  return status === 'draft' || status === 'rejected';
}

export function isCreditSubmittable(status: string): boolean {
  return status === 'draft' || status === 'rejected';
}

export function isCreditWithdrawable(status: string): boolean {
  return [
    'draft',
    'submitted',
    'awaiting_brand_confirmation',
    'brand_confirmed',
    'under_review',
    'disputed',
  ].includes(status);
}

export function isCreditDisputable(status: string): boolean {
  return ['awaiting_brand_confirmation', 'brand_confirmed', 'under_review', 'verified'].includes(status);
}
