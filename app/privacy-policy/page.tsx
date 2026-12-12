import type { Metadata } from 'next';
import { LegalPageContent } from '@/components/pages/LegalPageContent';

export const metadata: Metadata = {
  title: 'Privacy Policy (गोपनीयता नीति)',
  description:
    'Privacy policy for the official website of Shri Ram Vridh Ashray Dham Vridh Ashram, Haldwani, Uttarakhand.',
  alternates: {
    canonical: '/privacy-policy',
  },
};

export default function PrivacyPolicyPage() {
  return <LegalPageContent type="privacy" />;
}
