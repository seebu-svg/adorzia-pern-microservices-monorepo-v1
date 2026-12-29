import { HERO_IMAGES } from './heroImages';
import { DESIGNER_STORIES, EDITORIAL_ARTICLES } from './landing';

export interface EditorialStory {
  slug: string;
  category: string;
  title: string;
  description: string;
  href: string;
  image: string;
  alt: string;
}

interface StorySeed {
  slug: string;
  title: string;
  description: string;
}

const STORY_MEDIA: Record<string, { image: string; alt: string }> = {
  'a-softer-kind-of-statement': {
    image: HERO_IMAGES.editorialFeature,
    alt: 'Model in an ivory knit and champagne silk beside a sunlit loft window',
  },
  'the-hands-behind-the-weave': {
    image: HERO_IMAGES.editorialStories[0],
    alt: 'Hands threading burgundy and ochre silk on a handloom',
  },
  'light-form-and-feeling': {
    image: HERO_IMAGES.editorialStories[1],
    alt: 'Ivory silk gown on a dress form in a Parisian atelier',
  },
  'who-gets-named-in-the-story': {
    image: HERO_IMAGES.editorialStories[2],
    alt: 'Designer sketching at a wooden studio desk',
  },
  'conversation-with-maison-lumiere': {
    image: HERO_IMAGES.brandsTriptych[2],
    alt: 'Champagne silk couture gown on a dress form in a Parisian atelier',
  },
  'future-of-handwoven-textiles': {
    image: HERO_IMAGES.brandsTriptych[1],
    alt: 'Hands weaving cream, ochre and burgundy threads on a wooden loom',
  },
};

const FALLBACK_MEDIA = {
  image: HERO_IMAGES.editorialFeature,
  alt: 'Editorial fashion photograph from the Adorzia journal',
};

function toStory(seed: StorySeed, category: string): EditorialStory {
  const media = STORY_MEDIA[seed.slug] ?? FALLBACK_MEDIA;

  return {
    slug: seed.slug,
    category,
    title: seed.title,
    description: seed.description,
    href: `/editorial/${seed.slug}`,
    image: media.image,
    alt: media.alt,
  };
}

/** Cover story for the Editorial page masthead. */
export const EDITORIAL_FEATURED_STORY: EditorialStory = toStory(
  DESIGNER_STORIES[0],
  DESIGNER_STORIES[0].type,
);

/** Supporting stories shown alongside the cover story. */
export const EDITORIAL_SECONDARY_STORIES: readonly EditorialStory[] = [
  ...DESIGNER_STORIES.slice(1).map((story) => toStory(story, story.type)),
  ...EDITORIAL_ARTICLES.map((article) => toStory(article, article.category)),
];

/** Complete journal issue, cover story first. */
export const EDITORIAL_STORIES: readonly EditorialStory[] = [
  EDITORIAL_FEATURED_STORY,
  ...EDITORIAL_SECONDARY_STORIES,
];
