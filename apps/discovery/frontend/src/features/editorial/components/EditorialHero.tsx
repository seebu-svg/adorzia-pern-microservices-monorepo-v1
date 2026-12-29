import {
  EDITORIAL_FEATURED_STORY,
  EDITORIAL_SECONDARY_STORIES,
} from '../../../data/editorial';

const ISSUE_HIGHLIGHTS = EDITORIAL_SECONDARY_STORIES.slice(0, 3);

/** 01: Magazine masthead with a featured cover story for the Editorial page. */
export function EditorialHero() {
  return (
    <section
      className="hero-bleed hero-main hero-panel overflow-hidden bg-[#faf8f4]"
      aria-labelledby="editorial-hero-heading"
    >
      <div className="mx-auto flex h-full w-full max-w-[90rem] flex-col px-5 pb-4 pt-4 sm:px-10 lg:px-14 lg:pb-5 lg:pt-5 2xl:px-16">
        <header className="relative border-y-2 border-brand-charcoal py-2.5 text-center sm:py-3">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[3px] h-px bg-[#c6a76d]/55"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-[3px] h-px bg-[#c6a76d]/55"
          />
          <p className="text-[.62rem] uppercase tracking-[.3em] text-[#8b7562]">
            The Adorzia Journal
          </p>
          <div className="mt-1 flex items-center justify-center gap-4 sm:gap-6">
            <span
              aria-hidden="true"
              className="hidden h-px w-10 bg-[#c6a76d] sm:block"
            />
            <h1 className="font-logo text-2xl tracking-[.32em] text-brand-charcoal sm:text-3xl">
              EDITORIAL
            </h1>
            <span
              aria-hidden="true"
              className="hidden h-px w-10 bg-[#c6a76d] sm:block"
            />
          </div>
          <p className="mt-1 text-xs text-stone-500 sm:text-sm">
            Fashion, craft and the people moving it forward.
          </p>
        </header>

        <div className="mt-3 grid min-h-0 flex-1 gap-5 lg:mt-4 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-8">
          <article className="group flex min-h-0 items-center">
            <a
              href={EDITORIAL_FEATURED_STORY.href}
              className="flex w-full items-center gap-3 sm:gap-5 lg:gap-6"
            >
              <div className="relative grid h-24 w-24 shrink-0 grid-cols-1 grid-rows-1 overflow-hidden bg-[#e9e2d8] sm:h-40 sm:w-[42%] lg:h-48">
                <img
                  src={EDITORIAL_FEATURED_STORY.image}
                  alt={EDITORIAL_FEATURED_STORY.alt}
                  className="col-start-1 row-start-1 size-full object-cover object-center transition duration-700 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-1.5 border border-[#e2c992]/50"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-2 text-[.62rem] uppercase tracking-[.18em] text-brand-burgundy">
                  <span
                    aria-hidden="true"
                    className="h-px w-4 bg-[#c6a76d]"
                  />
                  Cover story · {EDITORIAL_FEATURED_STORY.category}
                </p>
                <h2
                  id="editorial-hero-heading"
                  className="editorial-heading mt-1 line-clamp-2 max-w-3xl text-xl leading-[1.05] text-brand-charcoal transition-colors group-hover:text-brand-burgundy sm:mt-1.5 sm:text-3xl lg:text-4xl"
                >
                  {EDITORIAL_FEATURED_STORY.title}
                </h2>
                <p className="mt-2 hidden max-w-2xl line-clamp-2 text-sm leading-6 text-stone-600 sm:block">
                  {EDITORIAL_FEATURED_STORY.description}
                </p>
                <span className="section-link mt-2">Read the story</span>
              </div>
            </a>
          </article>

          <aside aria-label="Also in this issue" className="hidden lg:block">
            <div className="flex items-baseline justify-between gap-4 border-b border-brand-charcoal pb-2">
              <h2 className="eyebrow">Also in this issue</h2>
              <span className="font-logo text-xs tracking-[.18em] text-[#8b7562]">
                02–06
              </span>
            </div>
            <ol className="divide-y divide-[#e3dbcf]">
              {ISSUE_HIGHLIGHTS.map((story, index) => (
                <li key={story.slug}>
                  <a href={story.href} className="group flex gap-3 py-2.5">
                    <span className="font-logo mt-0.5 w-5 shrink-0 text-xs text-[#c6a76d]">
                      {String(index + 2).padStart(2, '0')}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[.58rem] uppercase tracking-[.16em] text-[#8b7562]">
                        {story.category}
                      </span>
                      <span className="mt-0.5 block truncate font-display text-base leading-snug text-brand-charcoal transition-colors group-hover:text-brand-burgundy">
                        {story.title}
                      </span>
                      <span className="sr-only">{story.description}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ol>
            <a
              href="#editorial-stories"
              className="section-link mt-1.5 inline-flex"
            >
              Browse all stories
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
