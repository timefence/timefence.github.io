import React from 'react';
import { PROJECT_LINKS } from '../data/timefence';
import { useTranslation } from '../i18n/LanguageContext';
import { TimeFenceLogo } from './TimeFenceLogo';

export const Footer: React.FC = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-[#0B1120]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <a
            href="#top"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#F8FAFC] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded"
          >
            <TimeFenceLogo className="w-5 h-5 shrink-0" />
            <span>TimeFence</span>
          </a>
          <span className="text-xs text-[#94A3B8]">{t.footer.mitLicense}</span>
        </div>

        <nav
          aria-label={t.footer.navLabel}
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#94A3B8]"
        >
          <a
            href={PROJECT_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F8FAFC] transition-colors whitespace-nowrap"
          >
            {t.footer.github}
          </a>
          <a
            href={PROJECT_LINKS.releases}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F8FAFC] transition-colors whitespace-nowrap"
          >
            {t.footer.releases}
          </a>
          <a
            href={PROJECT_LINKS.issues}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F8FAFC] transition-colors whitespace-nowrap"
          >
            {t.footer.bugReports}
          </a>
          <a
            href={PROJECT_LINKS.license}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F8FAFC] transition-colors whitespace-nowrap"
          >
            {t.footer.licenseLink}
          </a>
        </nav>
      </div>
    </footer>
  );
};
