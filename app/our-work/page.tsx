import type { Metadata } from 'next';
import { OurWorkPageContent } from '@/components/pages/OurWorkPageContent';

export const metadata: Metadata = {
  title: 'Our Work (हमारे कार्य)',
  description:
    'Explore the core elder-care services of Shri Ram Vridh Ashray Dham Vridh Ashram in Haldwani: safe shelter, nutritious meals, clothing support, healthcare, daily care, and spiritual activities.',
  alternates: {
    canonical: '/our-work',
  },
};

export default function OurWorkPage() {
  return <OurWorkPageContent />;
}
