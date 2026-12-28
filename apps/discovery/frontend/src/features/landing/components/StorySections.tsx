import { ArrowRight, Play } from 'lucide-react';

import {
  DESIGNER_STORIES,
  EDITORIAL_ARTICLES,
  FASHION_FILMS,
} from '../../../data/landing';
import { SectionHeading, SectionLink } from './SectionHeading';

/** 09 — Designer stories & interviews. */
export function DesignerStoriesSection() {
  return (
    <section
      className="section-space"
      aria-labelledby="designer-stories-heading"
    >
      <SectionHeading
        headingId="designer-stories-heading"
        kicker="Beyond the Sketch"
        title="Every Creative Journey Has a Story."
        description="Step inside the minds of fashion designers. Discover their inspirations, challenges, creative philosophies and the journeys that define their work."
        action={<SectionLink href="/editorial">Read Their Stories</SectionLink>}
      />

      <div className="mt-10 grid gap-7 md:grid-cols-3">
        {DESIGNER_STORIES.map((story, index) => (
          <a
            href={`/editorial/${story.slug}`}
            key={story.slug}
            className="story-card group"
          >
            <div className={`story-art story-art-${index + 1}`}>
              <span>{story.type}</span>
            </div>
            <p className="eyebrow mt-4">{story.type}</p>
            <h3 className="editorial-heading mt-2 text-3xl leading-tight transition-colors group-hover:text-[#800020]">
              {story.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-stone-500">
              {story.description}
            </p>
            <span className="section-link mt-4">
              Read the story
              <ArrowRight aria-hidden="true" className="size-4" />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

/** 13 — Fashion films & behind the scenes. */
export function FashionFilmsSection() {
  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="fashion-films-heading"
    >
      <SectionHeading
        headingId="fashion-films-heading"
        kicker="Behind the Creation"
        title="Fashion in Motion."
        description="Go beyond the finished creation. Experience the creative processes, craftsmanship, inspirations and untold moments that bring fashion to life."
        action={
          <SectionLink href="/fashion-films">Watch Fashion Films</SectionLink>
        }
      />

      <div className="mt-10 grid gap-7 md:grid-cols-3">
        {FASHION_FILMS.map((film, index) => (
          <a href="/fashion-films" key={film.title} className="group block">
            <div className={`film-art film-art-${index + 1} relative`}>
              <span
                aria-hidden="true"
                className="absolute inset-0 z-10 grid place-items-center"
              >
                <span className="grid size-12 place-items-center rounded-full border border-white/60 bg-black/25 text-white backdrop-blur-sm transition duration-300 group-hover:scale-110 group-hover:bg-[#800020]">
                  <Play
                    aria-hidden="true"
                    className="ml-0.5 size-4 fill-current"
                  />
                </span>
              </span>
              <span className="absolute right-4 top-4 z-10 rounded-full bg-black/35 px-2.5 py-1 text-[.6rem] tracking-[.12em] text-white">
                {film.duration}
              </span>
              <span className="relative z-10 text-[.62rem] uppercase tracking-[.15em] text-white">
                {film.category}
              </span>
            </div>
            <h3 className="editorial-heading mt-4 text-3xl leading-tight transition-colors group-hover:text-[#800020]">
              {film.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-stone-500">
              {film.description}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}

/** 14 — Editorial & fashion news. */
export function EditorialSection() {
  return (
    <section className="section-space" aria-labelledby="editorial-heading">
      <SectionHeading
        headingId="editorial-heading"
        kicker="The Adorzia Edit"
        title="Perspectives That Shape Fashion."
        description="Explore industry developments, creative conversations, designer interviews, craftsmanship and the ideas influencing the future of fashion."
        action={<SectionLink href="/editorial">Explore Editorial</SectionLink>}
      />
      <p className="mt-4 max-w-2xl text-sm leading-6 text-stone-500">
        An editorial perspective that puts creativity and its creators at the
        centre.
      </p>

      <div className="mt-10 grid gap-8 md:grid-cols-3">
        {EDITORIAL_ARTICLES.map((article, index) => (
          <a
            href={`/editorial/${article.slug}`}
            key={article.slug}
            className="group block border-t border-stone-300 pt-6"
          >
            <div className="flex items-center justify-between gap-4 text-[.62rem] uppercase tracking-[.18em] text-stone-400">
              <span>{article.category}</span>
              <span>0{index + 1}</span>
            </div>
            <h3 className="editorial-heading mt-4 text-3xl leading-tight transition-colors group-hover:text-[#800020]">
              {article.title}
            </h3>
            <p className="mt-3 text-sm leading-6 text-stone-500">
              {article.description}
            </p>
            <span className="section-link mt-4">
              Read article
              <ArrowRight aria-hidden="true" className="size-4" />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
