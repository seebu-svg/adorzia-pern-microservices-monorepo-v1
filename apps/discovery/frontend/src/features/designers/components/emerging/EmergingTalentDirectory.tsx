import { ArrowUpRight, BadgeCheck, Search, Sparkles } from 'lucide-react';

import { formatDesignerPlace } from '../../../../data/designers';
import {
  EMERGING_TALENT_CITIES,
  EMERGING_TALENT_SPECIALISATIONS,
  EMERGING_TALENT_SORT_OPTIONS,
  TALENT_TRACKS,
  type EmergingTalent,
  type EmergingTalentFilters,
  type EmergingTalentSort,
  type TalentTrack,
  type TalentTrackFilter,
} from '../../../../data/emergingTalent';
import { SectionHeading } from '../../../landing/components/SectionHeading';

const FIELD_LABEL_CLASS =
  'block text-[.66rem] font-semibold uppercase tracking-[.16em] text-stone-500';
const FIELD_CONTROL_CLASS =
  'mt-2 h-11 w-full rounded-xl border border-stone-200 bg-[#faf8f4] px-4 text-sm text-stone-800 outline-none transition focus:border-[#800020] focus:bg-white focus-visible:ring-2 focus-visible:ring-[#c6a76d]/50';

const TRACK_LABELS: Record<TalentTrack, string> = {
  Independent: 'Independent designers',
  Student: 'Fashion students',
  Graduate: 'Fashion graduates',
};

export interface EmergingTalentDirectorySectionProps {
  filters: EmergingTalentFilters;
  onChange: (filters: EmergingTalentFilters) => void;
  talents: readonly EmergingTalent[];
  totalCount: number;
  onReset: () => void;
}

