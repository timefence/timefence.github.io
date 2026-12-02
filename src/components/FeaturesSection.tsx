import React from 'react';
import {
  CORE_PILLARS,
  PROTECTION_ITEMS,
  SCREENSHOTS,
  type ScreenshotAsset,
} from '../data/timefence';
import { useTranslation } from '../i18n/LanguageContext';
import { ScrollReveal, ScrollShowcase } from './MotionPrimitives';
import { ScreenshotFrame } from './ScreenshotFrame';

interface FeaturesSectionProps {
  onInspectScreenshot: (screenshot: ScreenshotAsset) => void;
}

const STAT_COLORS = ['#3B82F6', '#06B6D4', '#10B981', '#F59E0B', '#8B5CF6'] as const;

export const FeaturesSection: React.FC<FeaturesSectionProps> = ({
  onInspectScreenshot,
}) => {
  const statisticsScreenshot = SCREENSHOTS[1];
  const schedulerScreenshot = SCREENSHOTS[2];
  const settingsScreenshot = SCREENSHOTS[3];
  const { t } = useTranslation();

  return (
    <section id="features">
      {/* 1. Core capabilities strip */}
      <div className="bg-[#0F172A] border-b border-[#283548]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {CORE_PILLARS.map((pillar, index) => {
              const localized = t.features.pillars[index];
              return (
                <ScrollReveal key={pillar.title} delay={index * 0.06} y={14}>
                  <div
                    className="pt-3.5 border-t-2"
                    style={{ borderTopColor: pillar.accent }}
                  >
                    <h2 className="text-base font-semibold text-[#F8FAFC] mb-1">
                      {localized.title}
                    </h2>
                    <p className="text-sm text-[#94A3B8]">{localized.detail}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. Usage Statistics */}
      <div className="bg-[#0B1120] border-b border-[#283548]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-8 order-2 lg:order-1">
              <ScrollShowcase>
                <ScreenshotFrame
                  screenshot={statisticsScreenshot}
                  onInspect={onInspectScreenshot}
                />
              </ScrollShowcase>
            </div>

            <div className="lg:col-span-4 order-1 lg:order-2">
              <ScrollReveal delay={0.05}>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#F8FAFC] mb-3">
                  {t.features.statsTitle}
                </h2>
                <p className="text-[15px] leading-[1.6] text-[#94A3B8] mb-7">
                  {t.features.statsDescription}
                </p>

                <div className="border-t border-[#283548] pt-5 grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
                  {t.features.statCategories.map((name, idx) => (
                    <div key={STAT_COLORS[idx]} className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="w-2.5 h-2.5 rounded-xs shrink-0"
                        style={{ backgroundColor: STAT_COLORS[idx] }}
                      />
                      <span className="text-[#E2E8F0]">{name}</span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Weekly Scheduler */}
      <div className="bg-[#111827] border-b border-[#283548]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <ScrollReveal className="mb-8 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#F8FAFC] mb-2">
              {t.features.schedulerTitle}
            </h2>
            <p className="text-[15px] text-[#94A3B8]">
              {t.features.schedulerDescription}
            </p>
          </ScrollReveal>

          <ScrollShowcase>
            <ScreenshotFrame
              screenshot={schedulerScreenshot}
              onInspect={onInspectScreenshot}
            />
          </ScrollShowcase>
        </div>
      </div>

      {/* 4. Protection & Backups */}
      <div className="bg-[#0B1120] border-b border-[#283548]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <ScrollReveal>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#F8FAFC] mb-6">
                  {t.features.protectionTitle}
                </h2>
              </ScrollReveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
                {PROTECTION_ITEMS.map((item, index) => {
                  const localized = t.features.protectionItems[index];
                  return (
                    <ScrollReveal key={item.title} delay={index * 0.05} y={12}>
                      <div className="flex items-start gap-3 p-3.5 bg-[#111827] border border-[#283548] rounded-lg">
                        <span
                          aria-hidden="true"
                          className="w-2.5 h-2.5 rounded-xs mt-1.5 shrink-0"
                          style={{ backgroundColor: item.accent }}
                        />
                        <div>
                          <h3 className="text-sm font-semibold text-[#F8FAFC]">
                            {localized.title}
                          </h3>
                          <p className="text-xs text-[#94A3B8] mt-0.5">
                            {localized.detail}
                          </p>
                        </div>
                      </div>
                    </ScrollReveal>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <ScrollShowcase>
                <ScreenshotFrame
                  screenshot={settingsScreenshot}
                  onInspect={onInspectScreenshot}
                />
              </ScrollShowcase>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
