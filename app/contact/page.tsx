import type { Metadata } from 'next';
import { ContactPageContent } from '@/components/pages/ContactPageContent';

export const metadata: Metadata = {
  title: 'Contact Us (हमसे संपर्क करें)',
  description:
    'Contact Shri Ram Vridh Ashray Dham Vridh Ashram in Haldwani, Nainital, Uttarakhand via phone (8445799229, 7351395629, 7678258422) or WhatsApp.',
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactPage() {
  return <ContactPageContent />;
}
