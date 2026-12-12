'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Heart, Landmark, Menu } from 'lucide-react';
import { primaryNavItems } from '@/data/navigation';
import { siteConfig } from '@/data/site';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { MobileMenu } from './MobileMenu';
import { cn } from '@/lib/utils';

export function Header() {
  const pathname = usePathname();
  const { locale, setLocale, isHindi, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-40 w-full transition-all duration-300',
          scrolled
            ? 'border-b border-[#B77A20]/20 bg-[#FDFBF7]/95 shadow-sm backdrop-blur-md'
            : 'border-b border-[#B77A20]/10 bg-[#FDFBF7]/85 backdrop-blur-sm'
        )}
      >
        <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
          {/* Left: Official Ashram Crest & Name */}
          <Link
            href="/"
            className="group flex min-w-0 flex-1 items-center gap-2.5 focus-visible:rounded-md sm:gap-3 lg:flex-initial"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#B77A20]/40 bg-[#F1E8D7] text-[#B77A20] transition-colors group-hover:bg-[#B77A20] group-hover:text-white">
              <Landmark className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="truncate text-sm font-bold leading-tight text-[#3E2B1D] sm:text-base">
                {isHindi
                  ? siteConfig.organization.shortNameHi
                  : siteConfig.organization.shortNameEn}
              </span>
              <span className="truncate text-[11px] font-medium text-[#B77A20]">
                {siteConfig.organization.categoryHi}
              </span>
            </span>
          </Link>

          {/* Center: Single-line Primary Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-6 lg:flex xl:gap-7"
          >
            {primaryNavItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors',
                    isActive
                      ? 'font-semibold text-[#B77A20]'
                      : 'text-[#3E2B1D] hover:text-[#B77A20]'
                  )}
                >
                  {isHindi ? item.labelHi : item.labelEn}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute right-0 bottom-0 left-0 h-0.5 bg-[#B77A20] transition-transform duration-200 origin-left',
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right: Language Switcher & Donate CTA */}
          <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
            <div
              role="group"
              aria-label="Language switcher"
              className="hidden items-center rounded-lg border border-[#B77A20]/25 bg-[#F1E8D7]/80 p-0.5 sm:flex"
            >
              <button
                type="button"
                onClick={() => setLocale('hi')}
                aria-pressed={locale === 'hi'}
                className={cn(
                  'rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors',
                  locale === 'hi'
                    ? 'bg-[#3E2B1D] text-[#F9F4E8]'
                    : 'text-[#613D20] hover:text-[#3E2B1D]'
                )}
              >
                हिन्दी
              </button>
              <button
                type="button"
                onClick={() => setLocale('en')}
                aria-pressed={locale === 'en'}
                className={cn(
                  'rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors',
                  locale === 'en'
                    ? 'bg-[#3E2B1D] text-[#F9F4E8]'
                    : 'text-[#613D20] hover:text-[#3E2B1D]'
                )}
              >
                EN
              </button>
            </div>

            <Link
              href="/donation"
              className="hidden items-center gap-1.5 rounded-lg bg-[#B77A20] px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 shadow-xs transition-colors hover:bg-[#9D6618] sm:inline-flex sm:px-4 sm:py-2.5 sm:text-sm"
            >
              <Heart className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
              <span>{t.common.donateNow}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={t.common.menu}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#B77A20]/25 bg-white text-[#3E2B1D] transition-colors hover:bg-[#F1E8D7] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
