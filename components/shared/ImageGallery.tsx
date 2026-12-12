'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Expand,
  Info,
  X,
} from 'lucide-react';
import {
  galleryCategories,
  GalleryCategoryId,
  galleryItems,
} from '@/data/gallery';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { cn } from '@/lib/utils';

export function ImageGallery() {
  const { isHindi, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategoryId>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  const viewableItems = filteredItems.filter((item) => item.imageSrc !== null);
  const viewableCount = viewableItems.length;

  const openLightbox = (itemId: string) => {
    const idx = viewableItems.findIndex((v) => v.id === itemId);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const showPrev = () => {
    setLightboxIndex((prev) => {
      if (prev === null || viewableCount === 0) return null;
      return (prev - 1 + viewableCount) % viewableCount;
    });
  };

  const showNext = () => {
    setLightboxIndex((prev) => {
      if (prev === null || viewableCount === 0) return null;
      return (prev + 1) % viewableCount;
    });
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowLeft' && viewableCount > 0) {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + viewableCount) % viewableCount
        );
      } else if (e.key === 'ArrowRight' && viewableCount > 0) {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % viewableCount
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, viewableCount]);

  const activeLightboxItem =
    lightboxIndex !== null ? viewableItems[lightboxIndex] : null;

  return (
    <div className="space-y-8">
      {/* Interactive Category Filters */}
      <div
        role="tablist"
        aria-label={isHindi ? 'गैलरी श्रेणी' : 'Gallery categories'}
        className="flex flex-wrap items-center gap-2"
      >
        {galleryCategories.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setSelectedCategory(cat.id);
                setLightboxIndex(null);
              }}
              className={cn(
                'rounded-lg border px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors sm:text-sm',
                isActive
                  ? 'border-[#3E2B1D] bg-[#3E2B1D] text-[#F9F4E8]'
                  : 'border-[#B77A20]/25 bg-white text-[#613D20] hover:border-[#B77A20] hover:text-[#3E2B1D]'
              )}
            >
              {isHindi ? cat.labelHi : cat.labelEn}
            </button>
          );
        })}
      </div>

      {/* Responsive Grid */}
      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-[#B77A20]/20 bg-white px-6 py-12 text-center text-sm text-[#613D20]">
          {t.gallery.emptyCategory}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const categoryObj = galleryCategories.find(
              (c) => c.id === item.category
            );
            const categoryLabel = categoryObj
              ? isHindi
                ? categoryObj.labelHi
                : categoryObj.labelEn
              : '';

            return (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#B77A20]/20 bg-white shadow-xs transition-colors hover:border-[#B77A20]/50"
              >
                {item.imageSrc ? (
                  <button
                    type="button"
                    onClick={() => openLightbox(item.id)}
                    aria-label={isHindi ? item.titleHi : item.titleEn}
                    className="group relative aspect-[4/3] w-full overflow-hidden bg-[#F1E8D7] text-left"
                  >
                    <Image
                      src={item.imageSrc}
                      alt={isHindi ? item.titleHi : item.titleEn}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[#3E2B1D]/80 text-[#F9F4E8] opacity-90 transition-opacity group-hover:opacity-100">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                ) : (
                  <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-[#F1E8D7]/80 bg-ashram-motif px-6 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B77A20]/40 bg-[#F9F4E8] text-[#B77A20]">
                      <Camera className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <p className="mt-3 text-xs font-semibold text-[#B77A20]">
                      {t.gallery.placeholderBadge}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxItem && activeLightboxItem.imageSrc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={
              isHindi ? activeLightboxItem.titleHi : activeLightboxItem.titleEn
            }
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F150E]/90 p-4 backdrop-blur-xs sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#D9A441]/30 bg-[#3E2B1D] shadow-2xl"
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label={t.common.close}
                className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#3E2B1D]/85 text-[#F9F4E8] transition-colors hover:bg-[#B77A20]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="relative aspect-[16/10] w-full bg-[#241810]">
                <Image
                  src={activeLightboxItem.imageSrc}
                  alt={
                    isHindi
                      ? activeLightboxItem.titleHi
                      : activeLightboxItem.titleEn
                  }
                  fill
                  sizes="100vw"
                  className="object-contain"
                  referrerPolicy="no-referrer"
                />

                {viewableItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label={t.gallery.previous}
                      className="absolute top-1/2 left-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#3E2B1D]/80 text-[#F9F4E8] transition-colors hover:bg-[#B77A20]"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label={t.gallery.next}
                      className="absolute top-1/2 right-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#3E2B1D]/80 text-[#F9F4E8] transition-colors hover:bg-[#B77A20]"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col justify-between gap-3 border-t border-[#D9A441]/20 px-6 py-4 text-[#F9F4E8] sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-base font-bold">
                    {isHindi
                      ? activeLightboxItem.titleHi
                      : activeLightboxItem.titleEn}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#F1E8D7]/80 sm:text-sm">
                    {isHindi
                      ? activeLightboxItem.captionHi
                      : activeLightboxItem.captionEn}
                  </p>
                </div>
                <p className="shrink-0 text-xs font-medium text-[#D9A441] tabular-nums">
                  {(lightboxIndex ?? 0) + 1} / {viewableItems.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
