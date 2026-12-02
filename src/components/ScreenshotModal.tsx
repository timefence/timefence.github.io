import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ScreenshotAsset } from '../data/timefence';
import { useTranslation } from '../i18n/LanguageContext';

interface ScreenshotModalProps {
  screenshot: ScreenshotAsset | null;
  currentIndex: number;
  totalCount: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const ScreenshotModal: React.FC<ScreenshotModalProps> = ({
  screenshot,
  currentIndex,
  totalCount,
  onClose,
  onPrev,
  onNext,
}) => {
  const { t } = useTranslation();

  useEffect(() => {
    if (!screenshot) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onPrev();
      } else if (event.key === 'ArrowRight') {
        onNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [screenshot, onClose, onPrev, onNext]);

  if (!screenshot) return null;

  const localized = t.gallery.screenshots[screenshot.id];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="screenshot-modal-title"
      className="animate-modal-backdrop fixed inset-0 z-50 bg-[#0B1120]/90 flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="animate-modal-panel w-full max-w-6xl bg-[#111827] border border-[#283548] rounded-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 sm:px-6 py-3.5 border-b border-[#283548] flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h2
              id="screenshot-modal-title"
              className="text-sm sm:text-base font-semibold text-[#F8FAFC] truncate"
            >
              {localized.title}
            </h2>
            <p className="text-xs text-[#94A3B8] font-mono tabular-nums">
              {currentIndex + 1} / {totalCount} · {localized.sectionLabel}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onPrev}
              aria-label={t.gallery.prevAria}
              className="inline-flex items-center justify-center w-9 h-9 bg-[#1E293B] hover:bg-[#283548] text-[#F8FAFC] border border-[#283548] rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label={t.gallery.nextAria}
              className="inline-flex items-center justify-center w-9 h-9 bg-[#1E293B] hover:bg-[#283548] text-[#F8FAFC] border border-[#283548] rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.gallery.closeAria}
              className="inline-flex items-center justify-center w-9 h-9 bg-[#1E293B] hover:bg-[#283548] text-[#F8FAFC] border border-[#283548] rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="bg-[#0B1120] p-2 sm:p-4">
          <picture className="block">
            <source srcSet={screenshot.webpSrc} type="image/webp" />
            <img
              src={screenshot.src}
              alt={localized.alt}
              width={screenshot.width}
              height={screenshot.height}
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[75vh] object-contain mx-auto rounded"
            />
          </picture>
        </div>

        <div className="px-4 sm:px-6 py-3 border-t border-[#283548] text-xs sm:text-sm text-[#94A3B8]">
          {localized.caption}
        </div>
      </div>
    </div>
  );
};
