import { useEffect } from 'react';

import { usePortfolioStore } from '../features/portfolio/store/usePortfolioStore';
import { useLivePortfolioRepository } from '../services/repositories/portfolioRepository';
import {
  applyOwnerProfile,
  useOwnerProfileRepository,
} from '../services/repositories/profileRepository';

/**
 * Hydrates the Studio client stores from the live owner APIs when an OIDC
 * session exists. Renders nothing and stays idle during static rendering and
 * unauthenticated demo sessions.
 */
export function LiveStudioSync() {
  const ownerProfile = useOwnerProfileRepository();
  const portfolio = useLivePortfolioRepository();

  useEffect(() => {
    if (ownerProfile.data) applyOwnerProfile(ownerProfile.data);
  }, [ownerProfile.data]);

  useEffect(() => {
    if (portfolio.data) {
      usePortfolioStore.getState().hydrateProjects(portfolio.data);
    }
  }, [portfolio.data]);

  return null;
}
