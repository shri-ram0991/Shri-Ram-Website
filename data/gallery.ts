export type GalleryCategoryId =
  | 'all'
  | 'ashram'
  | 'seniors'
  | 'activities'
  | 'community'
  | 'events';

export interface GalleryCategory {
  id: GalleryCategoryId;
  labelHi: string;
  labelEn: string;
}

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategoryId, 'all'>;
  titleHi: string;
  titleEn: string;
  captionHi: string;
  captionEn: string;
  imageSrc: string | null;
  aspect: 'landscape' | 'wide';
  isIllustrativeSample: boolean;
}

export const galleryCategories: GalleryCategory[] = [
  { id: 'all', labelHi: 'सभी झलकियां', labelEn: 'All' },
  { id: 'ashram', labelHi: 'आश्रम परिसर', labelEn: 'Ashram' },
  { id: 'seniors', labelHi: 'वरिष्ठ नागरिक', labelEn: 'Senior Citizens' },
  { id: 'activities', labelHi: 'गतिविधियां', labelEn: 'Activities' },
  { id: 'community', labelHi: 'सामुदायिक सेवा', labelEn: 'Community Service' },
  { id: 'events', labelHi: 'आयोजन', labelEn: 'Events' },
];

/**
 * Gallery configuration.
 * Administrators can replace `imageSrc` with actual Ashram photographs placed inside
 * `public/images/gallery/` and set `isIllustrativeSample: false`.
 */
const categoryCycle: Exclude<GalleryCategoryId, 'all'>[] = [
  'ashram',
  'seniors',
  'activities',
  'community',
  'events',
];

const excludedGalleryNumbers = new Set([3, 5, 28, 29, 30]);

export const galleryItems: GalleryItem[] = Array.from({ length: 30 }, (_, i) => i + 1)
  .filter((num) => !excludedGalleryNumbers.has(num))
  .map((num, idx) => {
    const category = categoryCycle[idx % categoryCycle.length];
    return {
      id: `ashram-gallery-${num}`,
      category,
      titleHi: `आश्रम झलक ${idx + 1}`,
      titleEn: `Ashram Glimpse ${idx + 1}`,
      captionHi: '',
      captionEn: '',
      imageSrc: `/images/gallery/ashram-${num}.jpg`,
      aspect: 'landscape',
      isIllustrativeSample: false,
    };
  });
