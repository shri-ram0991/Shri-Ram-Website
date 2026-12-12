'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { Check, Heart, PhoneCall } from 'lucide-react';
import { workSections } from '@/data/services';
import { siteConfig } from '@/data/site';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { PageHero } from '@/components/shared/PageHero';
import { ServiceIcon } from '@/components/shared/ServiceIcon';
import {
  GoldCornerFrame,
  OrnamentDivider,
} from '@/components/shared/OrnamentDivider';
import { cn } from '@/lib/utils';

export function OurWorkPageContent() {
  const { isHindi, t } = useLanguage();

  return (
    <>
      <PageHero
        kicker={
          isHindi
            ? siteConfig.organization.nameHi
            : siteConfig.organization.nameEn
        }
        title={t.work.heroTitle}
        subtitle={t.work.heroSubtitle}
      />

      <section className="bg-white py-10">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm leading-relaxed text-[#613D20]">
            {t.work.transparencyNote}
          </p>
        </div>
      </section>

      <section className="bg-[#F9F4E8] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:space-y-16 lg:px-8">
          {workSections.map((section, idx) => {
            const reversed = idx % 2 === 1;
            const highlights = isHindi
              ? section.highlightsHi
              : section.highlightsEn;

            return (
              <motion.article
                key={section.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45 }}
                className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#B77A20]/20 bg-white p-6 shadow-xs sm:p-8 lg:grid-cols-12 lg:gap-12"
              >
                <div
                  className={cn(
                    'lg:col-span-5',
                    reversed && 'lg:order-2'
                  )}
                >
                  <GoldCornerFrame className="rounded-xl bg-[#F9F4E8]">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#F1E8D7]">
                      <Image
                        src={section.imageSrc}
                        alt={isHindi ? section.imageAltHi : section.imageAltEn}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    {section.isIllustrativeSample && (
                      <p className="mt-2 px-1 text-right text-xs text-[#613D20]/75">
                        {t.common.illustrativeLabel}
                      </p>
                    )}
                  </GoldCornerFrame>
                </div>

                <div
                  className={cn(
                    'lg:col-span-7',
                    reversed && 'lg:order-1'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#B77A20]/25 bg-[#F1E8D7] text-[#B77A20]">
                      <ServiceIcon name={section.icon} className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-[#B77A20]">
                        {section.number}.{' '}
                        {isHindi ? section.subtitleHi : section.subtitleEn}
                      </p>
                      <h2 className="text-xl font-bold text-[#3E2B1D] sm:text-2xl">
                        {isHindi ? section.titleHi : section.titleEn}
                      </h2>
                    </div>
                  </div>

                  <p className="mt-5 text-base leading-relaxed text-[#613D20]">
                    {isHindi ? section.descriptionHi : section.descriptionEn}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-[#B77A20]/15 pt-5">
                    {highlights.map((point, pIdx) => (
                      <li
                        key={pIdx}
                        className="flex items-start gap-2.5 text-sm text-[#3E2B1D]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#B77A20]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Dedicated Service Campaign CTA */}
      <section className="border-t border-[#B77A20]/25 bg-[#3E2B1D] py-16 text-[#F9F4E8] sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-balance text-2xl font-bold leading-snug sm:text-3xl lg:text-4xl">
            {t.work.ctaHeading}
          </h2>
          <OrnamentDivider align="center" className="mt-5" />
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#F1E8D7]/90">
            {t.work.ctaDescription}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/donation"
              className="inline-flex items-center gap-2 rounded-lg bg-[#D9A441] px-7 py-3.5 text-sm font-bold text-[#3E2B1D] transition-colors hover:bg-[#E5B658]"
            >
              <Heart className="h-4 w-4" aria-hidden="true" />
              <span>{t.common.donateNow}</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-[#D9A441]/55 px-7 py-3.5 text-sm font-semibold text-[#F9F4E8] transition-colors hover:bg-[#F9F4E8]/10"
            >
              <PhoneCall className="h-4 w-4 text-[#D9A441]" aria-hidden="true" />
              <span>{t.common.contactUs}</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
