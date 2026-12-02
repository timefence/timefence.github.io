import React from 'react';
import { ArrowDownToLine, ExternalLink } from 'lucide-react';
import { PROJECT_LINKS, SCREENSHOTS, type ScreenshotAsset } from '../data/timefence';
import { useTranslation } from '../i18n/LanguageContext';
import { FadeInOnLoad } from './MotionPrimitives';
import { ScreenshotFrame } from './ScreenshotFrame';

interface HeroSectionProps {
  onInspectScreenshot: (screenshot: ScreenshotAsset) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onInspectScreenshot }) => {
  const dashboardScreenshot = SCREENSHOTS[0];
  const { t } = useTranslation();

  return (
    <section
      id="top"
      className="relative border-b border-[#283548] bg-[#0B1120] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #283548 1px, transparent 1px), linear-gradient(to bottom, #283548 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative max-w-[1320px] mx-auto px-5 sm:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 flex flex-col">
            <FadeInOnLoad delay={0} y={10}>
              <p className="text-xs font-mono text-[#94A3B8] mb-5">
                {t.hero.badge}
              </p>
            </FadeInOnLoad>

            <FadeInOnLoad delay={0.06} y={12}>
              <h1 className="text-[clamp(2.35rem,3.6vw,3.5rem)] font-bold tracking-[-0.03em] leading-[1.08] text-[#F8FAFC] mb-5">
                {t.hero.line1}
                <br />
                {t.hero.line2}{' '}
                <span className="text-[#3B82F6]">{t.hero.line3}</span>
              </h1>
            </FadeInOnLoad>

            <FadeInOnLoad delay={0.12} y={12}>
              <p className="text-base leading-[1.6] text-[#CBD5E1] max-w-[44ch] mb-8">
                {t.hero.subtitle}
              </p>
            </FadeInOnLoad>

            <FadeInOnLoad delay={0.18} y={12}>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#download"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#F8FAFC] bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8FAFC]"
                >
                  <ArrowDownToLine className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.hero.primaryCta}</span>
                </a>

                <a
                  href={PROJECT_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#F8FAFC] bg-[#111827] hover:bg-[#1E293B] border border-[#283548] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                >
                  <span>{t.hero.secondaryCta}</span>
                  <ExternalLink
                    className="w-4 h-4 text-[#94A3B8] shrink-0"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </FadeInOnLoad>
          </div>

          <div className="lg:col-span-7">
            <FadeInOnLoad delay={0.1} y={18}>
              <div className="p-1.5 bg-[#111827] border border-[#283548] rounded-xl">
                <div
                  aria-hidden="true"
                  className="h-0.5 w-full mb-1.5 rounded-full grid grid-cols-5 gap-1 px-1"
                >
                  <span className="bg-[#3B82F6] rounded-full" />
                  <span className="bg-[#06B6D4] rounded-full" />
                  <span className="bg-[#10B981] rounded-full" />
                  <span className="bg-[#F59E0B] rounded-full" />
                  <span className="bg-[#8B5CF6] rounded-full" />
                </div>
                <ScreenshotFrame
                  screenshot={dashboardScreenshot}
                  onInspect={onInspectScreenshot}
                  priority
                  frameClassName="border-0 shadow-none"
                />
              </div>
            </FadeInOnLoad>
          </div>
        </div>
      </div>
    </section>
  );
};
