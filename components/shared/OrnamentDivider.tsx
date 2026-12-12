import React from 'react';
import { cn } from '@/lib/utils';

interface OrnamentDividerProps {
  className?: string;
  align?: 'left' | 'center';
}

export function OrnamentDivider({
  className,
  align = 'center',
}: OrnamentDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'flex items-center gap-3',
        align === 'center' ? 'justify-center' : 'justify-start',
        className
      )}
    >
      {align === 'center' && (
        <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#B77A20]/60" />
      )}
      <span className="h-2 w-2 rotate-45 border border-[#B77A20] bg-[#D9A441]/30" />
      <span className="h-px w-16 bg-gradient-to-r from-[#B77A20]/60 to-transparent" />
    </div>
  );
}

export function GoldCornerFrame({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'relative border border-[#B77A20]/30 bg-white p-2 sm:p-3 shadow-sm',
        className
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-5 w-5 border-t-2 border-l-2 border-[#B77A20]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-5 w-5 border-t-2 border-r-2 border-[#B77A20]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-[#B77A20]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-[#B77A20]"
      />
      {children}
    </div>
  );
}
