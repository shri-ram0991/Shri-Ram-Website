import type { Metadata } from 'next';
import {
  Noto_Sans_Devanagari,
  Playfair_Display,
  Poppins,
} from 'next/font/google';
import './globals.css';
import { siteConfig } from '@/data/site';
import { LanguageProvider } from '@/components/providers/LanguageProvider';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FloatingActions } from '@/components/layout/FloatingActions';

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-devanagari',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
});

const baseUrl = process.env.APP_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: siteConfig.seo.title,
    template: `%s | ${siteConfig.organization.nameEn}`,
  },
  description: siteConfig.seo.description,
  keywords: [...siteConfig.seo.keywords],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'hi_IN',
    alternateLocale: ['en_IN'],
    siteName: siteConfig.organization.nameEn,
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    url: baseUrl,
    images: [
      {
        url: '/images/ashram/hero-seniors.jpg',
        width: 1280,
        height: 720,
        alt: siteConfig.organization.nameEn,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    images: ['/images/ashram/hero-seniors.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'NGO',
  name: siteConfig.organization.nameEn,
  alternateName: siteConfig.organization.nameHi,
  description: siteConfig.seo.description,
  url: baseUrl,
  telephone: siteConfig.contacts.phones.map((p) => `+91-${p.raw}`),
  founder: {
    '@type': 'Person',
    name: siteConfig.chairperson.nameEn,
    jobTitle: siteConfig.chairperson.designationEn,
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: siteConfig.address.line1En,
    addressLocality: siteConfig.address.city,
    addressRegion: siteConfig.address.state,
    addressCountry: 'IN',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="hi"
      className={`${notoDevanagari.variable} ${poppins.variable} ${playfair.variable}`}
    >
      <body
        suppressHydrationWarning
        className="flex min-h-screen flex-col bg-[#F9F4E8] text-[#3E2B1D] antialiased"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <LanguageProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingActions />
        </LanguageProvider>
      </body>
    </html>
  );
}
