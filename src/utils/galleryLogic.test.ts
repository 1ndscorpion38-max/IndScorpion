import test from 'node:test';
import assert from 'node:assert/strict';
import { formatFrameCounter, stepLightboxIndex } from './galleryLogic';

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
