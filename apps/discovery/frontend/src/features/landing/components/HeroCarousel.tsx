import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { cn } from '@adorzia/ui';

import { HERO_IMAGES } from '../../../data/heroImages';
import { HERO_SLIDES } from '../../../data/landing';

const AUTOPLAY_INTERVAL_MS = 6000;

const SLIDE_ALTS = [
  'Model in a burgundy silk gown standing in a grand, dimly lit hall',
  'Model in an oversized sand and olive coat in a concrete gallery',
  'Designer draping burgundy silk on a dress form in a sunlit atelier',
] as const;

/** 02: Minimal editorial hero carousel with three photographic slides. */
export function HeroCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusVisible, setIsFocusVisible] = useState(false);
  const [isDocumentHidden, setIsDocumentHidden] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [autoplayEpoch, setAutoplayEpoch] = useState(0);
  const slide = HERO_SLIDES[activeSlide] ?? HERO_SLIDES[0];

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => setPrefersReducedMotion(query.matches);

    syncPreference();
    query.addEventListener('change', syncPreference);

    return () => query.removeEventListener('change', syncPreference);
  }, []);

  useEffect(() => {
    const syncVisibility = () => setIsDocumentHidden(document.hidden);

    syncVisibility();
    document.addEventListener('visibilitychange', syncVisibility);

    return () =>
      document.removeEventListener('visibilitychange', syncVisibility);
  }, []);

  useEffect(() => {
    if (
      isHovered ||
      isFocusVisible ||
      isDocumentHidden ||
      prefersReducedMotion ||
      HERO_SLIDES.length < 2
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % HERO_SLIDES.length);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [
    isHovered,
    isFocusVisible,
    isDocumentHidden,
    prefersReducedMotion,
    autoplayEpoch,
  ]);

  const goToSlide = (index: number) => {
    setActiveSlide(index);
    setAutoplayEpoch((value) => value + 1);
  };

  const moveSlide = (direction: number) => {
    setActiveSlide(
      (current) =>
        (current + direction + HERO_SLIDES.length) % HERO_SLIDES.length,
    );
    setAutoplayEpoch((value) => value + 1);
  };

  return (
    <section
      className="hero-bleed"
      aria-roledescription="carousel"
      aria-label="Adorzia highlights"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={(event) => {
        if (
          event.target instanceof Element &&
          event.target.matches(':focus-visible')
        ) {
          setIsFocusVisible(true);
        }
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsFocusVisible(false);
        }
      }}
    >
      <div className="hero-home grid grid-cols-1 grid-rows-1 overflow-hidden bg-[#161211] text-white">
        {HERO_SLIDES.map((item, index) => (
          <img
            key={item.eyebrow}
            src={HERO_IMAGES.homeSlides[index] ?? HERO_IMAGES.homeSlides[0]}
            alt={index === activeSlide ? (SLIDE_ALTS[index] ?? '') : ''}
            aria-hidden={index !== activeSlide}
            draggable={false}
            className={cn(
              'col-start-1 row-start-1 size-full object-cover object-[center_35%] transition-opacity duration-700 ease-out motion-reduce:transition-none sm:object-[center_45%] lg:object-[60%_45%]',
              index === activeSlide
                ? 'opacity-100'
                : 'pointer-events-none opacity-0',
            )}
          />
        ))}

        <div
          aria-hidden="true"
          className="col-start-1 row-start-1 bg-gradient-to-r from-[#141112]/70 via-[#141112]/35 to-[#141112]/5"
        />
        <div
          aria-hidden="true"
          className="col-start-1 row-start-1 bg-gradient-to-t from-[#141112]/55 via-transparent to-[#141112]/10"
        />

        <div className="col-start-1 row-start-1 flex min-h-0 flex-col">
          <div className="mx-auto flex w-full max-w-[90rem] flex-1 flex-col justify-center px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14 2xl:px-16">
            <p className="eyebrow hero-kicker hero-kicker-gold">
              {slide.eyebrow}
            </p>
            <h1 className="editorial-heading mt-4 max-w-4xl text-[2.3rem] leading-[1.04] sm:mt-5 sm:text-[2.65rem] lg:text-[3.35rem] xl:text-[4rem] 2xl:text-[4.65rem]">
              {slide.title}
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-6 text-white/75 sm:mt-5 sm:text-base sm:leading-7">
              {slide.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-3 sm:mt-7">
              <a className="cta-light" href={slide.primaryHref}>
                {slide.primaryLabel}
              </a>
              <a className="cta-outline" href={slide.secondaryHref}>
                {slide.secondaryLabel}
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-8">
              <span className="font-logo text-sm tracking-[.18em] text-[#e2c992]">
                {String(activeSlide + 1).padStart(2, '0')}
                <span className="text-white/40">
                  {' '}
                  / {String(HERO_SLIDES.length).padStart(2, '0')}
                </span>
              </span>
              <span className="hidden text-[.62rem] uppercase tracking-[.2em] text-white/55 sm:inline">
                {slide.note}
              </span>
              <div
                className="flex gap-2"
                role="group"
                aria-label="Choose a highlight"
              >
                {HERO_SLIDES.map((item, index) => (
                  <button
                    key={item.eyebrow}
                    type="button"
                    className={cn(
                      'hero-dot',
                      index === activeSlide && 'hero-dot-active',
                    )}
                    aria-label={`Show highlight ${index + 1}`}
                    aria-current={index === activeSlide ? 'true' : undefined}
                    onClick={() => goToSlide(index)}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="hero-control"
                  aria-label="Previous highlight"
                  onClick={() => moveSlide(-1)}
                >
                  <ChevronLeft
                    aria-hidden="true"
                    strokeWidth={1.6}
                    className="size-[18px]"
                  />
                </button>
                <button
                  type="button"
                  className="hero-control"
                  aria-label="Next highlight"
                  onClick={() => moveSlide(1)}
                >
                  <ChevronRight
                    aria-hidden="true"
                    strokeWidth={1.6}
                    className="size-[18px]"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
