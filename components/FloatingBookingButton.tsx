import React from 'react';

interface FloatingBookingButtonProps {
  onClick: () => void;
}

export const FloatingBookingButton: React.FC<FloatingBookingButtonProps> = ({ onClick }) => {
  return (
    <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-50">
      <button
        type="button"
        onClick={onClick}
        aria-label="完全予約制 話してみる"
        className="group flex flex-col items-center justify-center px-4 py-2 rounded-full bg-sageGreen hover:bg-deepSage text-white shadow-lg shadow-deepSage/25 border border-white/40 backdrop-blur-md transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 active:scale-95"
      >
        <span className="text-[9px] font-medium tracking-[0.12em] text-white/90 leading-none mb-0.5">
          完全予約制
        </span>
        <span className="text-xs font-bold tracking-wider leading-tight flex items-center gap-1">
          <span aria-hidden="true">☕</span>
          <span>話してみる</span>
        </span>
      </button>
    </div>
  );
};
