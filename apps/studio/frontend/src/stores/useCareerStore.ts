import { create } from 'zustand';

import {
  STUDIO_JOB_APPLICATIONS,
  STUDIO_JOB_LISTINGS,
  STUDIO_OPPORTUNITY_LISTINGS,
  type StudioJobApplication,
  type StudioJobListing,
  type StudioOpportunityListing,
} from '../data/studioModules';
import { readStoredValue, writeStoredValue } from './persistence';

/** Browser-storage key for saved and applied career activity. */
export const CAREER_STORAGE_KEY = 'adorzia.studio.career';

interface StoredCareer {
  opportunities: StudioOpportunityListing[];
  jobs: StudioJobListing[];
  applications: StudioJobApplication[];
}

function seedOpportunities(): StudioOpportunityListing[] {
  return STUDIO_OPPORTUNITY_LISTINGS.map((listing) => ({
    ...listing,
    deliverables: [...listing.deliverables],
  }));
}

function seedJobs(): StudioJobListing[] {
  return STUDIO_JOB_LISTINGS.map((listing) => ({
    ...listing,
    skills: [...listing.skills],
  }));
}

function seedApplications(): StudioJobApplication[] {
  return STUDIO_JOB_APPLICATIONS.map((application) => ({ ...application }));
}

function seedCareer(): StoredCareer {
  return {
    opportunities: seedOpportunities(),
    jobs: seedJobs(),
    applications: seedApplications(),
  };
}

function isStoredCareer(value: unknown): value is StoredCareer {
  if (typeof value !== 'object' || value === null) return false;
  const record = value as Partial<StoredCareer>;
  return (
    Array.isArray(record.opportunities) &&
    Array.isArray(record.jobs) &&
    Array.isArray(record.applications)
  );
}

interface CareerState {
  opportunities: StudioOpportunityListing[];
  jobs: StudioJobListing[];
  applications: StudioJobApplication[];
  toggleOpportunitySaved: (id: string) => void;
  applyToOpportunity: (id: string) => void;
  applyToJob: (job: StudioJobListing) => void;
  resetCareer: () => void;
}

function persist(state: StoredCareer): void {
  writeStoredValue(CAREER_STORAGE_KEY, state);
}

const initialCareer = readStoredValue<StoredCareer>(
  CAREER_STORAGE_KEY,
  seedCareer(),
  isStoredCareer,
);

/**
 * Career workspace state shared by Opportunities and the Job Portal: saved
 * briefs, submitted applications and tracked job applications survive both
 * navigation and reloads.
 */
export const useCareerStore = create<CareerState>()((set) => ({
  opportunities: initialCareer.opportunities,
  jobs: initialCareer.jobs,
  applications: initialCareer.applications,
  toggleOpportunitySaved: (id) =>
    set((state) => {
      const opportunities = state.opportunities.map((listing) =>
        listing.id === id
          ? {
              ...listing,
              saved: !listing.saved,
              applicationStatus:
                !listing.saved && listing.applicationStatus === 'Not applied'
                  ? 'Saved'
                  : listing.saved && listing.applicationStatus === 'Saved'
                    ? 'Not applied'
                    : listing.applicationStatus,
            }
          : listing,
      );
      persist({
        opportunities,
        jobs: state.jobs,
        applications: state.applications,
      });
      return { opportunities };
    }),
  applyToOpportunity: (id) =>
    set((state) => {
      const opportunities = state.opportunities.map((listing) =>
        listing.id === id
          ? { ...listing, saved: true, applicationStatus: 'Applied' as const }
          : listing,
      );
      persist({
        opportunities,
        jobs: state.jobs,
        applications: state.applications,
      });
      return { opportunities };
    }),
  applyToJob: (job) =>
    set((state) => {
      const existing = state.jobs.find((item) => item.id === job.id);
      if (!existing || existing.applied) return state;
      const jobs = state.jobs.map((item) =>
        item.id === job.id ? { ...item, applied: true } : item,
      );
      const applications: StudioJobApplication[] = [
        {
          id: `application-${job.id}`,
          role: job.title,
          company: job.company,
          stage: 'Applied',
          appliedOn: 'Today',
          nextStep: 'Application received by the hiring team',
        },
        ...state.applications,
      ];
      persist({ opportunities: state.opportunities, jobs, applications });
      return { jobs, applications };
    }),
  resetCareer: () =>
    set(() => {
      const career = seedCareer();
      persist(career);
      return career;
    }),
}));

/** Restores the seeded career snapshot (used by tests and reset actions). */
export function resetCareerStore(): void {
  useCareerStore.setState(seedCareer());
}
