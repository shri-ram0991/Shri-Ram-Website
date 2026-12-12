import type { Metadata } from 'next';
import { LegalPageContent } from '@/components/pages/LegalPageContent';

export const metadata: Metadata = {
  title: 'Terms & Conditions (नियम एवं शर्तें)',
  description:
    'Terms and conditions governing the official website of Shri Ram Vridh Ashray Dham Vridh Ashram, Haldwani, Uttarakhand.',
  alternates: {
    canonical: '/terms',
  },
};

export default function TermsPage() {
  return <LegalPageContent type="terms" />;
}
