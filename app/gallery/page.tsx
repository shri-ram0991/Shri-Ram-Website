import type { Metadata } from 'next';
import { GalleryPageContent } from '@/components/pages/GalleryPageContent';

export const metadata: Metadata = {
  title: 'Gallery (हमारी झलकियां)',
  description:
    'Photo gallery of Shri Ram Vridh Ashray Dham Vridh Ashram, Haldwani with categorized views and interactive lightbox.',
  alternates: {
    canonical: '/gallery',
  },
};

export default function GalleryPage() {
  return <GalleryPageContent />;
}
