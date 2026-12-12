'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { Heart, MessageCircle, Phone, X } from 'lucide-react';
import { primaryNavItems } from '@/data/navigation';
import { getWhatsAppUrl, siteConfig } from '@/data/site';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { cn } from '@/lib/utils';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const { locale, setLocale, isHindi, t } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={t.common.menu}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#3E2B1D]/50 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 right-0 bottom-0 flex w-full max-w-xs flex-col border-l border-[#B77A20]/25 bg-[#F9F4E8] shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-[#B77A20]/20 px-5 py-4">
              <div>
                <p className="text-sm font-bold text-[#3E2B1D]">
                  {isHindi
                    ? siteConfig.organization.shortNameHi
                    : siteConfig.organization.shortNameEn}
                </p>
                <p className="text-xs text-[#B77A20]">
                  {siteConfig.organization.categoryHi}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.common.close}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#B77A20]/25 text-[#3E2B1D] transition-colors hover:bg-[#F1E8D7]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5">
              <div className="mb-5 flex items-center justify-between rounded-lg border border-[#B77A20]/20 bg-[#F1E8D7]/60 p-1">
                <button
                  type="button"
                  onClick={() => setLocale('hi')}
                  className={cn(
                    'flex-1 rounded-md px-3 py-2 text-xs font-semibold transition-colors',
                    locale === 'hi'
                      ? 'bg-[#B77A20] text-white shadow-xs'
                      : 'text-[#613D20] hover:text-[#3E2B1D]'
                  )}
                >
                  हिन्दी
                </button>
                <button
                  type="button"
                  onClick={() => setLocale('en')}
                  className={cn(
                    'flex-1 rounded-md px-3 py-2 text-xs font-semibold transition-colors',
                    locale === 'en'
                      ? 'bg-[#B77A20] text-white shadow-xs'
                      : 'text-[#613D20] hover:text-[#3E2B1D]'
                  )}
                >
                  English
                </button>
              </div>

              <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
                {primaryNavItems.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      className={cn(
                        'rounded-lg px-3.5 py-3 text-base font-medium transition-colors',
                        isActive
                          ? 'bg-[#F1E8D7] font-semibold text-[#B77A20]'
                          : 'text-[#3E2B1D] hover:bg-[#F1E8D7]/60'
                      )}
                    >
                      {isHindi ? item.labelHi : item.labelEn}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-6 border-t border-[#B77A20]/20 pt-5">
                <Link
                  href="/donation"
                  onClick={onClose}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#B77A20] px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#9D6618]"
                >
                  <Heart className="h-4 w-4" aria-hidden="true" />
                  <span>{t.common.donateNow}</span>
                </Link>

                <div className="mt-4 flex flex-col gap-2">
                  <a
                    href={siteConfig.contacts.phones[0].telHref}
                    className="flex items-center justify-center gap-2 rounded-lg border border-[#B77A20]/30 bg-white px-4 py-2.5 text-sm font-medium text-[#3E2B1D] transition-colors hover:bg-[#F1E8D7]"
                  >
                    <Phone className="h-4 w-4 text-[#B77A20]" aria-hidden="true" />
                    <span className="tabular-nums">
                      {siteConfig.contacts.phones[0].formatted}
                    </span>
                  </a>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-lg border border-[#25D366]/35 bg-[#25D366]/10 px-4 py-2.5 text-sm font-medium text-[#1B5E32] transition-colors hover:bg-[#25D366]/20"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{t.common.whatsappUs}</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
