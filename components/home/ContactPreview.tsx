'use client';

import React from 'react';
import { ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  getGoogleMapsDirectionsUrl,
  getGoogleMapsEmbedUrl,
  getWhatsAppUrl,
  siteConfig,
} from '@/data/site';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { SectionHeading } from '@/components/shared/SectionHeading';

export function ContactPreview() {
  const { isHindi, t } = useLanguage();

  return (
    <section className="border-t border-[#B77A20]/20 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker={t.home.contactKicker}
          title={t.home.contactHeading}
          subtitle={t.home.contactSubtitle}
        />

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Contact Details Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#B77A20]/25 bg-[#F9F4E8] p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#B77A20]">
                  {t.contact.addressLabel}
                </p>
                <div className="mt-2 flex items-start gap-3">
                  <MapPin
                    className="mt-1 h-5 w-5 shrink-0 text-[#B77A20]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-medium leading-relaxed text-[#3E2B1D]">
                      {isHindi
                        ? siteConfig.address.fullHi
                        : siteConfig.address.fullEn}
                    </p>
                    <p className="mt-1.5 text-xs text-[#613D20]/80">
                      {isHindi
                        ? siteConfig.address.addressVerificationNoteHi
                        : siteConfig.address.addressVerificationNoteEn}
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#B77A20]/20 pt-5">
                <p className="text-xs font-semibold tracking-wider text-[#B77A20]">
                  {t.contact.phonesLabel}
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
                  {siteConfig.contacts.phones.map((phone) => (
                    <a
                      key={phone.raw}
                      href={phone.telHref}
                      className="flex items-center justify-between rounded-xl border border-[#B77A20]/20 bg-white px-4 py-3 text-sm font-semibold text-[#3E2B1D] transition-colors hover:border-[#B77A20] hover:bg-[#F1E8D7]/60"
                    >
                      <span className="flex items-center gap-2.5">
                        <Phone
                          className="h-4 w-4 text-[#B77A20]"
                          aria-hidden="true"
                        />
                        <span className="tabular-nums">{phone.raw}</span>
                      </span>
                      <span className="text-xs font-medium text-[#B77A20]">
                        {t.common.callNow}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-[#B77A20]/20 pt-6">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#1F7A3E] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#176230]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t.common.whatsappUs}</span>
              </a>

              <a
                href={getGoogleMapsDirectionsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#B77A20]/40 bg-white px-4 py-3 text-sm font-semibold text-[#3E2B1D] whitespace-nowrap transition-colors hover:bg-[#F1E8D7]"
              >
                <span>{t.common.openInMaps}</span>
                <ExternalLink className="h-4 w-4 text-[#B77A20]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Embedded Google Maps */}
          <div className="overflow-hidden rounded-2xl border border-[#B77A20]/25 bg-[#F1E8D7] shadow-xs lg:col-span-7">
            <iframe
              title={
                isHindi
                  ? 'श्री राम वृद्ध आश्रय धाम, हल्द्वानी मानचित्र'
                  : 'Shri Ram Vridh Ashray Dham Haldwani Location Map'
              }
              src={getGoogleMapsEmbedUrl()}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[360px] w-full border-0 lg:h-full lg:min-h-[420px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
