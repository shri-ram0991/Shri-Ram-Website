import React from 'react';
import { Hero } from '@/components/home/Hero';
import { AboutPreview } from '@/components/home/AboutPreview';
import { Mission } from '@/components/home/Mission';
import { Services } from '@/components/home/Services';
import { WorkShowcase } from '@/components/home/WorkShowcase';
import { DonationCTA } from '@/components/home/DonationCTA';
import { GalleryPreview } from '@/components/home/GalleryPreview';
import { ContactPreview } from '@/components/home/ContactPreview';

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <Mission />
      <Services />
      <WorkShowcase />
      <DonationCTA />
      <GalleryPreview />
      <ContactPreview />
    </>
  );
}
