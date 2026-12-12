'use client';

import React from 'react';
import { motion } from 'motion/react';
import { missionItems } from '@/data/services';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { ServiceIcon } from '@/components/shared/ServiceIcon';

export function Mission() {
  const { isHindi, t } = useLanguage();

  return (
    <section className="border-y border-[#B77A20]/15 bg-[#F9F4E8] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker={t.home.missionKicker}
          title={t.home.missionHeading}
          subtitle={t.home.missionSubtitle}
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {missionItems.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#B77A20]/20 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#B77A20]/50 hover:shadow-lg"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#B77A20]/40 via-[#B77A20] to-[#B77A20]/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />

              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#F9F4E8] to-[#EFE2C8] text-[#B77A20] ring-1 ring-[#B77A20]/25 transition-transform duration-300 group-hover:scale-105">
                  <ServiceIcon name={item.icon} className="h-5 w-5" />
                </div>
                <span className="font-serif text-xs font-semibold tracking-widest text-[#B77A20]/60">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>

              <h3 className="mt-6 text-lg font-bold text-[#3E2B1D]">
                {isHindi ? item.titleHi : item.titleEn}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#613D20]/90">
                {isHindi ? item.descriptionHi : item.descriptionEn}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
