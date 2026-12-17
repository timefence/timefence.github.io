import {
  DISTRIBUTIONS,
  SYSTEM_REQUIREMENTS,
  type ReleaseDistribution,
} from '../data/timefence';

export function getDistributionById(id: ReleaseDistribution['id']): ReleaseDistribution {
  const found = DISTRIBUTIONS.find((d) => d.id === id);
  return found ?? DISTRIBUTIONS[0];
}

export function isOfficialReleaseUrl(url: string): boolean {
  return url.startsWith(
    `https://github.com/kuronekozero/TimeFence/releases/download/v${SYSTEM_REQUIREMENTS.version}/`
  );
}
