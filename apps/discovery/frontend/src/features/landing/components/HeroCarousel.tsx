import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { useState } from 'react';

import { HERO_SLIDES } from '../../../data/landing';

/** 02 — Hero banner with three editorial slides. */
export function HeroCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);
  const slide = HERO_SLIDES[activeSlide] ?? HERO_SLIDES[0];
  const moveSlide = (direction: number) =>
    setActiveSlide(
      (current) =>
        (current + direction + HERO_SLIDES.length) % HERO_SLIDES.length,
    );

  return (
    <section
      className={`hero-panel hero-panel-${activeSlide + 1} relative isolate flex min-h-[600px] items-end overflow-hidden rounded-b-[2rem] sm:min-h-[720px]`}
      aria-roledescription="carousel"
      aria-label="Adorzia highlights"
    >
      <div className="hero-art" aria-hidden="true">
        <div className="hero-sun" />
        <div className="hero-figure">
          <div className="hero-head" />
          <div className="hero-body" />
          <div className="hero-skirt" />
        </div>
        <div className="hero-arch" />
      </div>

      <div className="relative z-10 max-w-4xl px-6 pb-16 pt-32 text-white sm:px-14 sm:pb-20">
        <p className="eyebrow text-[#e2c992]">
          <Sparkles className="mr-2 inline size-3.5" />
          {slide.eyebrow}
        </p>
        <h1 className="editorial-heading mt-5 max-w-3xl text-5xl leading-[1.02] sm:text-7xl">
          {slide.title}
        </h1>
        <p className="mt-6 max-w-xl text-base leading-7 text-white/75 sm:text-lg">
          {slide.description}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="cta-light" href={slide.primaryHref}>
            {slide.primaryLabel}
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
          <a className="cta-outline" href={slide.secondaryHref}>
            {slide.secondaryLabel}
          </a>
        </div>
      </div>

      <div className="absolute bottom-6 right-8 z-10 hidden items-center gap-4 md:flex">
        <span className="mr-2 text-right text-xs uppercase tracking-[.2em] text-white/60">
          {slide.note}
        </span>
        <button
          type="button"
          className="hero-control"
          aria-label="Previous highlight"
          onClick={() => moveSlide(-1)}
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
        </button>
        <button
          type="button"
          className="hero-control"
          aria-label="Next highlight"
          onClick={() => moveSlide(1)}
        >
          <ArrowRight aria-hidden="true" className="size-4" />
        </button>
      </div>

      <div
        className="absolute bottom-6 left-6 z-10 flex gap-2 sm:left-14"
        aria-label="Choose a highlight"
      >
        {HERO_SLIDES.map((item, index) => (
          <button
            key={item.eyebrow}
            type="button"
            className={`hero-dot ${index === activeSlide ? 'hero-dot-active' : ''}`}
            aria-label={`Show highlight ${index + 1}`}
            aria-current={index === activeSlide ? 'true' : undefined}
            onClick={() => setActiveSlide(index)}
          />
        ))}
      </div>
    </section>
  );
}
