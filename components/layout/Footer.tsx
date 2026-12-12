'use client';

import React from 'react';
import Link from 'next/link';
import { Landmark, MapPin, MessageCircle, Phone } from 'lucide-react';
import { footerNavItems, legalNavItems } from '@/data/navigation';
import { getWhatsAppUrl, siteConfig } from '@/data/site';
import { useLanguage } from '@/components/providers/LanguageProvider';

export function Footer() {
  const { isHindi, t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#B77A20]/30 bg-[#3E2B1D] text-[#F9F4E8]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Organization Identity */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#D9A441]/50 bg-[#613D20] text-[#D9A441]">
                <Landmark className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-base font-bold leading-snug text-[#F9F4E8]">
                  {siteConfig.organization.nameHi}
                </span>
                <span className="block text-xs font-medium text-[#D9A441]">
                  {siteConfig.organization.nameEn}
                </span>
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F1E8D7]/85">
              {t.footer.tagline}
            </p>

            <div className="mt-5">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#D9A441]/40 bg-[#613D20] px-4 py-2.5 text-sm font-medium text-[#F9F4E8] transition-colors hover:border-[#D9A441] hover:bg-[#B77A20]"
              >
                <MessageCircle className="h-4 w-4 text-[#D9A441]" aria-hidden="true" />
                <span>{t.common.whatsappUs}</span>
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold tracking-wide text-[#D9A441]">
              {t.footer.quickLinks}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {footerNavItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#F1E8D7]/85 transition-colors hover:text-[#D9A441]"
                  >
                    {isHindi ? item.labelHi : item.labelEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Numbers */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold tracking-wide text-[#D9A441]">
              {t.footer.contactTitle}
            </h3>
            <ul className="mt-4 space-y-3">
              {siteConfig.contacts.phones.map((phone) => (
                <li key={phone.raw}>
                  <a
                    href={phone.telHref}
                    className="group flex items-start gap-2.5 text-sm text-[#F1E8D7]/90 transition-colors hover:text-[#D9A441]"
                  >
                    <Phone
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#D9A441]"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="block font-medium tabular-nums">
                        {phone.raw}
                      </span>
                      <span className="block text-xs text-[#F1E8D7]/65">
                        {isHindi ? phone.labelHi : phone.labelEn}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold tracking-wide text-[#D9A441]">
              {t.footer.addressTitle}
            </h3>
            <div className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-[#F1E8D7]/85">
              <MapPin
                className="mt-1 h-4 w-4 shrink-0 text-[#D9A441]"
                aria-hidden="true"
              />
              <div>
                <p>{isHindi ? siteConfig.address.fullHi : siteConfig.address.fullEn}</p>
                <p className="mt-2 text-xs text-[#D9A441]/90">
                  {isHindi
                    ? `${siteConfig.chairperson.designationHi}: ${siteConfig.chairperson.nameHi}`
                    : `${siteConfig.chairperson.designationEn}: ${siteConfig.chairperson.nameEn}`}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#F1E8D7]/15 pt-6 text-xs text-[#F1E8D7]/75 sm:flex-row">
          <p className="text-center sm:text-left">
            © {currentYear}{' '}
            {isHindi
              ? siteConfig.organization.nameHi
              : siteConfig.organization.nameEn}
            . {t.footer.copyright}
          </p>
          <p className="text-center">
            Design &amp; Developed By{' '}
            <a
              href="https://www.preettech.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#D9A441] transition-colors hover:underline"
            >
              Preet Tech
            </a>
          </p>
          <div className="flex items-center gap-4">
            {legalNavItems.map((item, idx) => (
              <React.Fragment key={item.href}>
                {idx > 0 && (
                  <span aria-hidden="true" className="text-[#D9A441]/50">
                    ·
                  </span>
                )}
                <Link
                  href={item.href}
                  className="transition-colors hover:text-[#D9A441]"
                >
                  {isHindi ? item.labelHi : item.labelEn}
                </Link>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
