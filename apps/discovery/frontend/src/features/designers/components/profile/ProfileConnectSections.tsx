import { useState } from 'react';
import { ArrowRight, ArrowUpRight, BadgeCheck } from 'lucide-react';

import type { DesignerProfile } from '../../../../data/designerProfiles';
import type { DirectoryDesigner } from '../../../../data/designers';
import {
  SectionHeading,
  SectionLink,
} from '../../../landing/components/SectionHeading';

const FIELD_LABEL_CLASS =
  'block text-[.66rem] font-semibold uppercase tracking-[.16em] text-stone-500';
const FIELD_CONTROL_CLASS =
  'mt-2 h-11 w-full rounded-xl border border-stone-200 bg-[#faf8f4] px-4 text-sm text-stone-800 outline-none transition focus:border-[#800020] focus:bg-white focus-visible:ring-2 focus-visible:ring-[#c6a76d]/50';

const COLLABORATION_TYPES = [
  'Paid Design Projects',
  'Freelance Collaborations',
  'Design Commissions',
  'Career Opportunities',
  'Fashion Internships',
] as const;

/** 16 — Social media and professional links. */
export function SocialLinksSection({
  profile,
}: {
  profile: DesignerProfile;
}) {
  return (
    <section
      className="section-space"
      aria-labelledby="profile-socials-heading"
    >
      <SectionHeading
        headingId="profile-socials-heading"
        kicker="Connect"
        title="Social Media & Professional Links"
        description={`Follow ${profile.name} and explore the full professional profile.`}
      />

      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {profile.socials.map((social) => (
          <li key={social.label}>
            <a
              href={social.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${social.label} (${social.handle}) (opens in a new tab)`}
              className="group flex items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[#c6a76d] hover:shadow-md"
            >
              <span className="min-w-0">
                <span className="block text-sm font-medium text-stone-800">
                  {social.label}
                </span>
                <span className="mt-0.5 block break-all text-xs text-stone-500">
                  {social.handle}
                </span>
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 shrink-0 text-stone-400 transition group-hover:text-[#800020]"
              />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** 17 — Follow designer and request collaboration. */
export function FollowCollaborationSection({
  profile,
}: {
  profile: DesignerProfile;
}) {
  const [following, setFollowing] = useState(false);

  return (
    <section
      id="follow-designer"
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="follow-designer-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="follow-designer-heading"
          kicker="Stay Close"
          title="Follow Designer & Request Collaboration"
          description={`Follow ${profile.name} for new work or send a collaboration request directly.`}
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
          <article className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-4">
              <span
                className={`grid size-14 flex-none place-items-center rounded-full bg-gradient-to-br font-display text-xl text-white ${profile.tone}`}
              >
                {profile.mark}
              </span>
              <div>
                <p className="flex items-center gap-1.5 font-display text-2xl">
                  {profile.name}
                  {profile.verified ? (
                    <BadgeCheck
                      aria-hidden="true"
                      className="size-4 fill-[#800020] text-white"
                    />
                  ) : null}
                </p>
                <p className="text-sm text-stone-500">
                  {profile.specialisation} · {profile.city}
                </p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-7 text-stone-600">
              {profile.followers.toLocaleString('en-US')} followers on Adorzia.
              Follow to keep up with new portfolio pieces, collections and
              collaborations.
            </p>
            <button
              type="button"
              aria-pressed={following}
              onClick={() => setFollowing((value) => !value)}
              className={`mt-6 w-full sm:w-auto ${
                following ? 'cta-secondary' : 'cta-primary'
              }`}
            >
              {following ? 'Following' : 'Follow Designer'}
            </button>
            <p className="mt-4 text-xs leading-5 text-stone-500">
              Follow updates are saved to your Adorzia account once signed in.
            </p>
          </article>

          <form
            id="collaboration-request"
            className="rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8"
            onSubmit={(event) => event.preventDefault()}
          >
            <p className="eyebrow">Collaboration Request</p>
            <h3 className="mt-2 font-display text-3xl">
              Work with {profile.name}
            </h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="collab-name" className={FIELD_LABEL_CLASS}>
                  Your name
                </label>
                <input
                  id="collab-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Full name"
                  className={FIELD_CONTROL_CLASS}
                />
              </div>
              <div>
                <label htmlFor="collab-email" className={FIELD_LABEL_CLASS}>
                  Email
                </label>
                <input
                  id="collab-email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className={FIELD_CONTROL_CLASS}
                />
              </div>
              <div>
                <label htmlFor="collab-brand" className={FIELD_LABEL_CLASS}>
                  Brand or company
                </label>
                <input
                  id="collab-brand"
                  name="brand"
                  type="text"
                  placeholder="Optional"
                  className={FIELD_CONTROL_CLASS}
                />
              </div>
              <div>
                <label htmlFor="collab-type" className={FIELD_LABEL_CLASS}>
                  Collaboration type
                </label>
                <select
                  id="collab-type"
                  name="type"
                  className={FIELD_CONTROL_CLASS}
                  defaultValue={COLLABORATION_TYPES[0]}
                >
                  {COLLABORATION_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="collab-message" className={FIELD_LABEL_CLASS}>
                  Message
                </label>
                <textarea
                  id="collab-message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Tell the designer about the project"
                  className={FIELD_CONTROL_CLASS}
                />
              </div>
            </div>
            <button type="submit" className="cta-primary mt-6 w-full sm:w-auto">
              Send Collaboration Request
              <ArrowRight aria-hidden="true" className="size-4" />
            </button>
            <p
              role="status"
              aria-live="polite"
              className="mt-3 min-h-5 text-xs text-[#800020]"
            />
          </form>
        </div>
      </div>
    </section>
  );
}

/** 18 — Similar designers. */
export function SimilarDesignersSection({
  designers,
}: {
  designers: readonly DirectoryDesigner[];
}) {
  return (
    <section
      className="section-space"
      aria-labelledby="profile-similar-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="profile-similar-heading"
          kicker="Keep Discovering"
          title="Similar Designers"
          description="Designers with a related discipline, city or creative point of view."
          action={
            <SectionLink href="/designers">Explore All Designers</SectionLink>
          }
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {designers.map((designer) => (
            <a
              key={designer.slug}
              href={`/designers/${designer.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-xl"
            >
              <div
                className={`portrait-art portrait-art-compact bg-gradient-to-br ${designer.tone}`}
              >
                <span className="portrait-initials">{designer.mark}</span>
                {designer.verified ? (
                  <span className="absolute right-4 top-4 z-[2] inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] text-white backdrop-blur-sm">
                    <BadgeCheck aria-hidden="true" className="size-3.5" />
                    Verified
                  </span>
                ) : null}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-2xl">{designer.name}</h3>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="mt-1 size-4 shrink-0 text-stone-400 transition group-hover:text-[#800020]"
                  />
                </div>
                <p className="mt-1 text-sm text-stone-500">
                  {designer.specialisation} · {designer.city},{' '}
                  {designer.country}
                </p>
                <p className="mt-3 flex-1 text-sm leading-6 text-stone-600">
                  {designer.tagline}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Fallback content for unknown /designers/:username routes. */
export function DesignerNotFound({ username }: { username: string }) {
  return (
    <section
      className="section-space"
      aria-labelledby="profile-not-found-heading"
    >
      <div className="mx-auto max-w-2xl rounded-[2rem] border border-stone-200 bg-white p-10 text-center sm:p-16">
        <p className="eyebrow">Profile Not Found</p>
        <h1
          id="profile-not-found-heading"
          className="editorial-heading mt-3 text-4xl leading-tight sm:text-5xl"
        >
          We couldn’t find “{username}”.
        </h1>
        <p className="mt-4 text-sm leading-7 text-stone-600">
          The designer profile you’re looking for may have moved or not been
          published yet. Explore the directory to discover designers on Adorzia.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="/designers" className="cta-primary">
            Explore All Designers
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
          <a href="/" className="cta-secondary">
            Back to Home
          </a>
        </div>
      </div>
    </section>
  );
}
