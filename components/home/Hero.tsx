'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight, Heart } from 'lucide-react';
import { siteConfig } from '@/data/site';
import { useLanguage } from '@/components/providers/LanguageProvider';

export function Hero() {
  const { isHindi, t } = useLanguage();

  return (
    <section className="relative flex min-h-[75vh] flex-col justify-between overflow-hidden border-b border-[#B77A20]/30 bg-[#1F140C] sm:min-h-[85vh]">
      {/* Full-Size Background Image */}
      <Image
        src="/images/ashram/hero-seniors.jpg"
        alt={
          isHindi
            ? 'वरिष्ठ नागरिकों का सम्मान और परिवार जैसा स्नेहपूर्ण वातावरण (प्रतीकात्मक चित्र)'
            : 'Senior citizens sharing warmth and companionship (illustrative sample)'
        }
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
        referrerPolicy="no-referrer"
      />

      {/* Warm Dark Gradient Overlay for Contrast & Readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#1F140C]/92 via-[#1F140C]/75 to-[#1F140C]/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#1F140C]/90 via-transparent to-[#1F140C]/40"
      />

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="inline-flex items-center rounded-full border border-[#E5B869]/35 bg-[#1F140C]/55 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#F4D08A] backdrop-blur-sm">
            {t.home.heroKicker}
          </p>

          <h1 className="mt-5 text-balance text-3xl font-bold leading-[1.24] text-[#FFFBF2] drop-shadow-sm sm:text-5xl lg:text-[3.25rem]">
            {t.home.heroHeading}
          </h1>

          <p className="mt-4 font-serif text-lg font-medium text-[#F4D08A] sm:text-xl">
            {t.home.heroSubheading}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F9F4E8]/90 sm:text-lg">
            {t.home.heroDescription}
          </p>

          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#F9F4E8]/75">
            {t.home.heroEnglishNote}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/donation"
              className="inline-flex items-center gap-2 rounded-lg bg-[#B77A20] px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap shadow-md transition-colors hover:bg-[#9D6618]"
            >
              <Heart className="h-4 w-4" aria-hidden="true" />
              <span>{t.common.donateNow}</span>
            </Link>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-lg border border-[#F4D08A]/45 bg-[#1F140C]/55 px-6 py-3.5 text-sm font-semibold text-[#FFFBF2] whitespace-nowrap backdrop-blur-sm transition-colors hover:border-[#F4D08A] hover:bg-[#1F140C]/80"
            >
              <span>{t.common.knowOurMission}</span>
              <ArrowRight className="h-4 w-4 text-[#F4D08A]" aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Institutional Verified Facts Strip */}
      <div className="relative z-10 border-t border-[#F4D08A]/20 bg-[#1F140C]/75 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-5 sm:px-6 md:grid-cols-4 md:gap-6 lg:px-8">
          <div>
            <p className="text-xs font-medium text-[#F4D08A]">
              {isHindi ? 'संस्था श्रेणी' : 'Institution Category'}
            </p>
            <p className="mt-1 text-sm font-semibold text-[#FFFBF2]">
              {isHindi
                ? siteConfig.organization.categoryHi
                : siteConfig.organization.categoryEn}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#F4D08A]">
              {isHindi ? 'अध्यक्ष' : 'Chairperson'}
            </p>
            <p className="mt-1 text-sm font-semibold text-[#FFFBF2]">
              {isHindi
                ? siteConfig.chairperson.nameHi
                : siteConfig.chairperson.nameEn}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#F4D08A]">
              {isHindi ? 'स्थान' : 'Location'}
            </p>
            <p className="mt-1 text-sm font-semibold text-[#FFFBF2]">
              {isHindi ? 'हल्द्वानी, नैनीताल (उत्तराखंड)' : 'Haldwani, Nainital, Uttarakhand'}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#F4D08A]">
              {isHindi ? 'प्रमुख संपर्क' : 'Primary Helpline'}
            </p>
            <a
              href={siteConfig.contacts.phones[0].telHref}
              className="mt-1 inline-block text-sm font-semibold text-[#FFFBF2] tabular-nums transition-colors hover:text-[#F4D08A]"
            >
              {siteConfig.contacts.phones[0].formatted}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
