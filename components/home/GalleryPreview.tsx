'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { galleryItems } from '@/data/gallery';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { SectionHeading } from '@/components/shared/SectionHeading';

export function GalleryPreview() {
  const { isHindi, t } = useLanguage();
  const previewImages = galleryItems.filter((item) => item.imageSrc).slice(0, 4);

  return (
    <section className="bg-[#F9F4E8] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker={t.home.galleryKicker}
          title={t.home.galleryHeading}
          subtitle={t.home.gallerySubtitle}
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {previewImages.map((item) => (
            <Link
              key={item.id}
              href="/gallery"
              className="group overflow-hidden rounded-2xl border border-[#B77A20]/20 bg-white shadow-xs transition-colors hover:border-[#B77A20]/50"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F1E8D7]">
                {item.imageSrc && (
                  <Image
                    src={item.imageSrc}
                    alt={isHindi ? item.titleHi : item.titleEn}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                )}
              </div>
              <div className="p-4">
                <p className="line-clamp-2 text-sm font-semibold text-[#3E2B1D]">
                  {isHindi ? item.titleHi : item.titleEn}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 rounded-lg border border-[#B77A20] bg-white px-6 py-3 text-sm font-semibold text-[#3E2B1D] transition-colors hover:bg-[#B77A20] hover:text-white"
          >
            <span>{t.common.viewAllGallery}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
