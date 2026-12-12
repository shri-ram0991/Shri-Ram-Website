'use client';

import React from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Eye,
  Heart,
  MapPin,
  Phone,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { siteConfig } from '@/data/site';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { PageHero } from '@/components/shared/PageHero';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { ChairpersonPortrait } from '@/components/shared/ChairpersonPortrait';
import { RuleAccordion } from '@/components/shared/RuleAccordion';

export function AboutPageContent() {
  const { isHindi, t } = useLanguage();

  return (
    <>
      <PageHero
        kicker={
          isHindi
            ? siteConfig.organization.nameHi
            : siteConfig.organization.nameEn
        }
        title={t.about.heroTitle}
        subtitle={t.about.heroSubtitle}
      />

      {/* 1. Introduction */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={t.home.aboutKicker}
            title={t.about.introHeading}
            align="center"
          />
          <div className="mx-auto mt-8 max-w-3xl space-y-5 text-base leading-relaxed text-[#3E2B1D] sm:text-lg">
            <p>{t.about.introText1}</p>
            <p className="text-[#613D20]">{t.about.introText2}</p>
          </div>
        </div>
      </section>

      {/* 2. Vision & 3. Mission */}
      <section className="border-y border-[#B77A20]/15 bg-[#F9F4E8] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <article className="rounded-2xl border border-[#B77A20]/25 bg-white p-8 shadow-xs">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#B77A20]/25 bg-[#F1E8D7] text-[#B77A20]">
                <Eye className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-2xl font-bold text-[#3E2B1D]">
                {t.about.visionTitle}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#613D20]">
                {t.about.visionText}
              </p>
            </article>

            <article className="rounded-2xl border border-[#B77A20]/25 bg-white p-8 shadow-xs">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#B77A20]/25 bg-[#F1E8D7] text-[#B77A20]">
                <Target className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-2xl font-bold text-[#3E2B1D]">
                {t.about.missionTitle}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#613D20]">
                {t.about.missionText}
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Objectives */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={t.home.missionKicker}
            title={t.about.objectivesHeading}
          />
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {t.about.objectives.map((objective, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3.5 rounded-xl border border-[#B77A20]/20 bg-[#F9F4E8]/70 p-5"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#B77A20]"
                  aria-hidden="true"
                />
                <p className="text-sm leading-relaxed text-[#3E2B1D]">
                  {objective}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Chairperson Profile */}
      <section className="border-y border-[#B77A20]/20 bg-[#F1E8D7]/70 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ChairpersonPortrait />
            </div>

            <div className="lg:col-span-7">
              <SectionHeading
                kicker={t.about.chairpersonKicker}
                title={t.about.chairpersonHeading}
                align="left"
              />
              <div className="mt-6">
                <h3 className="text-2xl font-bold text-[#3E2B1D]">
                  {siteConfig.chairperson.nameHi}{' '}
                  <span className="font-serif text-lg font-medium text-[#B77A20]">
                    ({siteConfig.chairperson.nameEn})
                  </span>
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#613D20]">
                  {isHindi
                    ? `${siteConfig.chairperson.designationHi} · ${siteConfig.organization.nameHi}`
                    : `${siteConfig.chairperson.designationEn} · ${siteConfig.organization.nameEn}`}
                </p>
                <p className="mt-5 text-base leading-relaxed text-[#3E2B1D]">
                  {t.about.chairpersonDescription}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#3E2B1D] px-5 py-3 text-sm font-semibold text-[#F9F4E8] transition-colors hover:bg-[#613D20]"
                  >
                    <Phone className="h-4 w-4 text-[#D9A441]" aria-hidden="true" />
                    <span>{t.common.contactUs}</span>
                  </Link>
                  <Link
                    href="/donation"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#B77A20] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9D6618]"
                  >
                    <Heart className="h-4 w-4" aria-hidden="true" />
                    <span>{t.common.donateNow}</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Ashram Address & 7. Our Commitment */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-[#B77A20]/25 bg-[#F9F4E8] p-8">
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-[#B77A20]" aria-hidden="true" />
                <h2 className="text-xl font-bold text-[#3E2B1D]">
                  {t.about.addressHeading}
                </h2>
              </div>
              <p className="mt-4 text-base leading-relaxed text-[#3E2B1D]">
                {isHindi ? siteConfig.address.fullHi : siteConfig.address.fullEn}
              </p>
              <p className="mt-2 text-xs text-[#613D20]/85">
                {isHindi
                  ? siteConfig.address.addressVerificationNoteHi
                  : siteConfig.address.addressVerificationNoteEn}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                {siteConfig.contacts.phones.map((phone) => (
                  <a
                    key={phone.raw}
                    href={phone.telHref}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#B77A20]/25 bg-white px-3.5 py-2 text-xs font-semibold text-[#3E2B1D] tabular-nums transition-colors hover:border-[#B77A20]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#B77A20]" aria-hidden="true" />
                    <span>{phone.raw}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#B77A20]/25 bg-[#F9F4E8] p-8">
              <div className="flex items-center gap-3">
                <ShieldCheck
                  className="h-5 w-5 text-[#B77A20]"
                  aria-hidden="true"
                />
                <h2 className="text-xl font-bold text-[#3E2B1D]">
                  {t.about.commitmentHeading}
                </h2>
              </div>
              <p className="mt-4 text-base leading-relaxed text-[#3E2B1D]">
                {t.about.commitmentText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Ashram Rules & Regulations (14 Original Rules) */}
      <section
        id="ashram-rules"
        className="border-t border-[#B77A20]/20 bg-[#F9F4E8] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker={t.about.rulesKicker}
            title={t.about.rulesHeading}
            subtitle={t.about.rulesSubtitle}
          />

          {/* Key Verified Rulebook Governance Summary */}
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {t.about.governanceHighlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[#B77A20]/25 bg-white p-4 text-center shadow-xs"
              >
                <p className="text-xs font-medium text-[#613D20]">
                  {item.label}
                </p>
                <p className="mt-1.5 text-lg font-bold text-[#B77A20] tabular-nums">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <RuleAccordion />
          </div>
        </div>
      </section>
    </>
  );
}
