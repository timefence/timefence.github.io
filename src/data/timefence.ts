export type ScreenshotId = 'dashboard' | 'statistics' | 'scheduler' | 'settings';

export interface ScreenshotAsset {
  id: ScreenshotId;
  title: string;
  sectionLabel: string;
  src: string;
  webpSrc: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export interface ReleaseDistribution {
  id: 'installer' | 'portable';
  name: string;
  filename: string;
  downloadUrl: string;
  formatLabel: string;
  recommended: boolean;
  summary: string;
}

export const PROJECT_LINKS = {
  github: 'https://github.com/kuronekozero/TimeFence',
  releases: 'https://github.com/kuronekozero/TimeFence/releases',
  issues: 'https://github.com/kuronekozero/TimeFence/issues',
  license: 'https://github.com/kuronekozero/TimeFence/blob/main/LICENSE',
} as const;

export const SYSTEM_REQUIREMENTS = {
  version: '1.0.0',
  os: 'Windows 10 (1809 / 17763+) & Windows 11',
  architecture: 'x64',
  runtime: 'Self-contained (.NET 8 included)',
} as const;

export const SCREENSHOTS: ScreenshotAsset[] = [
  {
    id: 'dashboard',
    title: 'Dashboard',
    sectionLabel: 'Dashboard',
    src: '/assets/aistudio/5219962802292861343_5870eada.jpg',
    webpSrc: '/assets/aistudio/5219962802292861343_5870eada.webp',
    width: 1280,
    height: 688,
    alt: 'TimeFence Dashboard showing application limit controls, application groups, and active rules.',
    caption: 'Application limits, groups, and active rules.',
  },
  {
    id: 'statistics',
    title: 'Statistics',
    sectionLabel: 'Statistics',
    src: '/assets/aistudio/5219962802292861341_35534ab1.jpg',
    webpSrc: '/assets/aistudio/5219962802292861341_35534ab1.webp',
    width: 1280,
    height: 688,
    alt: 'TimeFence Statistics view displaying hourly stacked bar chart, category share, and per-app and website usage.',
    caption: 'Hourly breakdown, category share, and program/website totals.',
  },
  {
    id: 'scheduler',
    title: 'Scheduler',
    sectionLabel: 'Scheduler',
    src: '/assets/aistudio/5219962802292861342_0c86f1a3.jpg',
    webpSrc: '/assets/aistudio/5219962802292861342_0c86f1a3.webp',
    width: 1280,
    height: 688,
    alt: 'TimeFence Scheduler displaying a Monday through Sunday weekly calendar with color-coded blocking and time-limited rules.',
    caption: 'Weekly recurring and one-off schedule rules.',
  },
  {
    id: 'settings',
    title: 'Settings',
    sectionLabel: 'Settings',
    src: '/assets/aistudio/5219962802292861344_f9a401cb.jpg',
    webpSrc: '/assets/aistudio/5219962802292861344_f9a401cb.webp',
    width: 1280,
    height: 688,
    alt: 'TimeFence Settings screen with watchdog protection, password protection, AFK detection, blocking delay, and backup export.',
    caption: 'Watchdog, password lock, AFK detection, blocking delay, and backups.',
  },
];

export const CORE_PILLARS = [
  {
    title: 'App limits',
    detail: 'Per-process .exe daily timers',
    accent: '#3B82F6',
  },
  {
    title: 'Website rules',
    detail: 'Domain tracking, no extension',
    accent: '#06B6D4',
  },
  {
    title: 'App groups',
    detail: 'Shared timers across programs',
    accent: '#8B5CF6',
  },
  {
    title: 'Idle & alerts',
    detail: 'AFK pause and lock warnings',
    accent: '#F59E0B',
  },
] as const;

export const PROTECTION_ITEMS = [
  {
    title: 'Watchdog',
    detail: 'Restarts monitoring if stopped',
    accent: '#10B981',
  },
  {
    title: 'Password lock',
    detail: 'Protects settings and rules',
    accent: '#3B82F6',
  },
  {
    title: 'Blocking delay',
    detail: 'Grace countdown before closing',
    accent: '#F59E0B',
  },
  {
    title: 'Export & import',
    detail: 'Portable config and history backups',
    accent: '#8B5CF6',
  },
] as const;

export const PRIVACY_ITEMS = [
  'No user accounts',
  'No cloud sync',
  'No telemetry',
  'Data stays on device',
  'No subscription',
] as const;

export const DISTRIBUTIONS: ReleaseDistribution[] = [
  {
    id: 'installer',
    name: 'Windows Installer',
    filename: 'TimeFence-Setup-1.0.0-win-x64.exe',
    downloadUrl:
      'https://github.com/kuronekozero/TimeFence/releases/download/v1.0.0/TimeFence-Setup-1.0.0-win-x64.exe',
    formatLabel: 'Setup .exe',
    recommended: true,
    summary: 'Standard setup with Start Menu shortcuts.',
  },
  {
    id: 'portable',
    name: 'Portable Version',
    filename: 'TimeFence-1.0.0-win-x64-portable.zip',
    downloadUrl:
      'https://github.com/kuronekozero/TimeFence/releases/download/v1.0.0/TimeFence-1.0.0-win-x64-portable.zip',
    formatLabel: 'Portable .zip',
    recommended: false,
    summary: 'Extract and run from any folder.',
  },
];
