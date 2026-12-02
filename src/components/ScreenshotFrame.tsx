import React, { useState } from 'react';
import { Maximize2, Monitor } from 'lucide-react';
import type { ScreenshotAsset } from '../data/timefence';
import { useTranslation } from '../i18n/LanguageContext';

interface ScreenshotFrameProps {
  screenshot: ScreenshotAsset;
  onInspect: (screenshot: ScreenshotAsset) => void;
  priority?: boolean;
  frameClassName?: string;
}

export const ScreenshotFrame: React.FC<ScreenshotFrameProps> = ({
  screenshot,
  onInspect,
  priority = false,
  frameClassName = '',
}) => {
  const [hasError, setHasError] = useState(false);
  const { t } = useTranslation();
  const localized = t.gallery.screenshots[screenshot.id];
  const inspectLabel = t.gallery.inspectAriaTemplate.replace(
    '{title}',
    localized.title
  );

  return (
    <button
      type="button"
      onClick={() => onInspect(screenshot)}
      aria-label={inspectLabel}
      className={`group relative block w-full text-left bg-[#111827] border border-[#283548] rounded-lg overflow-hidden shadow-[0_24px_64px_-16px_rgba(0,0,0,0.65)] cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${frameClassName}`}
    >
      {hasError ? (
        <div className="w-full aspect-[16/9] flex flex-col items-center justify-center gap-3 p-6 text-center bg-[#111827]">
          <Monitor className="w-8 h-8 text-[#3B82F6]" aria-hidden="true" />
          <span className="text-sm font-medium text-[#F8FAFC]">
            {localized.title}
          </span>
        </div>
      ) : (
        <picture className="block w-full">
          <source srcSet={screenshot.webpSrc} type="image/webp" />
          <img
            src={screenshot.src}
            alt={localized.alt}
            width={screenshot.width}
            height={screenshot.height}
            referrerPolicy="no-referrer"
            loading="eager"
            decoding={priority ? 'sync' : 'async'}
            fetchPriority={priority ? 'high' : 'auto'}
            onError={() => setHasError(true)}
            className="w-full h-auto aspect-[1280/688] block bg-[#0B1120]"
          />
        </picture>
      )}

      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#F8FAFC] bg-[#0B1120]/90 border border-[#283548] rounded-md opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150"
      >
        <Maximize2 className="w-3.5 h-3.5 text-[#3B82F6]" />
        <span>{t.gallery.expand}</span>
      </span>
    </button>
  );
};
