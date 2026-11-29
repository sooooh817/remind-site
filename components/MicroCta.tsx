import React from 'react';
import { ChevronRight } from 'lucide-react';

interface MicroCtaProps {
  message: string;
  buttonLabel: string;
  onOpenBooking: () => void;
  className?: string;
}

export const MicroCta: React.FC<MicroCtaProps> = ({
  message,
  buttonLabel,
  onOpenBooking,
  className = '',
}) => {
  return (
    <div
      className={`rounded-[24px] bg-[#F9F7F2]/85 border border-[#DDD5C7]/80 px-5 py-5 text-center shadow-sm transition-all duration-300 hover:border-sageGreen/40 ${className}`}
    >
      <p className="text-xs text-darkGray/75 font-medium leading-relaxed mb-4">
        {message}
      </p>
      <button
        type="button"
        onClick={onOpenBooking}
        className="inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-full bg-white/80 border border-sageGreen/35 text-deepSage text-xs font-bold tracking-wide shadow-sm hover:bg-sageGreen/15 hover:border-sageGreen/50 transition-all duration-300"
      >
        <span>{buttonLabel}</span>
        <ChevronRight size={14} className="opacity-70" />
      </button>
    </div>
  );
};
