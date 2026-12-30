import { describe, expect, it } from 'vitest';

import {
  STUDIO_COVERS,
  STUDIO_HEROES,
  STUDIO_ILLUSTRATIONS,
  STUDIO_IMAGE_PATHS,
  STUDIO_MOODBOARD_TILES,
  getBrandImagery,
  getLibraryAssetImagery,
  getPortfolioImagery,
  getSketchImagery,
  stableHash,
} from '../src/data/studioImagery';

const allAssets = [
  ...Object.values(STUDIO_HEROES),
  ...Object.values(STUDIO_COVERS),
  ...STUDIO_MOODBOARD_TILES.map((tile) => tile.image),
];

describe('Studio imagery manifest', () => {
  it('exposes every hero, cover and moodboard asset with paths and alt text', () => {
    expect(Object.keys(STUDIO_HEROES)).toHaveLength(15);
    expect(Object.keys(STUDIO_COVERS)).toHaveLength(8);
    expect(STUDIO_MOODBOARD_TILES).toHaveLength(6);

    for (const asset of allAssets) {
      expect(asset.src.startsWith('/images/studio/')).toBe(true);
      expect(asset.src).toMatch(/\.jpg$/);
      expect(asset.alt.trim().length).toBeGreaterThan(12);
    }

    for (const tile of STUDIO_MOODBOARD_TILES) {
      expect(tile.label.trim().length).toBeGreaterThan(0);
    }
  });

  it('lists unique static photo paths matching the manifest', () => {
    expect(STUDIO_IMAGE_PATHS).toHaveLength(
      Object.keys(STUDIO_HEROES).length +
        Object.keys(STUDIO_COVERS).length +
        STUDIO_MOODBOARD_TILES.length,
    );
    expect(new Set(STUDIO_IMAGE_PATHS).size).toBe(STUDIO_IMAGE_PATHS.length);
  });

  it('provides bundled illustration assets', () => {
    const illustrations = Object.values(STUDIO_ILLUSTRATIONS);
    expect(illustrations).toHaveLength(9);
    for (const illustration of illustrations) {
      expect(typeof illustration).toBe('string');
      expect(illustration.length).toBeGreaterThan(0);
    }
  });
});

describe('Studio imagery helpers', () => {
  it('hashes strings deterministically', () => {
    expect(stableHash('atelier-noir')).toBe(stableHash('atelier-noir'));
    expect(stableHash('atelier-noir')).not.toBe(stableHash('indigo-print'));
    expect(stableHash('')).toBe(0);
  });

  it('maps portfolio categories to their curated cover pools', () => {
    const bridal = getPortfolioImagery('bridal');
    expect([
      STUDIO_COVERS.lookbookIvory.src,
      STUDIO_COVERS.resortLight.src,
    ]).toContain(bridal.src);
    expect(getPortfolioImagery('bridal', 'look-2')).toEqual(
      getPortfolioImagery('bridal', 'look-2'),
    );

    const eveningwear = getPortfolioImagery('eveningwear');
    expect([
      STUDIO_COVERS.eveningwearVelvet.src,
      STUDIO_COVERS.runwayLook.src,
    ]).toContain(eveningwear.src);
  });

  it('maps sketch, library and brand seeds to the correct pools', () => {
    const sketch = getSketchImagery('sketch-1');
    expect([
      STUDIO_COVERS.sketchAtelier.src,
      STUDIO_COVERS.fashionDesign.src,
    ]).toContain(sketch.src);
    expect(getSketchImagery('sketch-1')).toEqual(getSketchImagery('sketch-1'));

    const reference = getLibraryAssetImagery('Reference', 'ref-1');
    expect(STUDIO_MOODBOARD_TILES.map((tile) => tile.image.src)).toContain(
      reference.src,
    );

    const lookbook = getLibraryAssetImagery('Lookbook', 'look-1');
    expect([
      STUDIO_COVERS.lookbookIvory.src,
      STUDIO_COVERS.runwayLook.src,
      STUDIO_COVERS.eveningwearVelvet.src,
    ]).toContain(lookbook.src);

    const brand = getBrandImagery('maison-lumiere');
    expect(getBrandImagery('maison-lumiere')).toEqual(brand);
    expect(STUDIO_IMAGE_PATHS).toContain(brand.src);
  });
});
