import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SlideContainerProps {
  children: React.ReactNode;
  className?: string;
  slideNumber?: number;
  totalSlides?: number;
}

export const SlideContainer: React.FC<SlideContainerProps> = ({ 
  children, 
  className,
  slideNumber,
  totalSlides
}) => {
  return (
    <div 
      className={cn(
        "relative w-[400px] h-[500px] bg-brand-bg text-brand-text p-10 flex flex-col justify-between overflow-hidden shadow-xl border border-black/5",
        className
      )}
    >
      {/* Brand Name */}
      <div className="text-[12px] font-bold tracking-widest uppercase text-brand-accent">
        INSIGHT CARD
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col justify-center py-6">
        {children}
      </div>

      {/* Footer: Slide Number */}
      <div className="flex justify-between items-end">
        <div className="text-[10px] text-brand-subtext font-medium">
          @yourbrand
        </div>
        {slideNumber && totalSlides && (
          <div className="text-[12px] font-bold text-brand-accent">
            {slideNumber} / {totalSlides}
          </div>
        )}
      </div>
    </div>
  );
};
