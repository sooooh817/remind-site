import React, { useEffect } from 'react';
import { X, ShieldCheck, MapPin, Smile, Calendar, ExternalLink, Coffee } from 'lucide-react';

// Googleカレンダーの予約ページURL
const BOOKING_CALENDAR_URL = 'https://calendar.app.google/Ff21mrAKBrktMCFf8';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const reassuranceItems = [
    {
      icon: ShieldCheck,
      text: 'ニックネーム・個人のフリーメールでOK（院内には伝わりません）',
    },
    {
      icon: MapPin,
      text: '対面（ST室）での1対1の相談です（人目を気にせずお話しできます）',
    },
    {
      icon: Smile,
      text: '当日「やっぱり話す気分じゃないな」と思ったらキャンセルOKです',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-5 bg-darkGray/35 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div
        className="relative w-full max-w-sm rounded-[32px] bg-[#F9F7F2]/95 border border-sageGreen/25 shadow-2xl shadow-deepSage/20 p-7 text-center animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top subtle accent line */}
        <div className="absolute top-0 left-8 right-8 h-1 rounded-b-full bg-gradient-to-r from-transparent via-sageGreen/40 to-transparent" />

        {/* Close (×) Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="閉じる"
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/70 border border-sageGreen/15 flex items-center justify-center text-darkGray/50 hover:text-deepSage hover:bg-white transition-colors"
        >
          <X size={16} />
        </button>

        {/* Header */}
        <div className="flex flex-col items-center mb-6 pt-1">
          <div className="w-12 h-12 rounded-full bg-sageGreen/15 border border-sageGreen/20 flex items-center justify-center text-deepSage mb-3">
            <Coffee size={22} strokeWidth={1.6} />
          </div>
          <p className="text-[10px] font-serif italic tracking-[0.2em] uppercase text-sageGreen mb-1">
            Private Session
          </p>
          <h3
            id="booking-modal-title"
            className="text-lg font-bold text-deepSage tracking-wide leading-snug"
          >
            ちょっと一息、話してみませんか？
          </h3>
        </div>

        {/* 安心の3行メモ */}
        <div className="rounded-[22px] bg-white/75 border border-[#E6DFD3] p-4 mb-6 text-left">
          <ul className="flex flex-col gap-3.5">
            {reassuranceItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <li key={idx} className="flex items-start gap-3">
                  <span className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full bg-sageGreen/15 text-deepSage flex items-center justify-center">
                    <Icon size={13} strokeWidth={2} />
                  </span>
                  <span className="text-xs text-darkGray/85 font-medium leading-relaxed">
                    {item.text}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Actions */}
        <div className="flex flex-col items-center gap-3">
          <a
            href={BOOKING_CALENDAR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-deepSage text-white text-xs font-bold tracking-wider shadow-lg shadow-deepSage/25 hover:bg-[#4E6058] hover:shadow-xl hover:scale-[1.01] active:scale-[0.99] transition-all duration-300"
          >
            <Calendar size={15} />
            <span>カレンダーで空き枠を見る</span>
            <ExternalLink size={13} className="opacity-80" />
          </a>

          <button
            type="button"
            onClick={onClose}
            className="mt-1 px-4 py-1.5 text-xs text-darkGray/50 hover:text-deepSage font-medium transition-colors"
          >
            今はやめておく
          </button>
        </div>
      </div>
    </div>
  );
};
