import type { Metadata } from 'next';
import { AboutPageContent } from '@/components/pages/AboutPageContent';

export const metadata: Metadata = {
  title: 'About Us & Ashram Rules (हमारे बारे में)',
  description:
    'Learn about Shri Ram Vridh Ashray Dham Vridh Ashram in Haldwani, Chairperson Meenakshi Joshi, our vision, mission, and all 14 institutional rules and bylaws.',
  alternates: {
    canonical: '/about',
  },
};

export default function AboutPage() {
  return <AboutPageContent />;
}
