'use client';

import React from 'react';
import {
  CheckCircle2,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { getWhatsAppUrl, siteConfig } from '@/data/site';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { PageHero } from '@/components/shared/PageHero';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { BankDetails } from '@/components/shared/BankDetails';
import { OrnamentDivider } from '@/components/shared/OrnamentDivider';

export function DonationPageContent() {
  const { isHindi, t } = useLanguage();

  return (
    <>
      <PageHero
        kicker={
          isHindi
            ? siteConfig.organization.nameHi
            : siteConfig.organization.nameEn
        }
        title={t.donation.heroTitle}
        subtitle={t.donation.heroSubtitle}
      />

      {/* Section 1: Why Donate? */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={isHindi ? 'सेवा एवं संवेदना' : 'Purpose of Giving'}
            title={t.donation.whyHeading}
          />
          <div className="mx-auto mt-8 max-w-3xl space-y-4 text-center text-base leading-relaxed text-[#613D20]">
            <p className="text-[#3E2B1D]">{t.donation.whyPara1}</p>
            <p>{t.donation.whyPara2}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {t.donation.whyPoints.map((point, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 rounded-xl border border-[#B77A20]/20 bg-[#F9F4E8] p-5"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#B77A20]"
                  aria-hidden="true"
                />
                <p className="text-sm font-medium leading-relaxed text-[#3E2B1D]">
                  {point}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Bank Transfer Details */}
      <section className="border-y border-[#B77A20]/20 bg-[#F9F4E8] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <BankDetails />
        </div>
      </section>

      {/* Section 3: 3-Step Donation Process */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={isHindi ? 'सहयोग विधि' : 'How to Contribute'}
            title={t.donation.processHeading}
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {t.donation.steps.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[#B77A20]/20 bg-[#F9F4E8]/75 p-6"
              >
                <p className="text-xs font-bold tracking-wider text-[#B77A20]">
                  {item.step}
                </p>
                <h3 className="mt-2 text-lg font-bold text-[#3E2B1D]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#613D20]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: WhatsApp Donation Enquiry */}
      <section className="border-t border-[#B77A20]/20 bg-[#F1E8D7]/80 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#B77A20]/30 bg-white p-8 text-center shadow-xs sm:p-10">
            <h2 className="text-2xl font-bold text-[#3E2B1D]">
              {t.donation.enquiryHeading}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#613D20] sm:text-base">
              {t.donation.enquiryDescription}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <a
                href={getWhatsAppUrl(
                  siteConfig.contacts.donationWhatsAppMessage
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#1F7A3E] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#176230]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t.donation.enquiryWhatsAppBtn}</span>
              </a>

              <a
                href={siteConfig.contacts.phones[0].telHref}
                className="inline-flex items-center gap-2 rounded-lg border border-[#B77A20]/40 bg-[#F9F4E8] px-6 py-3.5 text-sm font-semibold text-[#3E2B1D] transition-colors hover:bg-[#F1E8D7]"
              >
                <Phone className="h-4 w-4 text-[#B77A20]" aria-hidden="true" />
                <span className="tabular-nums">
                  {siteConfig.contacts.phones[0].raw}
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Transparency */}
      <section className="bg-[#3E2B1D] py-16 text-[#F9F4E8] sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#D9A441]/50 bg-[#613D20] text-[#D9A441]">
            <ShieldCheck className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mt-5 text-balance text-2xl font-bold sm:text-3xl">
            {t.donation.transparencyHeading}
          </h2>
          <OrnamentDivider align="center" className="mt-4" />
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#F1E8D7]/90">
            {t.donation.transparencyPara1}
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#F1E8D7]/80">
            {t.donation.transparencyPara2}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4 text-sm font-semibold text-[#D9A441] tabular-nums">
            {siteConfig.contacts.phones.map((phone, idx) => (
              <React.Fragment key={phone.raw}>
                {idx > 0 && (
                  <span aria-hidden="true" className="text-[#D9A441]/40">
                    ·
                  </span>
                )}
                <a href={phone.telHref} className="hover:underline">
                  {phone.raw}
                </a>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
