'use client';

import React from 'react';
import { motion } from 'motion/react';
import { OrnamentDivider } from './OrnamentDivider';

interface PageHeroProps {
  kicker: string;
  title: string;
  subtitle: string;
}

export function PageHero({ kicker, title, subtitle }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#B77A20]/30 bg-gradient-to-br from-[#2B1C11] via-[#1F140C] to-[#3A2618] py-16 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-[#B77A20]/15 blur-3xl"
      />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="inline-flex items-center rounded-full border border-[#F4D08A]/30 bg-[#1F140C]/50 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#F4D08A]">
            {kicker}
          </p>
          <h1 className="mt-4 text-balance text-3xl font-bold leading-tight text-[#FFFBF2] sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <OrnamentDivider align="center" className="mt-5 opacity-80" />
          <p className="mt-5 text-base leading-relaxed text-[#F9F4E8]/85 sm:text-lg">
            {subtitle}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
