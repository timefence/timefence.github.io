import React from 'react';
import { ArrowDownToLine, ExternalLink } from 'lucide-react';
import {
  DISTRIBUTIONS,
  PROJECT_LINKS,
  SYSTEM_REQUIREMENTS,
} from '../data/timefence';
import { useTranslation } from '../i18n/LanguageContext';
import { ScrollReveal } from './MotionPrimitives';

export const DownloadSection: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section id="download" className="bg-[#0B1120] border-b border-[#283548]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#F8FAFC] mb-2">
                {t.download.titlePrefix}
                {SYSTEM_REQUIREMENTS.version}
              </h2>
              <p className="text-sm text-[#94A3B8]">
                {t.download.requirements}
              </p>
            </div>

            <a
              href={PROJECT_LINKS.releases}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3B82F6] hover:text-[#60A5FA] hover:underline underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded"
            >
              <span>{t.download.allReleases}</span>
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DISTRIBUTIONS.map((dist, index) => {
            const localized =
              dist.id === 'installer' ? t.download.installer : t.download.portable;
            return (
              <ScrollReveal key={dist.id} delay={index * 0.08} y={14}>
                <div
                  className={`bg-[#111827] border border-[#283548] border-t-2 rounded-lg p-6 flex flex-col justify-between gap-5 h-full ${
                    dist.recommended ? 'border-t-[#3B82F6]' : 'border-t-[#06B6D4]'
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-3 mb-1.5">
                      <h3 className="text-lg font-semibold text-[#F8FAFC]">
                        {localized.name}
                      </h3>
                      <span className="text-xs font-mono text-[#94A3B8]">
                        {localized.formatLabel}
                      </span>
                    </div>
                    <p className="text-sm text-[#94A3B8] mb-4">
                      {localized.summary}
                    </p>
                    <div className="px-3.5 py-2.5 bg-[#0B1120] border border-[#283548] rounded-md overflow-x-auto">
                      <code className="text-xs font-mono text-[#E2E8F0] whitespace-nowrap">
                        {dist.filename}
                      </code>
                    </div>
                  </div>

                  <a
                    href={dist.downloadUrl}
                    className={`inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
                      dist.recommended
                        ? 'bg-[#3B82F6] hover:bg-[#2563EB] text-[#F8FAFC]'
                        : 'bg-[#1E293B] hover:bg-[#283548] text-[#F8FAFC] border border-[#283548]'
                    }`}
                  >
                    <ArrowDownToLine className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{localized.cta}</span>
                  </a>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
