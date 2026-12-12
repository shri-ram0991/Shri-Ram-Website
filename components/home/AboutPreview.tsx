'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, HeartHandshake, Home } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { SectionHeading } from '@/components/shared/SectionHeading';

export function AboutPreview() {
  const { isHindi, t } = useLanguage();

  const pillars = [
    {
      icon: Home,
      label: isHindi ? 'सुरक्षित आवास' : 'Safe Shelter',
    },
    {
      icon: HeartHandshake,
      label: isHindi ? 'स्नेहपूर्ण देखभाल' : 'Loving Care',
    },
    {
      icon: ShieldCheck,
      label: isHindi ? 'पारदर्शी संचालन' : 'Transparent Governance',
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#FDFBF7] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Visual Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="relative lg:col-span-6"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#F1E8D7] shadow-xl ring-1 ring-[#B77A20]/20">
              <Image
                src="/images/ashram/about-ashram.jpg"
                alt={
                  isHindi
                    ? 'श्री राम वृद्ध आश्रम धाम, वृद्धाश्रम भवन'
                    : 'Shri Ram Vridh Ashray Dham, Vridh Ashram building'
                }
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          {/* Right Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <SectionHeading
              kicker={t.home.aboutKicker}
              title={t.home.aboutHeading}
              align="left"
            />

            <p className="mt-6 text-base leading-relaxed text-[#3E2B1D] sm:text-lg">
              {t.home.aboutDescription}
            </p>

            <p className="mt-4 border-l-2 border-[#B77A20]/50 pl-4 text-sm leading-relaxed text-[#613D20] sm:text-base">
              {t.home.aboutSecondPara}
            </p>

            {/* Key Pillars */}
            <div className="mt-7 grid grid-cols-1 gap-3 border-y border-[#B77A20]/15 py-4 sm:grid-cols-3">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.label} className="flex items-center gap-2">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#B77A20]/10 text-[#B77A20]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold text-[#3E2B1D] sm:text-sm">
                      {pillar.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-lg bg-[#B77A20] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#9D6618]"
              >
                <span>{t.common.learnMore}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
