'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { UserCheck } from 'lucide-react';
import { siteConfig } from '@/data/site';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { GoldCornerFrame } from './OrnamentDivider';

export function ChairpersonPortrait() {
  const { isHindi, t } = useLanguage();
  const [imgError, setImgError] = useState(false);

  const showImage = siteConfig.chairperson.hasPhoto && !imgError;

  return (
    <GoldCornerFrame className="mx-auto w-full max-w-sm rounded-xl bg-[#F9F4E8]">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-[#F1E8D7]">
        {showImage ? (
          <Image
            src={siteConfig.chairperson.photoPath}
            alt={
              isHindi
                ? `${siteConfig.chairperson.nameHi} - ${siteConfig.chairperson.designationHi}`
                : `${siteConfig.chairperson.nameEn} - ${siteConfig.chairperson.designationEn}`
            }
            fill
            sizes="(max-width: 768px) 100vw, 384px"
            className="object-cover object-top"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center bg-ashram-motif px-6 py-8 text-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#B77A20]/50 bg-[#F9F4E8] shadow-sm">
              <UserCheck
                className="h-10 w-10 text-[#B77A20]"
                aria-hidden="true"
              />
            </div>
            <p className="mt-5 text-xs font-semibold tracking-wider text-[#B77A20]">
              {isHindi
                ? siteConfig.chairperson.designationHi
                : siteConfig.chairperson.designationEn}
            </p>
            <p className="mt-1 text-xl font-bold text-[#3E2B1D]">
              {isHindi
                ? siteConfig.chairperson.nameHi
                : siteConfig.chairperson.nameEn}
            </p>
            <p className="mt-1 text-xs font-medium text-[#613D20]">
              {isHindi
                ? siteConfig.chairperson.nameEn
                : siteConfig.chairperson.nameHi}
            </p>
            <div className="my-4 h-px w-16 bg-[#B77A20]/30" />
            <p className="max-w-[240px] text-xs leading-relaxed text-[#613D20]/85">
              {t.about.chairpersonPhotoNote}
            </p>
          </div>
        )}
      </div>
    </GoldCornerFrame>
  );
}
