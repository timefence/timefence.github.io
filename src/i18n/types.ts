import type { ScreenshotId } from '../data/timefence';

export interface LocalizedScreenshotText {
  title: string;
  sectionLabel: string;
  alt: string;
  caption: string;
}

export interface SiteTranslations {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    primaryLabel: string;
    mobileLabel: string;
    features: string;
    privacy: string;
    download: string;
    github: string;
    downloadCta: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  hero: {
    badge: string;
    line1: string;
    line2: string;
    line3: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
  features: {
    pillars: readonly [
      { title: string; detail: string },
      { title: string; detail: string },
      { title: string; detail: string },
      { title: string; detail: string },
    ];
    statsTitle: string;
    statsDescription: string;
    statCategories: readonly [string, string, string, string, string];
    schedulerTitle: string;
    schedulerDescription: string;
    protectionTitle: string;
    protectionItems: readonly [
      { title: string; detail: string },
      { title: string; detail: string },
      { title: string; detail: string },
      { title: string; detail: string },
    ];
  };
  privacy: {
    title: string;
    subtitle: string;
    items: readonly [string, string, string, string, string];
  };
  download: {
    titlePrefix: string;
    requirements: string;
    allReleases: string;
    installer: {
      name: string;
      formatLabel: string;
      summary: string;
      cta: string;
    };
    portable: {
      name: string;
      formatLabel: string;
      summary: string;
      cta: string;
    };
  };
  footer: {
    mitLicense: string;
    navLabel: string;
    github: string;
    releases: string;
    bugReports: string;
    licenseLink: string;
  };
  gallery: {
    expand: string;
    inspectAriaTemplate: string;
    prevAria: string;
    nextAria: string;
    closeAria: string;
    screenshots: Record<ScreenshotId, LocalizedScreenshotText>;
  };
}
