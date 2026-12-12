'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { workSections } from '@/data/services';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { SectionHeading } from '@/components/shared/SectionHeading';

const featuredWorkIds = [
  'elderly-accommodation',
  'food-nutrition',
  'healthcare-medical',
  'spiritual-social',
];

export function WorkShowcase() {
  const { isHindi, t } = useLanguage();
  const featured = workSections.filter((item) =>
    featuredWorkIds.includes(item.id)
  );
  const [activeIndex, setActiveIndex] = useState(0);

  const total = featured.length;
  const current = featured[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <section className="border-t border-[#B77A20]/15 bg-[#F1E8D7]/70 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker={t.home.workKicker}
          title={t.home.workHeading}
          subtitle={t.home.workSubtitle}
        />

        {/* Slider Container */}
        <div className="relative mt-12">
          <div className="overflow-hidden rounded-2xl border border-[#B77A20]/20 bg-white shadow-md">
            <AnimatePresence mode="wait">
              <motion.article
                key={current.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F1E8D7] lg:col-span-6 lg:aspect-auto lg:min-h-[360px]">
                  <Image
                    src={current.imageSrc}
                    alt={isHindi ? current.imageAltHi : current.imageAltEn}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                  {current.isIllustrativeSample && (
                    <span className="absolute bottom-3 left-3 rounded-full bg-[#1F140C]/70 px-3 py-1 text-[11px] font-medium text-[#FFFBF2] backdrop-blur-sm">
                      {t.common.illustrativeLabel}
                    </span>
                  )}
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold tracking-wider text-[#B77A20]">
                      <span>
                        {isHindi ? current.subtitleHi : current.subtitleEn}
                      </span>
                      <span className="font-serif text-[#B77A20]/70">
                        {String(activeIndex + 1).padStart(2, '0')} /{' '}
                        {String(total).padStart(2, '0')}
                      </span>
                    </div>

                    <h3 className="mt-3 text-2xl font-bold text-[#3E2B1D] sm:text-3xl">
                      {isHindi ? current.titleHi : current.titleEn}
                    </h3>

                    <p className="mt-4 text-base leading-relaxed text-[#613D20]">
                      {isHindi ? current.descriptionHi : current.descriptionEn}
                    </p>
                  </div>

                  {/* Slider Controls */}
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#B77A20]/15 pt-5">
                    <div className="flex items-center gap-2" role="tablist" aria-label="Service slides">
                      {featured.map((item, idx) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          aria-label={
                            isHindi
                              ? `स्लाइड ${idx + 1}: ${item.titleHi}`
                              : `Slide ${idx + 1}: ${item.titleEn}`
                          }
                          aria-selected={idx === activeIndex}
                          className={`h-2.5 rounded-full transition-all ${
                            idx === activeIndex
                              ? 'w-7 bg-[#B77A20]'
                              : 'w-2.5 bg-[#B77A20]/30 hover:bg-[#B77A20]/55'
                          }`}
                        />
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label={isHindi ? 'पिछला' : 'Previous slide'}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B77A20]/35 bg-[#FDFBF7] text-[#3E2B1D] transition-colors hover:border-[#B77A20] hover:bg-[#B77A20] hover:text-white"
                      >
                        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label={isHindi ? 'अगला' : 'Next slide'}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B77A20]/35 bg-[#FDFBF7] text-[#3E2B1D] transition-colors hover:border-[#B77A20] hover:bg-[#B77A20] hover:text-white"
                      >
                        <ChevronRight className="h-5 w-5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/our-work"
            className="inline-flex items-center gap-2 rounded-lg border border-[#B77A20] bg-white px-6 py-3 text-sm font-semibold text-[#3E2B1D] transition-colors hover:bg-[#B77A20] hover:text-white"
          >
            <span>{t.home.viewOurWork}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
