import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { PRIVACY_ITEMS } from '../data/timefence';
import { ScrollReveal } from './MotionPrimitives';

export const PrivacySection: React.FC = () => {
  return (
    <section id="privacy" className="bg-[#0F172A] border-b border-[#283548]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-14">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#F8FAFC]">
              Local only
            </h2>
            <p className="text-sm text-[#94A3B8]">
              Usage history and configuration stay on your Windows PC.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
          {PRIVACY_ITEMS.map((item, index) => (
            <ScrollReveal key={item} delay={index * 0.04} y={12}>
              <div className="bg-[#111827] border border-[#283548] border-t-2 border-t-[#10B981] rounded-lg px-4 py-4 flex items-center gap-2.5 h-full">
                <ShieldCheck
                  className="w-4 h-4 text-[#10B981] shrink-0"
                  aria-hidden="true"
                />
                <span className="text-sm font-medium text-[#F8FAFC]">{item}</span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
