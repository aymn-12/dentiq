'use client';

import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface LuxuryMaskCardProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function LuxuryMaskCard({
  src,
  alt,
  className,
  priority = false,
}: LuxuryMaskCardProps) {
  return (
    <div
      className={cn(
        'relative w-full aspect-4/3 sm:aspect-4/3 bg-slate-100 overflow-hidden shadow-xl rounded-[2.5rem] rounded-tl-[4.5rem] rounded-br-[4.5rem] border border-slate-200/60 group/luxury',
        className
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        unoptimized
        priority={priority}
        className="object-cover transition-transform duration-700 ease-out group-hover/luxury:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent opacity-0 group-hover/luxury:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </div>
  );
}
