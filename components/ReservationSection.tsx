import React from 'react';
import {
  Calendar,
  MapPin,
  Clock,
  ShieldCheck,
  Smile,
  Coffee,
  ChevronRight,
} from 'lucide-react';

interface ReservationSectionProps {
  variant?: 'section' | 'page';
  onOpenBooking: () => void;
}

export const ReservationSection: React.FC<ReservationSectionProps> = ({
  variant = 'section',
  onOpenBooking,
}) => {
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

  const steps = [
    {
      num: '01',
      title: '空き枠を選ぶ',
      desc: 'シフトに合わせて、カレンダーから都合のよい30分枠をお選びください。',
    },
    {
      num: '02',
      title: 'ニックネームで予約',
      desc: 'ニックネームと個人のフリーメールだけでOK。院内には伝わりません。',
    },
    {
      num: '03',
      title: 'ST室でゆったりお話し',
      desc: '当日はST室へどうぞ。話す内容がまとまっていなくても、雑談だけでも大歓迎です。',
    },
  ];

  // Home / Relax タブの末尾に表示するコンパクト＆柔らかい予約枠コーナー
  if (variant === 'section') {
    return (
      <section className="glass-card rounded-[32px] p-8 text-center relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-sageGreen/10">
        {/* Soft Top Gradient Accent */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-sageGreen/30 to-transparent" />
        {/* Soft Warm Glow */}
        <div className="absolute -bottom-12 -right-12 w-40 h-40 rounded-full bg-sageGreen/10 blur-2xl pointer-events-none" />

        <div className="flex flex-col items-center relative z-10">
          <div className="flex items-center gap-2 mb-3 text-deepSage/70 bg-[#F9F7F2]/80 px-3.5 py-1 rounded-full border border-[#E4DDD0]">
            <Calendar size={12} />
            <span className="text-[10px] tracking-widest uppercase font-bold">
              Reservation
            </span>
          </div>

          <h3 className="text-2xl font-serif italic text-deepSage mb-3">
            Reserve
          </h3>

          <p className="text-[13px] text-darkGray/75 font-medium leading-7 tracking-wide mb-6">
            ちょっと一息、話してみませんか？<br />
            シフトに合わせて、空いている30分枠から<br />
            いつでも気軽にご予約いただけます。
          </p>

          {/* 柔らかいインフォメーションチップ */}
          <div className="w-full rounded-[22px] bg-[#F9F7F2]/85 border border-[#E5DEC9]/80 p-4 mb-6 flex flex-col gap-2.5 text-left">
            <div className="flex items-center gap-2.5 text-xs text-darkGray/80 font-medium">
              <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-deepSage shadow-sm flex-shrink-0">
                <Clock size={13} />
              </span>
              <span>完全予約制・1枠30分（当日キャンセルOK）</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-darkGray/80 font-medium">
              <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-deepSage shadow-sm flex-shrink-0">
                <MapPin size={13} />
              </span>
              <span>場所はST室（対面・1対1でお話しできます）</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-darkGray/80 font-medium">
              <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-deepSage shadow-sm flex-shrink-0">
                <ShieldCheck size={13} />
              </span>
              <span>ニックネーム・個人メールOK（守秘義務厳守）</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-deepSage text-white text-xs font-bold tracking-wider shadow-lg shadow-deepSage/20 hover:bg-[#4E6058] hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
          >
            <Coffee size={15} />
            <span>予約枠を見てみる</span>
            <ChevronRight size={14} className="opacity-80" />
          </button>
        </div>
      </section>
    );
  }

  // Reserve タブ専用の柔らかい予約ページ
  return (
    <div className="animate-fade-in-up flex flex-col gap-10 pb-6">
      {/* ページタイトル */}
      <div className="text-center mt-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/60 border border-sageGreen/20 text-deepSage/70 text-[10px] font-bold tracking-[0.2em] uppercase mb-3">
          <Coffee size={12} />
          <span>Private Session</span>
        </div>
        <h2 className="text-3xl font-serif italic text-deepSage mb-3">
          Reserve
        </h2>
        <p className="text-xs text-darkGray/70 font-medium tracking-wide leading-relaxed">
          ほっとひと息、あなたのペースで。<br />
          誰かに話したくなったときの予約窓口です。
        </p>
      </div>

      {/* メイン予約カード */}
      <section className="glass-card rounded-[32px] p-7 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-sageGreen/35 to-transparent" />
        <div className="absolute -top-12 -left-12 w-36 h-36 rounded-full bg-sageGreen/10 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center">
          <h3 className="text-lg font-bold text-deepSage tracking-wide mb-2">
            ちょっと一息、話してみませんか？
          </h3>
          <p className="text-xs text-darkGray/70 leading-relaxed mb-6">
            相談の内容がまとまっていなくても大丈夫です。<br />
            日頃のモヤモヤから雑談まで、安心してご利用ください。
          </p>

          {/* 基本情報ミニグリッド */}
          <div className="w-full grid grid-cols-2 gap-3 mb-6">
            <div className="rounded-[20px] bg-[#F9F7F2]/90 border border-[#E6DFD3] p-4 flex flex-col items-center gap-1.5">
              <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-deepSage shadow-sm">
                <MapPin size={16} strokeWidth={1.6} />
              </div>
              <span className="text-[10px] uppercase tracking-widest text-sageGreen font-bold">
                Place
              </span>
              <span className="text-sm font-bold text-darkGray">ST室</span>
              <span className="text-[10px] text-darkGray/60 leading-tight">
                対面相談（1対1）
              </span>
            </div>

            <div className="rounded-[20px] bg-[#F9F7F2]/90 border border-[#E6DFD3] p-4 flex flex-col items-center gap-1.5">
              <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-deepSage shadow-sm">
                <Clock size={16} strokeWidth={1.6} />
              </div>
              <span className="text-[10px] uppercase tracking-widest text-sageGreen font-bold">
                Style
              </span>
              <span className="text-sm font-bold text-darkGray">完全予約制</span>
              <span className="text-[10px] text-darkGray/60 leading-tight">
                1枠30分・シフト対応
              </span>
            </div>
          </div>

          {/* 安心の3行メモ */}
          <div className="w-full rounded-[24px] bg-white/70 border border-sageGreen/15 p-5 mb-7 text-left">
            <p className="text-[11px] font-bold text-deepSage/80 tracking-wider mb-3.5 text-center">
              安心してご利用いただくために
            </p>
            <ul className="flex flex-col gap-3.5">
              {reassuranceItems.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full bg-sageGreen/15 text-deepSage flex items-center justify-center">
                      <Icon size={13} strokeWidth={2} />
                    </span>
                    <span className="text-xs text-darkGray/80 font-medium leading-relaxed">
                      {item.text}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* 予約モーダルを開くメインボタン */}
          <button
            type="button"
            onClick={onOpenBooking}
            className="w-full max-w-xs inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-deepSage text-white text-xs font-bold tracking-wider shadow-lg shadow-deepSage/25 hover:bg-[#4E6058] hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
          >
            <Calendar size={15} />
            <span>空き枠を見てみる</span>
            <ChevronRight size={14} className="opacity-80" />
          </button>

          <p className="text-[11px] text-darkGray/50 mt-3">
            ※ボタンを押すと予約前のご案内が表示されます
          </p>
        </div>
      </section>

      {/* ご利用の流れ（柔らかい破線カード） */}
      <section className="w-full rounded-[32px] border-2 border-dashed border-sageGreen/30 bg-white/40 backdrop-blur-sm p-7 relative">
        <div
          className="absolute inset-0 opacity-[0.04] rounded-[32px] overflow-hidden pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#5F736A 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <h3 className="text-lg font-serif italic text-deepSage">
              How to Reserve
            </h3>
            <div className="h-[1px] flex-grow bg-deepSage/10" />
          </div>

          <div className="flex flex-col gap-4">
            {steps.map((step) => (
              <div
                key={step.num}
                className="rounded-[20px] bg-[#F9F7F2]/85 border border-white/80 px-4 py-3.5 flex items-start gap-3.5 shadow-sm"
              >
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-sageGreen/15 text-deepSage font-serif italic font-bold text-sm flex items-center justify-center">
                  {step.num}
                </span>
                <div className="text-left">
                  <h4 className="text-xs font-bold text-deepSage tracking-wide mb-1">
                    {step.title}
                  </h4>
                  <p className="text-[11px] text-darkGray/70 leading-relaxed font-medium">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
