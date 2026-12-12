'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { Heart, PhoneCall } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { OrnamentDivider } from '@/components/shared/OrnamentDivider';

export function DonationCTA() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#1F140C] via-[#2B1C11] to-[#3E2B1D] py-20 text-[#F9F4E8] sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(217,164,65,0.2),transparent_55%),radial-gradient(circle_at_bottom_left,rgba(183,122,32,0.18),transparent_55%)]"
      />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl border border-[#F4D08A]/25 bg-[#1F140C]/55 px-6 py-12 shadow-2xl backdrop-blur-md sm:px-14 sm:py-16"
        >
          <h2 className="text-balance text-2xl font-bold leading-snug text-[#F9F4E8] sm:text-3xl lg:text-4xl">
            {t.home.donationHeading}
          </h2>
          <OrnamentDivider align="center" className="mt-5" />
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#F1E8D7]/90 sm:text-lg">
            {t.home.donationDescription}
          </p>

          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              href="/donation"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#D9A441] px-7 py-3.5 text-sm font-bold text-[#3E2B1D] shadow-sm transition-colors hover:bg-[#E5B658]"
            >
              <Heart className="h-4 w-4" aria-hidden="true" />
              <span>{t.common.donateNow}</span>
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#D9A441]/55 bg-transparent px-7 py-3.5 text-sm font-semibold text-[#F9F4E8] transition-colors hover:bg-[#F9F4E8]/10"
            >
              <PhoneCall className="h-4 w-4 text-[#D9A441]" aria-hidden="true" />
              <span>{t.common.contactUs}</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