/** 12 — Emerging Talent Directory: search, filters and sorting. */
export function EmergingTalentDirectorySection({
  filters,
  onChange,
  talents,
  totalCount,
  onReset,
}: EmergingTalentDirectorySectionProps) {
  const update = <K extends keyof EmergingTalentFilters>(
    key: K,
    value: EmergingTalentFilters[K],
  ) => {
    onChange({ ...filters, [key]: value });
  };

  const hasActiveFilters =
    filters.query.trim() !== '' ||
    filters.track !== 'All' ||
    filters.specialisation !== 'All' ||
    filters.location !== 'All' ||
    filters.sort !== 'featured';

  return (
    <section
      id="emerging-talent-directory"
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="emerging-directory-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="emerging-directory-heading"
          kicker="Find the Next Voice"
          title="Emerging Talent Directory"
          description="Search, filter and sort every emerging designer, student and graduate on Adorzia by track, craft and city."
        />

        <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <div className="md:col-span-2">
              <label
                htmlFor="emerging-talent-search"
                className={FIELD_LABEL_CLASS}
              >
                Search emerging talent
              </label>
              <div className="relative">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 mt-1 size-4 -translate-y-1/2 text-stone-400"
                />
                <input
                  id="emerging-talent-search"
                  type="search"
                  value={filters.query}
                  onChange={(event) => update('query', event.target.value)}
                  placeholder="Search by name, specialisation, school or city"
                  className={`${FIELD_CONTROL_CLASS} pl-10`}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="emerging-talent-track"
                className={FIELD_LABEL_CLASS}
              >
                Talent track
              </label>
              <select
                id="emerging-talent-track"
                value={filters.track}
                onChange={(event) =>
                  update('track', event.target.value as TalentTrackFilter)
                }
                className={FIELD_CONTROL_CLASS}
              >
                <option value="All">All talent tracks</option>
                {TALENT_TRACKS.map((track) => (
                  <option key={track} value={track}>
                    {TRACK_LABELS[track]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="emerging-talent-specialisation"
                className={FIELD_LABEL_CLASS}
              >
                Specialisation
              </label>
              <select
                id="emerging-talent-specialisation"
                value={filters.specialisation}
                onChange={(event) =>
                  update(
                    'specialisation',
                    event.target
                      .value as EmergingTalentFilters['specialisation'],
                  )
                }
                className={FIELD_CONTROL_CLASS}
              >
                <option value="All">All specialisations</option>
                {EMERGING_TALENT_SPECIALISATIONS.map((specialisation) => (
                  <option key={specialisation} value={specialisation}>
                    {specialisation}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="emerging-talent-location"
                className={FIELD_LABEL_CLASS}
              >
                Location
              </label>
              <select
                id="emerging-talent-location"
                value={filters.location}
                onChange={(event) => update('location', event.target.value)}
                className={FIELD_CONTROL_CLASS}
              >
                <option value="All">All locations</option>
                {EMERGING_TALENT_CITIES.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="emerging-talent-sort"
                className={FIELD_LABEL_CLASS}
              >
                Sort by
              </label>
              <select
                id="emerging-talent-sort"
                value={filters.sort}
                onChange={(event) =>
                  update('sort', event.target.value as EmergingTalentSort)
                }
                className={FIELD_CONTROL_CLASS}
              >
                {EMERGING_TALENT_SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-end md:col-span-1 lg:col-span-2">
              <button
                type="button"
                onClick={onReset}
                disabled={!hasActiveFilters}
                className="cta-secondary w-full disabled:cursor-not-allowed disabled:opacity-45"
              >
                Reset filters
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-4">
            <p
              role="status"
              aria-live="polite"
              className="text-sm text-stone-600"
            >
              Showing{' '}
              <span className="font-semibold text-stone-900">
                {talents.length}
              </span>{' '}
              of {totalCount} emerging talents
            </p>
            <a
              href="#emerging-talent-directory"
              className="text-xs font-semibold uppercase tracking-[.14em] text-[#800020] transition hover:text-[#4c0013]"
            >
              Directory results
            </a>
          </div>
        </div>

        {talents.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center">
            <p className="font-display text-3xl text-stone-900">
              No emerging talent matches your search.
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-stone-500">
              Try a different name, track, craft or city — or reset the filters
              to see every emerging designer in the directory.
            </p>
            <button
              type="button"
              onClick={onReset}
              className="cta-primary mt-6"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {talents.map((talent) => (
              <a
                key={talent.slug}
                href={`/designers/${talent.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-xl"
              >
                <div
                  className={`portrait-art portrait-art-compact bg-gradient-to-br ${talent.tone}`}
                >
                  <span className="portrait-initials">{talent.mark}</span>
                  <span className="absolute left-4 top-4 z-[2] rounded-full bg-white/85 px-3 py-1 text-[.6rem] font-semibold uppercase tracking-[.14em] text-[#800020] backdrop-blur-sm">
                    {talent.track}
                  </span>
                  {talent.verified ? (
                    <span className="absolute right-4 top-4 z-[2] inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] text-white backdrop-blur-sm">
                      <BadgeCheck aria-hidden="true" className="size-3.5" />
                      Verified
                    </span>
                  ) : null}
                  {talent.featuredEmerging ? (
                    <span className="absolute bottom-4 right-4 z-[2] inline-flex items-center gap-1 rounded-full bg-black/30 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] text-white backdrop-blur-sm">
                      <Sparkles aria-hidden="true" className="size-3" />
                      Featured
                    </span>
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-2xl">{talent.name}</h3>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="mt-1 size-4 shrink-0 text-stone-400 transition group-hover:text-[#800020]"
                    />
                  </div>
                  <p className="mt-1 text-sm text-stone-500">
                    {talent.specialisation} · {formatDesignerPlace(talent)}
                  </p>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-[.14em] text-[#800020]">
                    {talent.affiliation}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-6 text-stone-600">
                    {talent.tagline}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3 text-[.64rem] uppercase tracking-[.14em] text-stone-400">
                    <span>{talent.focus}</span>
                    {talent.risingRank !== null ? (
                      <span className="text-[#800020]">
                        Rising #{talent.risingRank}
                      </span>
                    ) : null}
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
