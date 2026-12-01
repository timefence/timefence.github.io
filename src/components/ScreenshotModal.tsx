import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ScreenshotAsset } from '../data/timefence';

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

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="screenshot-modal-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-50 bg-[#0B1120]/90 flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-6xl bg-[#111827] border border-[#283548] rounded-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 sm:px-6 py-3.5 border-b border-[#283548] flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h2
              id="screenshot-modal-title"
              className="text-sm sm:text-base font-semibold text-[#F8FAFC] truncate"
            >
              {screenshot.title}
            </h2>
            <p className="text-xs text-[#94A3B8] font-mono tabular-nums">
              {currentIndex + 1} / {totalCount} · {screenshot.sectionLabel}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous screenshot"
              className="inline-flex items-center justify-center w-9 h-9 bg-[#1E293B] hover:bg-[#283548] text-[#F8FAFC] border border-[#283548] rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next screenshot"
              className="inline-flex items-center justify-center w-9 h-9 bg-[#1E293B] hover:bg-[#283548] text-[#F8FAFC] border border-[#283548] rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close screenshot viewer"
              className="inline-flex items-center justify-center w-9 h-9 bg-[#1E293B] hover:bg-[#283548] text-[#F8FAFC] border border-[#283548] rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="bg-[#0B1120] p-2 sm:p-4">
          <img
            src={screenshot.src}
            alt={screenshot.alt}
            referrerPolicy="no-referrer"
            className="w-full h-auto max-h-[75vh] object-contain mx-auto rounded"
          />
        </div>

        <div className="px-4 sm:px-6 py-3 border-t border-[#283548] text-xs sm:text-sm text-[#94A3B8]">
          {screenshot.caption}
        </div>
      </motion.div>
    </motion.div>
  );
};
