import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, Sparkles, Navigation, Heart, Share2, Check } from 'lucide-react';
import { PartyInfo, SectionId } from '../types';
import { fireCelebrationConfetti } from '../utils/confetti';
import { BunniesHuggingTitle, CatHuggingTitle } from './TitleCharacters';

interface HeroSectionProps {
  partyInfo: PartyInfo;
  onScrollToRsvp: () => void;
  onNavigateSection?: (section: SectionId) => void;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  partyInfo,
  onScrollToRsvp,
  onNavigateSection,
}) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPast: false,
  });

  useEffect(() => {
    const updateCountdown = () => {
      const target = new Date(partyInfo.targetDateIso).getTime();
      const now = new Date().getTime();
      const diff = target - now;

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true });
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds, isPast: false });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [partyInfo.targetDateIso]);

  const handleShare = async () => {
    fireCelebrationConfetti();
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const createGoogleCalendarUrl = () => {
    const title = encodeURIComponent(`Lễ Tốt Nghiệp - ${partyInfo.graduateName}`);
    const details = encodeURIComponent(
      `Graduation Party của ${partyInfo.graduateName}!\n"${partyInfo.quote}"\nThời gian tổ chức: ${partyInfo.timeStr}\nLịch trình dự kiến: ${partyInfo.ceremonyTimeStr || '15:10 - 16:40: Trao bằng tốt nghiệp'}\nĐịa điểm: ${partyInfo.venueName}, ${partyInfo.venueAddress}`
    );
    const location = encodeURIComponent(`${partyInfo.venueName}, ${partyInfo.venueAddress}`);
    const dates = '20261213T050000Z/20261213T100000Z';
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}&dates=${dates}`;
  };

  return (
    <section
      id="hero"
      className="relative pt-4 pb-6 sm:pt-6 sm:pb-8 lg:min-h-[min(calc(100dvh-3.5rem),660px)] lg:flex lg:flex-col lg:justify-center scroll-mt-16"
    >
      {/* Background soft pink gradient aura */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-full">
          <div className="absolute top-2 left-10 w-64 h-64 bg-rose-200/35 rounded-full blur-3xl" />
          <div className="absolute top-8 right-10 w-72 h-72 bg-pink-300/25 rounded-full blur-3xl" />
        </div>
      </div>

      <div className="w-full max-w-5xl mx-auto px-3 sm:px-6">
        {/* 1. COMPACT TOP TITLE BANNER */}
        <div className="text-center mx-auto mb-2 sm:mb-4">
          <p className="text-[10px] sm:text-xs font-bold tracking-[0.14em] uppercase text-rose-600 mb-2 sm:mb-3">
            🌸 Thư Mời Lễ Tốt Nghiệp · {partyInfo.classYear} 🎓
          </p>

          <div className="relative inline-flex items-center justify-center max-w-full">
            <div className="absolute -left-[clamp(0.5rem,2vw,2rem)] -top-[clamp(1rem,2.8vw,2.1rem)] z-20 pointer-events-none select-none">
              <BunniesHuggingTitle sizeClassName="w-[clamp(3.25rem,9.5vw,6.25rem)] h-[clamp(3.25rem,9.5vw,6.25rem)]" />
            </div>

            <h1 className="font-wavy text-[clamp(2rem,6.2vw,4.35rem)] font-normal tracking-wide px-[clamp(1.25rem,4vw,2.5rem)] py-1 leading-[1.3] select-none relative z-10 whitespace-nowrap">
              <span className="inline-block py-1 px-2 bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 bg-clip-text text-transparent drop-shadow-2xs">
                Graduation Party
              </span>
            </h1>

            <div className="absolute -right-[clamp(0.5rem,2vw,2rem)] -top-[clamp(1rem,2.8vw,2.1rem)] z-20 pointer-events-none select-none">
              <CatHuggingTitle sizeClassName="w-[clamp(3.25rem,9.5vw,6.25rem)] h-[clamp(3.25rem,9.5vw,6.25rem)]" />
            </div>
          </div>

          <p className="text-stone-600 text-[11px] sm:text-xs font-medium -mt-1 truncate">
            Tân Cử Nhân:{' '}
            <strong className="text-rose-700 font-bold tracking-wider [word-spacing:0.25rem]">
              {partyInfo.graduateName}
            </strong>{' '}
            · {partyInfo.schoolName}
          </p>
        </div>

        {/* 2. COMPACT SINGLE-SCREEN LAYOUT */}
        <div className="grid grid-cols-12 gap-3 sm:gap-5 lg:gap-8 items-center">
          {/* LEFT: 2-Layer Polaroid Cutout Avatar (5 cols on mobile, 4 cols on md+) */}
          <div className="col-span-5 md:col-span-4 flex flex-col items-center pt-[clamp(2.25rem,8vw,4rem)] md:pt-[clamp(2.75rem,5.5vw,4rem)]">
            <div className="relative w-full max-w-[160px] sm:max-w-[220px] md:max-w-[250px] group">
              <div className="hidden sm:flex absolute -top-2.5 -left-3 z-10 w-18 h-5 washi-tape-pink rounded-xs -rotate-12 items-center justify-center">
                <span className="text-[8.5px] font-black text-rose-800 tracking-widest uppercase">
                  GRAD 2026
                </span>
              </div>
              <div className="hidden sm:flex absolute -top-2.5 -right-3 z-10 w-18 h-5 washi-tape-cream rounded-xs rotate-12 items-center justify-center">
                <span className="text-[8.5px] font-black text-amber-800 tracking-widest uppercase">
                  MEMORIES ✨
                </span>
              </div>

              <div className="p-2 sm:p-3 bg-white rounded-xl sm:rounded-2xl pasted-photo-shadow transform -rotate-2 group-hover:rotate-0 transition-transform duration-500 border border-stone-100 relative overflow-visible">
                <div className="relative aspect-3/4 overflow-visible">
                  <div className="absolute inset-0 rounded-lg sm:rounded-xl overflow-hidden bg-gradient-to-b from-rose-200 via-pink-100 to-rose-50 shadow-inner">
                    <img
                      src={partyInfo.avatarUrl || '/images/avatar.jpg'}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-rose-400/10 via-transparent to-white/15 pointer-events-none" />
                  </div>

                  {/* Proportional Layer-2 Cutout */}
                  <div className="absolute inset-x-[-14%] -top-[42%] bottom-0 overflow-hidden rounded-b-lg sm:rounded-b-xl z-20 pointer-events-none flex items-end justify-center">
                    <img
                      src={partyInfo.avatarCutoutUrl || '/images/avatar-cutout.png'}
                      alt={`Ảnh tốt nghiệp của ${partyInfo.graduateName}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain object-bottom drop-shadow-[0_10px_18px_rgba(159,18,57,0.26)] group-hover:scale-[1.03] transition-transform duration-700 origin-bottom"
                    />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 h-16 sm:h-20 rounded-b-lg sm:rounded-b-xl bg-gradient-to-t from-stone-950/70 via-stone-950/25 to-transparent pointer-events-none z-[25]" />

                  <div className="absolute bottom-1.5 sm:bottom-2.5 left-2 right-2 text-white text-left z-30">
                    <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-rose-500/90 text-[8.5px] font-bold uppercase tracking-wider">
                      Tân Cử Nhân 🎓
                    </span>
                    <p className="text-[clamp(11px,2.8vw,16px)] font-bold font-serif-display leading-tight drop-shadow-xs truncate">
                      {partyInfo.graduateName}
                    </p>
                  </div>
                </div>

                <div className="pt-1.5 sm:pt-2 px-0.5 flex items-center justify-between gap-1 text-stone-600">
                  <span className="font-handwriting text-[clamp(13px,3.2vw,18px)] text-rose-600 font-bold truncate">
                    Thanh xuân rực rỡ 🌸
                  </span>
                  <span className="hidden sm:inline text-[10px] font-mono text-stone-400 font-semibold shrink-0">
                    #13.12
                  </span>
                </div>
              </div>
            </div>

            {/* Photobooth & Dress code compact tags under Polaroid on md+ */}
            <div className="hidden md:grid grid-cols-2 gap-1.5 w-full max-w-[250px] mt-2 text-center">
              <div className="py-1.5 px-1.5 rounded-lg bg-white/95 border border-rose-200/80 text-[10px] font-semibold text-rose-700 leading-tight">
                📸 Photobooth
              </div>
              <div className="py-1.5 px-1.5 rounded-lg bg-pink-50/90 border border-rose-200/80 text-[10px] font-semibold text-rose-700 leading-tight">
                👗 Pastel nhẹ
              </div>
            </div>
          </div>

          {/* RIGHT TOP ON MOBILE / FULL RIGHT COLUMN ON DESKTOP */}
          <div className="col-span-7 md:col-span-8 space-y-2 sm:space-y-3 text-left">
            {/* Time & Venue Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
              <button
                type="button"
                onClick={() => onNavigateSection?.('calendar')}
                className="flex items-start gap-2 sm:gap-2.5 p-2 sm:p-3 rounded-xl sm:rounded-2xl bg-white/85 hover:bg-rose-50/80 border border-rose-200/80 shadow-2xs text-left transition-colors cursor-pointer"
              >
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-rose-500 text-white flex items-center justify-center shrink-0">
                  <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-[9px] sm:text-[10px] font-bold text-rose-600 uppercase tracking-wider block">
                    Thời Gian · 13/12/2026
                  </span>
                  <p className="text-[11px] sm:text-sm font-extrabold text-stone-900 leading-snug truncate">
                    {partyInfo.timeStr.replace(/\s*\(Đón khách.*?\)/gi, '').trim()}
                  </p>
                  <p className="text-[10px] sm:text-[11px] text-rose-700 font-semibold truncate">
                    🎓 {partyInfo.ceremonyTimeStr || '15:10 - 16:40: Trao bằng'}
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onNavigateSection?.('venue')}
                className="flex items-start gap-2 sm:gap-2.5 p-2 sm:p-3 rounded-xl sm:rounded-2xl bg-white/85 hover:bg-rose-50/80 border border-pink-200/80 shadow-2xs text-left transition-colors cursor-pointer"
              >
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-pink-500 text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-[9px] sm:text-[10px] font-bold text-pink-600 uppercase tracking-wider block">
                    Địa Điểm Tổ Chức
                  </span>
                  <p className="text-[11px] sm:text-sm font-extrabold text-stone-900 leading-snug line-clamp-1">
                    {partyInfo.venueName}
                  </p>
                  <p className="text-[10px] sm:text-[11px] text-stone-600 font-medium truncate">
                    📍 {partyInfo.venueAddress}
                  </p>
                </div>
              </button>
            </div>

            {/* Love Note Quote (desktop & tablet inline; mobile right below or compact) */}
            <div className="hidden md:block py-1.5 pl-3.5 border-l-4 border-rose-400">
              <p className="font-handwriting text-2xl lg:text-[1.75rem] font-bold text-rose-700 leading-snug">
                &ldquo;{partyInfo.quote}&rdquo;
              </p>
              <p className="text-[11px] text-stone-500 font-medium">
                Sự có mặt của bạn chính là món quà ấm áp nhất trong ngày mình nhận bằng ✨
              </p>
            </div>

            {/* Compact mobile Dresscode/Quote summary */}
            <div className="md:hidden p-2 rounded-xl bg-white/80 border border-rose-200/70 text-[10.5px] text-rose-700 font-semibold leading-snug">
              💌 &ldquo;{partyInfo.quote}&rdquo; · 👗 Dress code: Pastel ✨
            </div>

            {/* Desktop Countdown & Actions inside right column */}
            <div className="hidden md:block space-y-2.5">
              <div className="p-2.5 sm:p-3 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 text-white shadow-xs">
                <div className="flex items-center justify-between mb-1.5 text-[11px] font-semibold">
                  <span className="flex items-center gap-1.5 uppercase font-bold tracking-wider">
                    <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin" />
                    <span>Đếm ngược giờ chung vui</span>
                  </span>
                  <span className="text-rose-100 font-mono text-[10px]">
                    {timeLeft.isPast ? 'Đang diễn ra 🎉' : 'Hẹn gặp bạn 💕'}
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-2 text-center">
                  {[
                    { val: timeLeft.days, label: 'Ngày' },
                    { val: timeLeft.hours, label: 'Giờ' },
                    { val: timeLeft.minutes, label: 'Phút' },
                    { val: timeLeft.seconds, label: 'Giây' },
                  ].map((item) => (
                    <div key={item.label} className="bg-white/20 rounded-xl py-1 px-1 backdrop-blur-xs">
                      <div className="text-lg sm:text-xl font-black font-mono tabular-nums leading-none">
                        {String(item.val).padStart(2, '0')}
                      </div>
                      <div className="text-[9px] text-rose-100 font-semibold uppercase mt-0.5">
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={onScrollToRsvp}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-rose-600 via-pink-600 to-rose-500 hover:from-rose-700 hover:to-pink-700 text-white font-bold text-xs sm:text-sm shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
                >
                  <Heart className="w-4 h-4 fill-current animate-pulse" />
                  <span>XÁC NHẬN THAM DỰ NGAY</span>
                </button>

                <div className="grid grid-cols-12 gap-2">
                  <a
                    href={partyInfo.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="col-span-5 py-2 px-2.5 rounded-xl bg-white hover:bg-rose-50 border border-rose-300 text-rose-700 font-bold text-[11px] flex items-center justify-center gap-1.5 shadow-2xs uppercase"
                  >
                    <Navigation className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                    <span className="truncate">Chỉ đường Maps 🚗</span>
                  </a>
                  <a
                    href={createGoogleCalendarUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="col-span-4 py-2 px-2.5 rounded-xl bg-white hover:bg-rose-50 border border-rose-200 text-stone-700 hover:text-rose-700 font-bold text-[11px] flex items-center justify-center gap-1.5 shadow-2xs uppercase"
                  >
                    <Calendar className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                    <span className="truncate">Lưu vào Lịch 📅</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleShare}
                    className="col-span-3 py-2 px-2 rounded-xl bg-white hover:bg-rose-50 border border-stone-200 text-stone-700 hover:text-rose-700 font-bold text-[11px] flex items-center justify-center gap-1 shadow-2xs cursor-pointer uppercase"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="text-emerald-700 truncate">Đã chép</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-3.5 h-3.5 text-stone-500 shrink-0" />
                        <span className="truncate">Chia sẻ</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* MOBILE FULL-WIDTH COUNTDOWN + ACTIONS (fits right below the compact 2-col top row!) */}
          <div className="col-span-12 md:hidden space-y-2 mt-1">
            <div className="p-2.5 rounded-xl bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 text-white shadow-xs">
              <div className="grid grid-cols-4 gap-1.5 text-center">
                {[
                  { val: timeLeft.days, label: 'Ngày' },
                  { val: timeLeft.hours, label: 'Giờ' },
                  { val: timeLeft.minutes, label: 'Phút' },
                  { val: timeLeft.seconds, label: 'Giây' },
                ].map((item) => (
                  <div key={item.label} className="bg-white/20 rounded-lg py-1 px-1">
                    <div className="text-base font-black font-mono tabular-nums leading-none">
                      {String(item.val).padStart(2, '0')}
                    </div>
                    <div className="text-[8.5px] text-rose-100 font-semibold uppercase mt-0.5">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-12 gap-1.5">
              <button
                type="button"
                onClick={onScrollToRsvp}
                className="col-span-12 py-2.5 px-3 rounded-xl bg-gradient-to-r from-rose-600 via-pink-600 to-rose-500 text-white font-bold text-xs shadow-sm flex items-center justify-center gap-1.5 cursor-pointer uppercase tracking-wider"
              >
                <Heart className="w-3.5 h-3.5 fill-current" />
                <span>XÁC NHẬN THAM DỰ NGAY</span>
              </button>
              <a
                href={partyInfo.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-5 py-2 px-2 rounded-xl bg-white border border-rose-300 text-rose-700 font-bold text-[10.5px] flex items-center justify-center gap-1 uppercase"
              >
                <Navigation className="w-3 h-3 shrink-0" />
                <span className="truncate">Maps 🚗</span>
              </a>
              <a
                href={createGoogleCalendarUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-4 py-2 px-2 rounded-xl bg-white border border-rose-200 text-stone-700 font-bold text-[10.5px] flex items-center justify-center gap-1 uppercase"
              >
                <Calendar className="w-3 h-3 text-rose-500 shrink-0" />
                <span className="truncate">Lưu lịch 📅</span>
              </a>
              <button
                type="button"
                onClick={handleShare}
                className="col-span-3 py-2 px-2 rounded-xl bg-white border border-stone-200 text-stone-700 font-bold text-[10.5px] flex items-center justify-center gap-1 uppercase cursor-pointer"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                    <span className="text-emerald-700 truncate">Chép</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3 h-3 shrink-0" />
                    <span className="truncate">Chia sẻ</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
