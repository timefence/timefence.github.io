import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROJECT_LINKS } from '../data/timefence';
import { useTranslation } from '../i18n/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { TimeFenceLogo } from './TimeFenceLogo';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t } = useTranslation();

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0B1120] border-b border-[#283548]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight text-[#F8FAFC] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded"
        >
          <TimeFenceLogo className="w-7 h-7 shrink-0" />
          <span>TimeFence</span>
        </a>

        {/* Zone 2: Clean text navigation links */}
        <nav
          aria-label={t.nav.primaryLabel}
          className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-[#94A3B8]"
        >
          <a
            href="#features"
            className="hover:text-[#F8FAFC] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded px-1 py-0.5"
          >
            {t.nav.features}
          </a>
          <a
            href="#privacy"
            className="hover:text-[#F8FAFC] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded px-1 py-0.5"
          >
            {t.nav.privacy}
          </a>
          <a
            href="#download"
            className="hover:text-[#F8FAFC] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded px-1 py-0.5"
          >
            {t.nav.download}
          </a>
          <a
            href={PROJECT_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F8FAFC] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded px-1 py-0.5"
          >
            {t.nav.github}
          </a>
        </nav>

        {/* Zone 3: Language switcher + primary action + mobile menu toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <LanguageSwitcher />

          <a
            href="#download"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-[#F8FAFC] bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8FAFC]"
          >
            {t.nav.downloadCta}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#F8FAFC] bg-[#111827] border border-[#283548] rounded-lg hover:bg-[#1E293B] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation-menu"
          aria-label={t.nav.mobileLabel}
          className="md:hidden border-t border-[#283548] bg-[#111827] px-5 py-4 flex flex-col gap-1"
        >
          <a
            href="#features"
            onClick={handleNavClick}
            className="py-2.5 px-2 text-sm font-medium text-[#F8FAFC] hover:bg-[#1E293B] rounded-md"
          >
            {t.nav.features}
          </a>
          <a
            href="#privacy"
            onClick={handleNavClick}
            className="py-2.5 px-2 text-sm font-medium text-[#F8FAFC] hover:bg-[#1E293B] rounded-md"
          >
            {t.nav.privacy}
          </a>
          <a
            href="#download"
            onClick={handleNavClick}
            className="py-2.5 px-2 text-sm font-medium text-[#F8FAFC] hover:bg-[#1E293B] rounded-md"
          >
            {t.nav.download}
          </a>
          <a
            href={PROJECT_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleNavClick}
            className="py-2.5 px-2 text-sm font-medium text-[#F8FAFC] hover:bg-[#1E293B] rounded-md"
          >
            {t.nav.github}
          </a>
          <a
            href="#download"
            onClick={handleNavClick}
            className="mt-2 inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-[#F8FAFC] bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg"
          >
            {t.nav.downloadCta}
          </a>
        </nav>
      )}
    </header>
  );
};
