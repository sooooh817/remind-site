import React, { useState } from 'react';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Concept } from './components/Concept';
import { Profile } from './components/Profile';
import { Access } from './components/Access';
import { Footer } from './components/Footer';
import { BackgroundElements } from './components/BackgroundElements';
import { Breath } from './components/Breath';
import { ReservationSection } from './components/ReservationSection';
import { BookingModal } from './components/BookingModal';
import { FloatingBookingButton } from './components/FloatingBookingButton';

export default function App() {
  // タブの状態管理 ('home' | 'relax' | 'reserve')
  const [activeTab, setActiveTab] = useState<'home' | 'relax' | 'reserve'>('home');
  // 予約前モーダルの開閉状態
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const openBookingModal = () => setIsBookingModalOpen(true);
  const closeBookingModal = () => setIsBookingModalOpen(false);

  const handleTabChange = (tab: 'home' | 'relax' | 'reserve') => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ナビゲーション設定
  const homeTabs = [
    { id: 'about', label: 'About' },
    { id: 'profile', label: 'Profile' },
    { id: 'location', label: 'Access' },
    { id: 'reserve', label: 'Reserve' },
  ];

  return (
    // min-h-screen ensures full height. 
    // bg-transparent allows fixed background to show through.
    // overflow-x-hidden acts as a safeguard.
    <div className="relative min-h-screen w-full overflow-x-hidden font-sans text-darkGray selection:bg-sageGreen selection:text-white pb-20">
      
      {/* Decorative Background (Fixed at lowest z-index) */}
      <BackgroundElements />

      {/* Noise Texture Overlay (Fixed over background, under content) */}
      <div className="fixed inset-0 pointer-events-none z-[-40] bg-noise opacity-[0.03]"></div>

      {/* Main Content Container (Relative z-10 to sit above background) */}
      <main className="relative z-10 max-w-lg mx-auto min-h-screen flex flex-col w-full">
        {/* Header with Top-Right Switcher */}
        <Header activeTab={activeTab} setActiveTab={handleTabChange} />
        
        {/* Scroll Navigation (Home tab only) */}
        {activeTab === 'home' && <Navigation tabs={homeTabs} />}
        
        <div className="flex flex-col gap-20 px-8 py-8 min-h-[80vh]">
          
          {/* === HOME TAB CONTENT === */}
          {activeTab === 'home' && (
            <div className="flex flex-col gap-20 animate-fade-in-up">
              <Hero />
              
              <div id="about" className="scroll-mt-32">
                <Concept />
              </div>
              
              <div id="profile" className="scroll-mt-32">
                <Profile />
              </div>
              
              <div id="location" className="scroll-mt-32">
                <Access />
              </div>

              {/* Reservation Section at the bottom */}
              <div id="reserve" className="scroll-mt-32">
                 <ReservationSection variant="section" onOpenBooking={openBookingModal} />
              </div>
            </div>
          )}

          {/* === RELAX ROOM CONTENT === */}
          {activeTab === 'relax' && (
            <div className="animate-fade-in-up flex flex-col gap-10">
              <div className="text-center mt-4">
                <h2 className="text-3xl font-serif italic text-deepSage mb-3">Relax Room</h2>
                <p className="text-xs text-darkGray/60 font-medium tracking-wide leading-relaxed">
                  心と体を解きほぐす、<br/>オフの時間。
                </p>
              </div>

              {/* Breathing Tool + 予約誘導マイクロCTA */}
              <div id="breath" className="scroll-mt-32">
                <Breath onOpenBooking={openBookingModal} />
              </div>
            </div>
          )}

          {/* === RESERVE TAB CONTENT === */}
          {activeTab === 'reserve' && (
             <ReservationSection variant="page" onOpenBooking={openBookingModal} />
          )}

        </div>

        <Footer />
      </main>

      {/* 常設の予約フローティングCTAボタン */}
      <FloatingBookingButton onClick={openBookingModal} />

      {/* 予約前モーダル */}
      <BookingModal isOpen={isBookingModalOpen} onClose={closeBookingModal} />
    </div>
  );
}