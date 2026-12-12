'use client';

import React from 'react';
import { siteConfig } from '@/data/site';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { PageHero } from '@/components/shared/PageHero';
import { ImageGallery } from '@/components/shared/ImageGallery';

export function GalleryPageContent() {
  const { isHindi, t } = useLanguage();

  return (
    <>
      <PageHero
        kicker={
          isHindi
            ? siteConfig.organization.nameHi
            : siteConfig.organization.nameEn
        }
        title={t.gallery.heroTitle}
        subtitle={t.gallery.heroSubtitle}
      />
      <section className="bg-[#F9F4E8] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ImageGallery />
        </div>
      </section>
    </>
  );
}
