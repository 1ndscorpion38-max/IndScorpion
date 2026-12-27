import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterGalleryItems,
  formatFrameCounter,
  stepLightboxIndex,
} from './galleryLogic';
import { GALLERY_ITEMS } from '../data/galleryData';

test('filterGalleryItems returns all items for "all"', () => {
  const result = filterGalleryItems(GALLERY_ITEMS, 'all');
  assert.equal(result.length, GALLERY_ITEMS.length);
});

test('filterGalleryItems preserves exact sequence: home, engine, history, periodic, scidata', () => {
  const result = filterGalleryItems(GALLERY_ITEMS, 'all');
  assert.deepEqual(
    result.map((item) => item.category),
    ['home', 'engine', 'history', 'periodic', 'scidata']
  );
});

test('filterGalleryItems filters accurately by category', () => {
  const engineItems = filterGalleryItems(GALLERY_ITEMS, 'engine');
  assert.equal(engineItems.length, 1);
  assert.equal(engineItems[0].category, 'engine');

  const sciDataItems = filterGalleryItems(GALLERY_ITEMS, 'scidata');
  assert.equal(sciDataItems.length, 1);
  assert.equal(sciDataItems[0].category, 'scidata');
});

test('stepLightboxIndex wraps forward and backward safely', () => {
  assert.equal(stepLightboxIndex(0, 1, 5), 1);
  assert.equal(stepLightboxIndex(4, 1, 5), 0);
  assert.equal(stepLightboxIndex(0, -1, 5), 4);
  assert.equal(stepLightboxIndex(0, 1, 0), -1);
});

test('formatFrameCounter formats two-digit padded counters', () => {
  assert.equal(formatFrameCounter(0, 6), '01 / 06');
  assert.equal(formatFrameCounter(5, 6), '06 / 06');
  assert.equal(formatFrameCounter(-1, 6), '00 / 00');
  assert.equal(formatFrameCounter(0, 0), '00 / 00');
});
