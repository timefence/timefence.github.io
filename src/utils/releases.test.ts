import test from 'node:test';
import assert from 'node:assert/strict';
import { getDistributionById, isOfficialReleaseUrl } from './releases';

test('getDistributionById returns exact official artifact URLs', () => {
  const installer = getDistributionById('installer');
  assert.equal(installer.filename, 'TimeFence-Setup-1.0.0-win-x64.exe');
  assert.equal(isOfficialReleaseUrl(installer.downloadUrl), true);

  const portable = getDistributionById('portable');
  assert.equal(portable.filename, 'TimeFence-1.0.0-win-x64-portable.zip');
  assert.equal(isOfficialReleaseUrl(portable.downloadUrl), true);
});
