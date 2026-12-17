import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { useTranslation } from '../i18n/LanguageContext';
import { getLanguageOption, LANGUAGES, type LanguageCode } from '../utils/i18n';

export const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage, t } = useTranslation();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const current = getLanguageOption(language);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleSelect = (code: LanguageCode) => {
    setLanguage(code);
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t.nav.languageLabel}: ${t.languageNames[language]}`}
        className="inline-flex items-center gap-1.5 h-9 px-2.5 sm:px-3 text-xs sm:text-sm font-medium text-[#E2E8F0] bg-[#111827] hover:bg-[#1E293B] border border-[#283548] rounded-lg transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
      >
        <Globe className="w-4 h-4 text-[#94A3B8] shrink-0" aria-hidden="true" />
        <span>{current.shortLabel}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#94A3B8] transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t.nav.languageLabel}
          className="absolute right-0 mt-2 w-72 max-w-[calc(100vw-2rem)] max-h-[75vh] overflow-y-auto py-1.5 bg-[#111827] border border-[#283548] rounded-lg shadow-[0_20px_48px_-12px_rgba(0,0,0,0.75)] z-50"
        >
          {LANGUAGES.map((option) => {
            const selected = option.code === language;
            const localizedName = t.languageNames[option.code];
            const showLocalizedName =
              localizedName && localizedName !== option.nativeName;
            return (
              <li key={option.code} role="option" aria-selected={selected}>
                <button
                  type="button"
                  onClick={() => handleSelect(option.code)}
                  className={`w-full px-3.5 py-2 text-left text-sm flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#1E293B] text-[#F8FAFC] font-medium'
                      : 'text-[#CBD5E1] hover:bg-[#1E293B]/70 hover:text-[#F8FAFC]'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span className="text-[11px] font-mono uppercase text-[#94A3B8] w-12 shrink-0">
                      {option.code}
                    </span>
                    <span className="flex flex-col min-w-0">
                      <span className="truncate">{option.nativeName}</span>
                      {showLocalizedName && (
                        <span className="text-xs font-normal text-[#94A3B8] truncate">
                          {localizedName}
                        </span>
                      )}
                    </span>
                  </span>
                  {selected && (
                    <Check
                      className="w-4 h-4 text-[#3B82F6] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
