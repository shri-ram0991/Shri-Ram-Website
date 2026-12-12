'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ashramServices } from '@/data/services';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { ServiceIcon } from '@/components/shared/ServiceIcon';

export function Services() {
  const { isHindi, t } = useLanguage();

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker={t.home.servicesKicker}
          title={t.home.servicesHeading}
          subtitle={t.home.servicesSubtitle}
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ashramServices.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group flex items-start gap-4 rounded-2xl border border-[#B77A20]/20 bg-[#FDFBF7] p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#B77A20]/50 hover:bg-white hover:shadow-md"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#F9F4E8] to-[#EFE2C8] text-[#B77A20] ring-1 ring-[#B77A20]/25 transition-transform duration-300 group-hover:scale-105">
                <ServiceIcon name={service.icon} className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#3E2B1D]">
                  {isHindi ? service.titleHi : service.titleEn}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#613D20]/90">
                  {isHindi ? service.descriptionHi : service.descriptionEn}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
