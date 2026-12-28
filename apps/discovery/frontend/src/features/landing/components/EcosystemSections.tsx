import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Compass,
  LayoutGrid,
  Star,
  Trophy,
  type LucideIcon,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';

import {
  COMMUNITY_PATHS,
  ECOSYSTEM_ITEMS,
  type EcosystemKey,
} from '../../../data/landing';
import { SectionHeading, SectionLink } from './SectionHeading';

const ECOSYSTEM_ICONS: Record<EcosystemKey, LucideIcon> = {
  discovery: Compass,
  studio: LayoutGrid,
  brand: Building2,
  styleathon: Trophy,
  spotlight: Star,
};

const ECOSYSTEM_SPANS: Record<EcosystemKey, string> = {
  discovery: 'lg:col-span-3',
  studio: 'lg:col-span-3',
  brand: 'lg:col-span-2',
  styleathon: 'lg:col-span-2',
  spotlight: 'lg:col-span-2',
};

/** 15 — The Adorzia ecosystem. */
export function EcosystemSection() {
  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="ecosystem-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="ecosystem-heading"
          kicker="One Vision. Connected Possibilities."
          title="Built Around Creativity."
          description="An interconnected fashion ecosystem designed to empower designers, enable brands and bring creative recognition to the forefront of the industry."
          action={
            <SectionLink href="/how-it-works">
              Discover Our Ecosystem
            </SectionLink>
          }
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {ECOSYSTEM_ITEMS.map((item, index) => {
            const Icon = ECOSYSTEM_ICONS[item.key];

            return (
              <a
                key={item.key}
                href={item.href}
                className={`group flex min-h-44 flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-lg ${ECOSYSTEM_SPANS[item.key]}`}
              >
                <div className="flex items-start justify-between">
                  <span className="grid size-11 place-items-center rounded-full bg-[#f4ece2] text-[#800020]">
                    <Icon
                      aria-hidden="true"
                      strokeWidth={1.6}
                      className="size-5"
                    />
                  </span>
                  <span className="text-[.62rem] uppercase tracking-[.18em] text-stone-400">
                    0{index + 1}
                  </span>
                </div>
                <div className="mt-6">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-2xl">{item.name}</h3>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-stone-400 transition group-hover:text-[#800020]"
                    />
                  </div>
                  <p className="mt-2 text-sm leading-6 text-stone-500">
                    {item.description}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** 16 — Join the Adorzia community. */
export function CommunitySection() {
  return (
    <section className="section-space" aria-labelledby="community-heading">
      <div className="mx-auto max-w-3xl text-center">
        <p className="eyebrow">The Future Belongs to the Creators</p>
        <h2
          id="community-heading"
          className="editorial-heading mt-3 text-5xl leading-[1.03] sm:text-6xl"
        >
          Be Part of a New Fashion Narrative.
        </h2>
        <p className="mt-5 leading-7 text-stone-600">
          Together, we can build a fashion industry where creativity is
          recognised, talent is empowered and every contribution matters.
        </p>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {COMMUNITY_PATHS.map((path) => (
          <article
            key={path.audience}
            className={`${
              path.tone === 'designer'
                ? 'community-designer'
                : 'community-brand'
            } relative overflow-hidden rounded-[2rem] p-8 text-white sm:p-12`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full border border-white/10"
            />
            <div className="relative z-10 flex h-full flex-col items-start">
              <p className="eyebrow text-[#e2c992]">{path.audience}</p>
              <p className="mt-4 font-display text-3xl leading-tight text-[#e2c992] sm:text-4xl">
                {path.tagline}
              </p>
              <p className="mt-4 max-w-md text-sm leading-7 text-white/70">
                {path.description}
              </p>
              <a href={path.ctaHref} className="cta-light mt-8">
                {path.ctaLabel}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/** 17 — Newsletter. */
export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
  };

  return (
    <section className="section-space" aria-labelledby="newsletter-heading">
      <div className="newsletter-panel relative overflow-hidden rounded-[2rem] p-8 text-white sm:p-12 lg:p-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 size-80 rounded-full border border-white/10"
        />
        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1fr_.9fr]">
          <div>
            <p className="eyebrow text-[#e2c992]">Stay Inspired</p>
            <h2
              id="newsletter-heading"
              className="editorial-heading mt-3 text-4xl leading-tight sm:text-5xl"
            >
              The Future of Fashion, Delivered.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/70">
              Discover emerging talent, remarkable collections, creative
              opportunities and the latest stories from across the Adorzia
              ecosystem.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="w-full">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your email address"
                className="h-12 w-full flex-1 rounded-full border border-white/25 bg-white/10 px-5 text-sm text-white placeholder:text-white/50 focus:border-[#e2c992] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e2c992]"
              />
              <button type="submit" className="cta-light shrink-0">
                Subscribe
                <ArrowRight aria-hidden="true" className="size-4" />
              </button>
            </div>
            <p
              role="status"
              aria-live="polite"
              className="mt-3 min-h-5 text-xs text-[#e2c992]"
            >
              {subscribed
                ? 'Thank you — the future of fashion is on its way to your inbox.'
                : ''}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
