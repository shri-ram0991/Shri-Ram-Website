import React from 'react';
import { cn } from '@/lib/utils';
import { OrnamentDivider } from './OrnamentDivider';

interface SectionHeadingProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
  titleClassName?: string;
}

export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = 'center',
  className,
  titleClassName,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left',
        className
      )}
    >
      {kicker && (
        <p className="mb-2 text-xs font-semibold tracking-wider text-[#B77A20]">
          {kicker}
        </p>
      )}
      <h2
        className={cn(
          'text-balance text-2xl font-bold leading-snug text-[#3E2B1D] sm:text-3xl lg:text-[2.125rem]',
          titleClassName
        )}
      >
        {title}
      </h2>
      <OrnamentDivider align={align} className="mt-4" />
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-[#613D20]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
