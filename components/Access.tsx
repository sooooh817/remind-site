import React from 'react';
import { MapPin, Clock } from 'lucide-react';

export const Access: React.FC = () => {
  return (
    <section id="location" className="scroll-mt-24 flex flex-col items-center justify-center gap-6 text-center">
      
      <h2 className="text-xl font-serif italic text-deepSage mb-4">Access</h2>

      {/* 場所と時間帯だけのシンプルなカード */}
      <div className="bg-white/50 backdrop-blur-sm border-dashed border-2 border-deepSage/20 rounded-[2rem] p-8 w-full max-w-sm flex flex-col items-center shadow-sm">
        
        {/* --- 場所セクション --- */}
        <div className="flex flex-col items-center justify-center gap-3 mb-6">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm">
            <MapPin className="text-deepSage w-8 h-8" strokeWidth={1.5} />
          </div>
          <p className="text-2xl font-bold text-darkGray tracking-wider font-['Zen_Maru_Gothic']">
            ST室
          </p>
        </div>

        {/* 区切り線 */}
        <div className="w-full h-px bg-deepSage/10 my-2"></div>

        {/* --- 時間帯セクション --- */}
        <div className="flex flex-col items-center justify-center gap-2 mt-6">
          <div className="flex items-center gap-2 text-deepSage/60 uppercase tracking-widest text-[10px] font-bold mb-1">
            <Clock className="w-3 h-3" />
            <span>Open Hours</span>
          </div>
          
          <div className="font-['Zen_Maru_Gothic'] text-darkGray">
            <p className="text-2xl font-bold tracking-widest text-deepSage">
              17:30 - 18:00
            </p>
            <p className="text-xs text-darkGray/70 font-medium mt-2 leading-relaxed">
              完全予約制（シフトに合わせて空き枠から選択可能）
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};