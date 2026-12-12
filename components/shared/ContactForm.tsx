'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  Check,
  Copy,
  Info,
  MessageCircle,
  RotateCcw,
  Send,
} from 'lucide-react';
import { getWhatsAppUrl } from '@/data/site';
import { useLanguage } from '@/components/providers/LanguageProvider';

interface ContactFormValues {
  fullName: string;
  mobile: string;
  email: string;
  subject: string;
  message: string;
}

export function ContactForm() {
  const { isHindi, t } = useLanguage();
  const [preparedData, setPreparedData] = useState<ContactFormValues | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    defaultValues: {
      fullName: '',
      mobile: '',
      email: '',
      subject: '',
      message: '',
    },
  });

  const onSubmit = (data: ContactFormValues) => {
    setPreparedData(data);
    setCopied(false);
  };

  const buildFormattedMessage = (data: ContactFormValues) => {
    const lines = [
      isHindi
        ? 'नमस्ते, श्री राम वृद्ध आश्रय धाम, वृद्धाश्रम:'
        : 'Namaste, Shri Ram Vridh Ashray Dham Vridh Ashram:',
      `${t.contact.fullName}: ${data.fullName.trim()}`,
      `${t.contact.mobile}: ${data.mobile.trim()}`,
      ...(data.email.trim()
        ? [`${t.contact.email}: ${data.email.trim()}`]
        : []),
      `${t.contact.subject}: ${data.subject.trim()}`,
      `${t.contact.message}: ${data.message.trim()}`,
    ];
    return lines.join('\n');
  };

  const handleCopyPrepared = async () => {
    if (!preparedData) return;
    try {
      await navigator.clipboard.writeText(buildFormattedMessage(preparedData));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleReset = () => {
    setPreparedData(null);
    setCopied(false);
    reset();
  };

  if (preparedData) {
    const formattedText = buildFormattedMessage(preparedData);

    return (
      <div className="rounded-2xl border border-[#B77A20]/30 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F1E8D7] text-[#B77A20]">
            <Info className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#3E2B1D]">
              {t.contact.formValidatedTitle}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-[#613D20]">
              {t.contact.formValidatedNotice}
            </p>
          </div>
        </div>

        <pre className="mt-5 overflow-x-auto rounded-xl border border-[#B77A20]/20 bg-[#F9F4E8] p-4 font-sans text-sm leading-relaxed whitespace-pre-wrap text-[#3E2B1D]">
          {formattedText}
        </pre>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={getWhatsAppUrl(formattedText)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#1F7A3E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#176230]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{t.contact.sendViaWhatsApp}</span>
          </a>

          <button
            type="button"
            onClick={handleCopyPrepared}
            className="inline-flex items-center gap-2 rounded-lg border border-[#B77A20]/40 bg-[#F9F4E8] px-4 py-3 text-sm font-semibold text-[#3E2B1D] transition-colors hover:bg-[#F1E8D7]"
          >
            {copied ? (
              <Check className="h-4 w-4 text-[#1F7A3E]" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4 text-[#B77A20]" aria-hidden="true" />
            )}
            <span>{copied ? t.common.copied : t.contact.copyMessage}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-[#613D20] transition-colors hover:bg-[#F1E8D7]/70 hover:text-[#3E2B1D]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{t.contact.resetForm}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl border border-[#B77A20]/25 bg-white p-6 shadow-xs sm:p-8"
    >
      <h2 className="text-xl font-bold text-[#3E2B1D] sm:text-2xl">
        {t.contact.formHeading}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-[#613D20]">
        {t.contact.formSubtitle}
      </p>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-fullName"
            className="block text-sm font-semibold text-[#3E2B1D]"
          >
            {t.contact.fullName} <span className="text-[#B77A20]">*</span>
          </label>
          <input
            id="contact-fullName"
            type="text"
            autoComplete="name"
            placeholder={t.contact.fullNamePlaceholder}
            aria-invalid={!!errors.fullName}
            {...register('fullName', {
              required: t.contact.errors.nameRequired,
              validate: (v) =>
                v.trim().length >= 2 || t.contact.errors.nameRequired,
            })}
            className="mt-1.5 w-full rounded-lg border border-[#B77A20]/30 bg-[#F9F4E8]/50 px-4 py-3 text-sm text-[#3E2B1D] placeholder:text-[#613D20]/55 focus:border-[#B77A20] focus:bg-white focus:outline-none"
          />
          {errors.fullName && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-[#9A3412]">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-mobile"
            className="block text-sm font-semibold text-[#3E2B1D]"
          >
            {t.contact.mobile} <span className="text-[#B77A20]">*</span>
          </label>
          <input
            id="contact-mobile"
            type="tel"
            autoComplete="tel"
            inputMode="numeric"
            placeholder={t.contact.mobilePlaceholder}
            aria-invalid={!!errors.mobile}
            {...register('mobile', {
              required: t.contact.errors.mobileRequired,
              pattern: {
                value: /^[0-9+\-\s]{10,15}$/,
                message: t.contact.errors.mobileRequired,
              },
            })}
            className="mt-1.5 w-full rounded-lg border border-[#B77A20]/30 bg-[#F9F4E8]/50 px-4 py-3 text-sm text-[#3E2B1D] tabular-nums placeholder:text-[#613D20]/55 focus:border-[#B77A20] focus:bg-white focus:outline-none"
          />
          {errors.mobile && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-[#9A3412]">
              {errors.mobile.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-[#3E2B1D]"
          >
            {t.contact.email}
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder={t.contact.emailPlaceholder}
            aria-invalid={!!errors.email}
            {...register('email', {
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: t.contact.errors.emailInvalid,
              },
            })}
            className="mt-1.5 w-full rounded-lg border border-[#B77A20]/30 bg-[#F9F4E8]/50 px-4 py-3 text-sm text-[#3E2B1D] placeholder:text-[#613D20]/55 focus:border-[#B77A20] focus:bg-white focus:outline-none"
          />
          {errors.email && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-[#9A3412]">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-sm font-semibold text-[#3E2B1D]"
          >
            {t.contact.subject} <span className="text-[#B77A20]">*</span>
          </label>
          <input
            id="contact-subject"
            type="text"
            placeholder={t.contact.subjectPlaceholder}
            aria-invalid={!!errors.subject}
            {...register('subject', {
              required: t.contact.errors.subjectRequired,
              validate: (v) =>
                v.trim().length >= 3 || t.contact.errors.subjectRequired,
            })}
            className="mt-1.5 w-full rounded-lg border border-[#B77A20]/30 bg-[#F9F4E8]/50 px-4 py-3 text-sm text-[#3E2B1D] placeholder:text-[#613D20]/55 focus:border-[#B77A20] focus:bg-white focus:outline-none"
          />
          {errors.subject && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-[#9A3412]">
              {errors.subject.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-message"
          className="block text-sm font-semibold text-[#3E2B1D]"
        >
          {t.contact.message} <span className="text-[#B77A20]">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          placeholder={t.contact.messagePlaceholder}
          aria-invalid={!!errors.message}
          {...register('message', {
            required: t.contact.errors.messageRequired,
            validate: (v) =>
              v.trim().length >= 10 || t.contact.errors.messageRequired,
          })}
          className="mt-1.5 w-full resize-y rounded-lg border border-[#B77A20]/30 bg-[#F9F4E8]/50 px-4 py-3 text-sm text-[#3E2B1D] placeholder:text-[#613D20]/55 focus:border-[#B77A20] focus:bg-white focus:outline-none"
        />
        {errors.message && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-[#9A3412]">
            {errors.message.message}
          </p>
        )}
      </div>

      <div className="mt-6">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-[#B77A20] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#9D6618]"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{t.contact.submitBtn}</span>
        </button>
      </div>
    </form>
  );
}
