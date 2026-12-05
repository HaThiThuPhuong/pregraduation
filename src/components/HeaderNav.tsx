import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Heart } from 'lucide-react';
import { soundManager, BGM_TRACK_TITLE } from '../utils/audio';
import { BrandLogoMark } from './BrandLogo';

export const HeaderNav: React.FC = () => {
  const [isPlayingMusic, setIsPlayingMusic] = useState(() => soundManager.isPlaying());
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const unsubscribe = soundManager.subscribe((playing) => {
      setIsPlayingMusic(playing);
    });
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      unsubscribe();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleMusic = () => {
    soundManager.toggleBackgroundMusic((playing) => {
      setIsPlayingMusic(playing);
    });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 border-b ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md border-rose-200/80 shadow-xs'
          : 'bg-white/70 backdrop-blur-xs border-rose-100/60'
      }`}
    >
      {/* Strict 3-zone top bar: Brand - Nav links - 1 Primary Action */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 group"
          >
            <BrandLogoMark size="md" />
            <div className="flex flex-col leading-none">
              <span className="text-xl sm:text-2xl font-normal font-wavy tracking-wide bg-gradient-to-r from-rose-600 via-pink-600 to-rose-500 bg-clip-text text-transparent whitespace-nowrap">
                Graduation Party
              </span>
              <span className="text-[9px] sm:text-[9.5px] font-bold uppercase tracking-[0.14em] text-rose-500/90 whitespace-nowrap -mt-0.5">
                Thu Phương · 13.12.2026
              </span>
            </div>
          </a>
        </div>

        {/* Zone 2: Clean single-line text links */}
        <nav className="hidden lg:flex items-center gap-5 text-xs font-bold tracking-wide uppercase text-stone-600">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="hover:text-rose-600 transition-colors whitespace-nowrap shrink-0 text-rose-600 font-bold cursor-pointer"
          >
            THƯ MỜI
          </button>
          <button
            onClick={() => scrollToSection('film-strip')}
            className="hover:text-rose-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            DẢI PHIM KỶ NIỆM
          </button>
          <button
            onClick={() => scrollToSection('graduation-calendar')}
            className="hover:text-rose-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            QUYỂN LỊCH 13/12
          </button>
          <button
            onClick={() => scrollToSection('venue-details')}
            className="hover:text-rose-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            ĐỊA ĐIỂM
          </button>
          <button
            onClick={() => scrollToSection('heartfelt-note')}
            className="hover:text-rose-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            LỜI BÀY TỎ
          </button>
        </nav>

        {/* Zone 3: 1 Primary Action + Music helper */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {/* Ambient BGM toggle */}
          <button
            onClick={toggleMusic}
            title={
              isPlayingMusic
                ? `Tắt nhạc: ${BGM_TRACK_TITLE}`
                : `Bật nhạc: ${BGM_TRACK_TITLE}`
            }
            className={`px-2.5 py-2 rounded-xl text-xs font-medium flex items-center gap-1.5 border transition-all cursor-pointer ${
              isPlayingMusic
                ? 'bg-rose-50 border-rose-300 text-rose-700'
                : 'bg-stone-50 hover:bg-stone-100 border-stone-200 text-stone-600'
            }`}
          >
            {isPlayingMusic ? (
              <>
                <Volume2 className="w-4 h-4 text-rose-600 animate-bounce shrink-0" />
                <span className="hidden sm:inline text-xs font-medium max-w-[140px] xl:max-w-[235px] truncate">
                  {BGM_TRACK_TITLE}
                </span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-stone-400 shrink-0" />
                <span className="hidden sm:inline text-xs whitespace-nowrap">Nhạc: Tắt</span>
              </>
            )}
          </button>

          {/* Single Unified Primary Action: Xác nhận tham dự */}
          <a
            href="#rsvp-form"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('rsvp-form');
            }}
            className="px-3.5 sm:px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 rounded-xl shadow-xs hover:shadow-sm transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer uppercase tracking-wider"
          >
            <Heart className="w-3.5 h-3.5 fill-current" />
            <span>XÁC NHẬN THAM DỰ</span>
          </a>

        </div>
      </div>
    </header>
  );
};
