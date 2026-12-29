/**
 * Editorial hero photography served from /public/images/heroes.
 *
 * The assets share a muted palette of oxblood, champagne and charcoal so the
 * page heroes read as one campaign across the Adorzia website.
 */
export const HERO_IMAGES = {
  homeSlides: [
    '/images/heroes/hero-home-1.jpg',
    '/images/heroes/hero-home-2.jpg',
    '/images/heroes/hero-home-3.jpg',
  ],
  designersPortrait: '/images/heroes/hero-designers.jpg',
  brandsTriptych: [
    '/images/heroes/hero-brands-1.jpg',
    '/images/heroes/hero-brands-2.jpg',
    '/images/heroes/hero-brands-3.jpg',
  ],
  collectionsCover: '/images/heroes/hero-collections-cover.jpg',
  collectionsLooks: [
    '/images/heroes/hero-collections-look-1.jpg',
    '/images/heroes/hero-collections-look-2.jpg',
  ],
  collaborationsHouse: '/images/heroes/hero-collaborations-left.jpg',
  collaborationsDesigner: '/images/heroes/hero-collaborations-right.jpg',
  spotlightFeature: '/images/heroes/hero-spotlight.jpg',
  editorialFeature: '/images/heroes/hero-editorial-feature.jpg',
  editorialStories: [
    '/images/heroes/hero-editorial-story-1.jpg',
    '/images/heroes/hero-editorial-story-2.jpg',
    '/images/heroes/hero-editorial-story-3.jpg',
  ],
} as const;
