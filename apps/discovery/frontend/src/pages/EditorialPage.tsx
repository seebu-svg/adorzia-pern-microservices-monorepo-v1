import { EDITORIAL_STORIES } from '../data/editorial';
import { EditorialHero } from '../features/editorial/components/EditorialHero';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { AppShell } from '../layouts/AppShell';

const SECTION_LINKS = [
  { label: 'Designer stories', href: '/editorial/designer-stories' },
  { label: 'Interviews', href: '/editorial/interviews' },
  { label: 'Industry insights', href: '/editorial/industry-insights' },
] as const;

/** Editorial journal page: /editorial. */
export function EditorialPage() {
  useDocumentTitle('Editorial · Adorzia');

  return (
    <AppShell>
      <div>
        <EditorialHero />

        <section
          id="editorial-stories"
          className="section-space bg-white"
          aria-labelledby="editorial-stories-heading"
        >
          <div className="flex flex-col gap-6 border-b border-[#e6dfd5] pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">The full issue</p>
              <h2
                id="editorial-stories-heading"
                className="editorial-heading mt-3 text-4xl leading-tight text-brand-charcoal sm:text-5xl"
              >
                All Stories
              </h2>
            </div>
            <nav
              aria-label="Editorial sections"
              className="flex flex-wrap gap-x-5 gap-y-2"
            >
              {SECTION_LINKS.map((link) => (
                <a key={link.href} href={link.href} className="section-link">
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="mt-10 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {EDITORIAL_STORIES.map((story, index) => (
              <article key={story.slug} className="group">
                <a href={story.href} className="block">
                  <div className="grid aspect-[4/5] grid-cols-1 grid-rows-1 overflow-hidden bg-[#e9e2d8]">
                    <img
                      src={story.image}
                      alt={story.alt}
                      loading={index < 3 ? 'eager' : 'lazy'}
                      className="col-start-1 row-start-1 size-full object-cover transition duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </div>
                  <p className="mt-5 text-[.6rem] uppercase tracking-[.16em] text-[#8b7562]">
                    {story.category}
                  </p>
                  <h3 className="editorial-heading mt-2 text-3xl leading-tight text-brand-charcoal transition-colors group-hover:text-brand-burgundy">
                    {story.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-stone-500">
                    {story.description}
                  </p>
                  <span className="section-link mt-4">Read the story</span>
                </a>
              </article>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
