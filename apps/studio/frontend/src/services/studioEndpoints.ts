/**
 * Studio API endpoint map for the future backend integration. Every
 * repository in this folder is shaped against these paths so replacing the
 * mock adapter with a live HTTP client is a single module swap.
 */
export const STUDIO_ENDPOINTS = {
  portfolio: '/studio/portfolio/projects',
  projects: '/studio/projects',
  libraryAssets: '/studio/library/assets',
  publications: '/studio/publications',
  opportunities: '/studio/opportunities',
  jobs: '/studio/jobs',
  teamMembers: '/studio/team/members',
  help: '/studio/help-support',
  notifications: '/studio/notifications',
} as const;

export type StudioEndpoint =
  (typeof STUDIO_ENDPOINTS)[keyof typeof STUDIO_ENDPOINTS];

/**
 * Mock transport standing in for the Studio API client. Resolves with a fresh
 * snapshot of the local dataset and never performs network I/O.
 */
export async function mockStudioRequest<T>(
  endpoint: StudioEndpoint,
  resolve: () => T,
): Promise<T> {
  void endpoint;
  await Promise.resolve();
  return resolve();
}
