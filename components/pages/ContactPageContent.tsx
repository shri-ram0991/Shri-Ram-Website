'use client';

import React from 'react';
import {
  Building2,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  User,
} from 'lucide-react';
import {
  getGoogleMapsDirectionsUrl,
  getGoogleMapsEmbedUrl,
  getWhatsAppUrl,
  siteConfig,
} from '@/data/site';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { PageHero } from '@/components/shared/PageHero';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { ContactForm } from '@/components/shared/ContactForm';

export function ContactPageContent() {
  const { isHindi, t } = useLanguage();

  return (
    <>
      <PageHero
        kicker={
          isHindi
            ? siteConfig.organization.nameHi
            : siteConfig.organization.nameEn
        }
        title={t.contact.heroTitle}
        subtitle={t.contact.heroSubtitle}
      />

      <section className="bg-[#F9F4E8] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Contact Information & Clickable Calls / WhatsApp */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-[#B77A20]/25 bg-white p-6 shadow-xs sm:p-8">
                <h2 className="text-xl font-bold text-[#3E2B1D]">
                  {t.contact.detailsHeading}
                </h2>

                <dl className="mt-6 space-y-5 divide-y divide-[#B77A20]/15">
                  <div className="flex items-start gap-3">
                    <Building2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#B77A20]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-semibold text-[#B77A20]">
                        {t.contact.organizationLabel}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-[#3E2B1D]">
                        {isHindi
                          ? siteConfig.organization.nameHi
                          : siteConfig.organization.nameEn}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-5">
                    <User
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#B77A20]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-semibold text-[#B77A20]">
                        {t.contact.chairpersonLabel}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-[#3E2B1D]">
                        {siteConfig.chairperson.nameHi} (
                        {siteConfig.chairperson.nameEn})
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-5">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#B77A20]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-semibold text-[#B77A20]">
                        {t.contact.addressLabel}
                      </dt>
                      <dd className="mt-1 text-sm leading-relaxed text-[#3E2B1D]">
                        {isHindi
                          ? siteConfig.address.fullHi
                          : siteConfig.address.fullEn}
                      </dd>
                      <p className="mt-1.5 text-xs text-[#613D20]/80">
                        {isHindi
                          ? siteConfig.address.addressVerificationNoteHi
                          : siteConfig.address.addressVerificationNoteEn}
                      </p>
                    </div>
                  </div>
                </dl>

                {/* Three Clickable Call Buttons */}
                <div className="mt-6 border-t border-[#B77A20]/15 pt-6">
                  <p className="text-xs font-semibold tracking-wider text-[#B77A20]">
                    {t.contact.phonesLabel}
                  </p>
                  <div className="mt-3 space-y-2.5">
                    {siteConfig.contacts.phones.map((phone) => (
                      <a
                        key={phone.raw}
                        href={phone.telHref}
                        className="flex items-center justify-between rounded-xl border border-[#B77A20]/25 bg-[#F9F4E8] px-4 py-3 text-sm font-semibold text-[#3E2B1D] transition-colors hover:border-[#B77A20] hover:bg-[#F1E8D7]"
                      >
                        <span className="flex items-center gap-2.5">
                          <Phone
                            className="h-4 w-4 text-[#B77A20]"
                            aria-hidden="true"
                          />
                          <span className="tabular-nums">{phone.raw}</span>
                        </span>
                        <span className="text-xs font-semibold text-[#B77A20]">
                          {t.common.callNow}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Dedicated WhatsApp Card */}
              <div className="rounded-2xl border border-[#1F7A3E]/25 bg-[#F1F7F2] p-6">
                <h3 className="text-lg font-bold text-[#1A4D2B]">
                  {t.contact.whatsappHeading}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#2C5E3B]">
                  {t.contact.whatsappDesc}
                </p>
                <a
                  href={getWhatsAppUrl(
                    siteConfig.contacts.defaultWhatsAppMessage
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1F7A3E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#176230]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {t.contact.whatsappBtn} ({siteConfig.contacts.phones[0].raw})
                  </span>
                </a>
              </div>
            </div>

            {/* Right: Validated Contact Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Google Maps Section */}
      <section className="border-t border-[#B77A20]/20 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={t.contact.addressLabel}
            title={t.contact.mapHeading}
            subtitle={
              isHindi ? siteConfig.address.fullHi : siteConfig.address.fullEn
            }
          />

          <div className="mt-10 overflow-hidden rounded-2xl border border-[#B77A20]/25 bg-[#F1E8D7] shadow-xs">
            <iframe
              title={
                isHindi
                  ? 'श्री राम वृद्ध आश्रय धाम, हल्द्वानी गूगल मैप'
                  : 'Shri Ram Vridh Ashray Dham Haldwani Google Map'
              }
              src={getGoogleMapsEmbedUrl()}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[380px] w-full border-0 sm:h-[440px]"
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-sm text-[#613D20]">
            <p>
              {isHindi
                ? siteConfig.address.addressVerificationNoteHi
                : siteConfig.address.addressVerificationNoteEn}
            </p>
            <a
              href={getGoogleMapsDirectionsUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-[#B77A20] underline-offset-4 hover:underline"
            >
              <span>{t.common.openInMaps}</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
