import type { ScreenshotAsset, ScreenshotId } from '../data/timefence';

export function getNextScreenshotIndex(currentIndex: number, total: number): number {
  if (total <= 0) return -1;
  const normalized = ((currentIndex % total) + total) % total;
  return (normalized + 1) % total;
}

export function getPrevScreenshotIndex(currentIndex: number, total: number): number {
  if (total <= 0) return -1;
  const normalized = ((currentIndex % total) + total) % total;
  return (normalized - 1 + total) % total;
}

export function findScreenshotIndexById(
  screenshots: Pick<ScreenshotAsset, 'id'>[],
  id: ScreenshotId
): number {
  return screenshots.findIndex((item) => item.id === id);
}
