'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '@/data/site';
import { useLanguage } from '@/components/providers/LanguageProvider';

export function FloatingActions() {
  const { t } = useLanguage();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 420);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6">
      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label={t.common.backToTop}
          title={t.common.backToTop}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#B77A20]/35 bg-[#F9F4E8] text-[#3E2B1D] shadow-md transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#F1E8D7]"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      )}

      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.common.whatsappUs}
        title={t.common.whatsappUs}
        className="flex h-12 items-center gap-2 rounded-full bg-[#1F7A3E] px-4 text-sm font-semibold text-white shadow-lg transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#176230]"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">{t.common.whatsappUs}</span>
      </a>
    </div>
  );
}
