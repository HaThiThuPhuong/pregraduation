import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Heart } from 'lucide-react';
import { soundManager, BGM_TRACK_TITLE } from '../utils/audio';
import { BrandLogoMark } from './BrandLogo';
import { SectionId } from '../types';

interface HeaderNavProps {
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
}

const DESKTOP_TABS: { id: SectionId; label: string }[] = [
  { id: 'hero', label: 'THƯ MỜI' },
  { id: 'film', label: 'DẢI PHIM KỶ NIỆM' },
  { id: 'calendar', label: 'QUYỂN LỊCH 13/12' },
  { id: 'venue', label: 'ĐỊA ĐIỂM' },
  { id: 'note', label: 'LỜI BÀY TỎ' },
];

export const HeaderNav: React.FC<HeaderNavProps> = ({
  activeSection,
  onSelectSection,
}) => {
  const [isPlayingMusic, setIsPlayingMusic] = useState(() => soundManager.isPlaying());

  useEffect(() => {
    const unsubscribe = soundManager.subscribe((playing) => {
      setIsPlayingMusic(playing);
    });
    return () => {
      unsubscribe();
    };
  }, []);

  const toggleMusic = () => {
    soundManager.toggleBackgroundMusic((playing) => {
      setIsPlayingMusic(playing);
    });
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-rose-200/80 shadow-2xs">
      {/* Strict 3-zone top bar: Brand - Nav links - 1 Primary Action */}
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-[52px] sm:h-14 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
        {/* Zone 1: Brand wordmark */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 shrink-1 sm:shrink-0">
          <button
            type="button"
            onClick={() => onSelectSection('hero')}
            className="flex items-center gap-2 sm:gap-2.5 group min-w-0 text-left cursor-pointer py-0.5"
          >
            <BrandLogoMark size="sm" className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />
            <div className="flex flex-col justify-center min-w-0">
              <span className="text-[clamp(1.05rem,4.2vw,1.35rem)] leading-[1.35] py-0.5 pr-1 font-normal font-wavy tracking-wide bg-gradient-to-r from-rose-600 via-pink-600 to-rose-500 bg-clip-text text-transparent whitespace-nowrap">
                Graduation Party
              </span>
              <span className="text-[8px] sm:text-[9px] leading-tight font-bold uppercase tracking-[0.08em] sm:tracking-[0.14em] text-rose-500/90 whitespace-nowrap -mt-1 truncate">
                Thu Phương · 13.12.2026
              </span>
            </div>
          </button>
        </div>

        {/* Zone 2: Clean single-line text links (visible on tablet md+ and desktop) */}
        <nav className="hidden md:flex items-center gap-2.5 lg:gap-5 text-[10.5px] lg:text-xs font-bold tracking-wide uppercase text-stone-600">
          {DESKTOP_TABS.map((tab) => {
            const isActive = activeSection === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectSection(tab.id)}
                className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 ${
                  isActive
                    ? 'text-rose-600 border-rose-500 font-extrabold'
                    : 'border-transparent hover:text-rose-600'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Music helper */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Ambient BGM toggle */}
          <button
            type="button"
            onClick={toggleMusic}
            title={
              isPlayingMusic
                ? `Tắt nhạc: ${BGM_TRACK_TITLE}`
                : `Bật nhạc: ${BGM_TRACK_TITLE}`
            }
            className={`px-2 sm:px-2.5 py-1.5 rounded-xl text-xs font-medium flex items-center gap-1.5 border transition-all cursor-pointer ${
              isPlayingMusic
                ? 'bg-rose-50 border-rose-300 text-rose-700'
                : 'bg-stone-50 hover:bg-stone-100 border-stone-200 text-stone-600'
            }`}
          >
            {isPlayingMusic ? (
              <>
                <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-rose-600 animate-bounce shrink-0" />
                <span className="hidden xl:inline text-xs font-medium max-w-[200px] truncate">
                  {BGM_TRACK_TITLE}
                </span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-stone-400 shrink-0" />
                <span className="hidden xl:inline text-xs whitespace-nowrap">Nhạc: Tắt</span>
              </>
            )}
          </button>

          {/* Single Unified Primary Action: Xác nhận tham dự */}
          <button
            type="button"
            onClick={() => onSelectSection('rsvp')}
            className={`px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-bold text-white rounded-xl shadow-xs hover:shadow-sm transition-all whitespace-nowrap shrink-0 flex items-center gap-1 sm:gap-1.5 cursor-pointer uppercase tracking-wider ${
              activeSection === 'rsvp'
                ? 'bg-gradient-to-r from-rose-700 to-pink-700 ring-2 ring-rose-300'
                : 'bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600'
            }`}
          >
            <Heart className="w-3.5 h-3.5 fill-current shrink-0" />
            <span className="hidden min-[420px]:inline md:hidden lg:inline">XÁC NHẬN THAM DỰ</span>
            <span className="min-[420px]:hidden md:inline lg:hidden">XÁC NHẬN</span>
          </button>
        </div>
      </div>
    </header>
  );
};
