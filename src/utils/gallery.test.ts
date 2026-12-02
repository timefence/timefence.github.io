import test from 'node:test';
import assert from 'node:assert/strict';
import {
  findScreenshotIndexById,
  getNextScreenshotIndex,
  getPrevScreenshotIndex,
} from './gallery';
import { SCREENSHOTS } from '../data/timefence';

test('getNextScreenshotIndex wraps around cleanly', () => {
  assert.equal(getNextScreenshotIndex(0, 4), 1);
  assert.equal(getNextScreenshotIndex(3, 4), 0);
  assert.equal(getNextScreenshotIndex(0, 0), -1);
});

test('getPrevScreenshotIndex wraps backward cleanly', () => {
  assert.equal(getPrevScreenshotIndex(0, 4), 3);
  assert.equal(getPrevScreenshotIndex(2, 4), 1);
  assert.equal(getPrevScreenshotIndex(0, 0), -1);
});

test('findScreenshotIndexById resolves all four product screenshots', () => {
  assert.equal(findScreenshotIndexById(SCREENSHOTS, 'dashboard'), 0);
  assert.equal(findScreenshotIndexById(SCREENSHOTS, 'statistics'), 1);
  assert.equal(findScreenshotIndexById(SCREENSHOTS, 'scheduler'), 2);
  assert.equal(findScreenshotIndexById(SCREENSHOTS, 'settings'), 3);
});

test('all screenshots define WebP sources and explicit intrinsic dimensions', () => {
  for (const s of SCREENSHOTS) {
    assert.ok(s.webpSrc.endsWith('.webp'));
    assert.ok(s.src.endsWith('.jpg'));
    assert.equal(s.width, 1280);
    assert.equal(s.height, 688);
  }
});
