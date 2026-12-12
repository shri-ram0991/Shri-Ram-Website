import type { Metadata } from 'next';
import { DonationPageContent } from '@/components/pages/DonationPageContent';

export const metadata: Metadata = {
  title: 'Donate & Support (सहयोग एवं दान)',
  description:
    'Support senior citizens at Shri Ram Vridh Ashray Dham Vridh Ashram, Haldwani through direct official bank transfer.',
  alternates: {
    canonical: '/donation',
  },
};

export default function DonationPage() {
  return <DonationPageContent />;
}
