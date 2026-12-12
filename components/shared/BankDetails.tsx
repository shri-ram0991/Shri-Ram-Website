'use client';

import React, { useState } from 'react';
import { Check, Copy, Landmark, ShieldAlert } from 'lucide-react';
import { siteConfig } from '@/data/site';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { GoldCornerFrame } from './OrnamentDivider';

type CopyKey = 'holder' | 'account' | 'ifsc' | 'all' | null;

export function BankDetails() {
  const { t } = useLanguage();
  const [copiedKey, setCopiedKey] = useState<CopyKey>(null);

  const handleCopy = async (text: string, key: CopyKey) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2400);
    } catch {
      // Clipboard API unavailable
    }
  };

  const fields: Array<{
    key: Exclude<CopyKey, 'all' | null>;
    label: string;
    value: string;
    isCode?: boolean;
  }> = [
    {
      key: 'holder',
      label: t.donation.accountHolderLabel,
      value: siteConfig.bankDetails.accountHolderName,
    },
    {
      key: 'account',
      label: t.donation.accountNumberLabel,
      value: siteConfig.bankDetails.accountNumber,
      isCode: true,
    },
    {
      key: 'ifsc',
      label: t.donation.ifscLabel,
      value: siteConfig.bankDetails.ifscCode,
      isCode: true,
    },
  ];

  const allDetailsText = [
    `Account Holder Name: ${siteConfig.bankDetails.accountHolderName}`,
    `Bank Account Number: ${siteConfig.bankDetails.accountNumber}`,
    `IFSC Code: ${siteConfig.bankDetails.ifscCode}`,
  ].join('\n');

  return (
    <GoldCornerFrame className="rounded-2xl bg-white p-5 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#B77A20]/20 pb-6">
        <div className="flex items-start gap-3.5">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#B77A20]/30 bg-[#F1E8D7] text-[#B77A20]">
            <Landmark className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-xl font-bold text-[#3E2B1D] sm:text-2xl">
              {t.donation.bankHeading}
            </h2>
            <p className="mt-1 text-sm text-[#613D20]">
              {t.donation.bankSubtitle}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => handleCopy(allDetailsText, 'all')}
          className="inline-flex items-center gap-2 rounded-lg bg-[#3E2B1D] px-4 py-2.5 text-xs font-semibold text-[#F9F4E8] whitespace-nowrap transition-colors hover:bg-[#613D20] sm:text-sm"
        >
          {copiedKey === 'all' ? (
            <Check className="h-4 w-4 text-[#D9A441]" aria-hidden="true" />
          ) : (
            <Copy className="h-4 w-4 text-[#D9A441]" aria-hidden="true" />
          )}
          <span>
            {copiedKey === 'all' ? t.common.copiedAll : t.common.copyAll}
          </span>
        </button>
      </div>

      <div className="mt-6 space-y-4">
        {fields.map((field) => {
          const isCopied = copiedKey === field.key;
          return (
            <div
              key={field.key}
              className="flex flex-col justify-between gap-3 rounded-xl border border-[#B77A20]/20 bg-[#F9F4E8]/80 px-4 py-4 sm:flex-row sm:items-center sm:px-5"
            >
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#B77A20]">
                  {field.label}
                </p>
                <p
                  className={
                    field.isCode
                      ? 'mt-1 font-mono text-lg font-bold tracking-wide text-[#3E2B1D] tabular-nums sm:text-xl'
                      : 'mt-1 text-base font-bold text-[#3E2B1D] sm:text-lg'
                  }
                >
                  {field.value}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleCopy(field.value, field.key)}
                aria-label={`${t.common.copy} ${field.label}`}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 self-start rounded-lg border border-[#B77A20]/40 bg-white px-4 py-2.5 text-xs font-semibold text-[#3E2B1D] whitespace-nowrap transition-colors hover:border-[#B77A20] hover:bg-[#F1E8D7] sm:self-center"
              >
                {isCopied ? (
                  <>
                    <Check
                      className="h-4 w-4 text-[#1F7A3E]"
                      aria-hidden="true"
                    />
                    <span className="text-[#1F7A3E]">{t.common.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy
                      className="h-4 w-4 text-[#B77A20]"
                      aria-hidden="true"
                    />
                    <span>{t.common.copy}</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-[#B77A20]/20 bg-[#F1E8D7]/60 p-4 text-xs leading-relaxed text-[#613D20]">
        <ShieldAlert
          className="mt-0.5 h-4 w-4 shrink-0 text-[#B77A20]"
          aria-hidden="true"
        />
        <p>{t.donation.bankOnlyNote}</p>
      </div>
    </GoldCornerFrame>
  );
}
