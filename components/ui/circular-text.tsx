'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CircularTextProps {
  text?: string;
  onClick?: () => void;
  className?: string;
  buttonText?: string;
}

export function CircularText({
  text = 'DENTIQ • طلب مباشر • DENTIQ • طلب مباشر • ',
  onClick,
  className,
  buttonText = 'طلب مباشر',
}: CircularTextProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'relative group cursor-pointer inline-flex items-center justify-center w-32 h-32 sm:w-36 sm:h-36 select-none shrink-0',
        className
      )}
    >
      {/* Rotating Circular Text SVG */}
      <svg
        className="w-full h-full animate-[spin_16s_linear_infinite] group-hover:[animation-play-state:paused] transition-transform duration-300"
        viewBox="0 0 100 100"
      >
        <path
          id="circlePath"
          d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
          fill="none"
        />
        <text className="text-[8.5px] font-extrabold fill-slate-800 tracking-[0.2em] uppercase">
          <textPath href="#circlePath" startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>

      {/* Center Solid Inner Circle (Exact Veluno Badge Center) */}
      <div className="absolute inset-0 m-auto w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-slate-900 text-white flex flex-col items-center justify-center shadow-lg group-hover:scale-105 group-hover:bg-sky-600 transition-all duration-300 gap-0.5">
        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        <span className="text-[9px] font-bold tracking-tight text-white/90">{buttonText}</span>
      </div>
    </div>
  );
}
