import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, Sparkles, Navigation, Heart, Share2, Check } from 'lucide-react';
import { PartyInfo } from '../types';
import { fireCelebrationConfetti } from '../utils/confetti';
import { BunniesHuggingTitle, CatHuggingTitle } from './TitleCharacters';

interface HeroSectionProps {
  partyInfo: PartyInfo;
  onScrollToRsvp: () => void;
  onScrollToGifts?: () => void;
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
}) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPast: false,
  });

  // Calculate live countdown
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

  // Handle share / copy link
  const handleShare = async () => {
    fireCelebrationConfetti();
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  // Google Calendar Link generator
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
    <section id="hero" className="relative overflow-hidden pt-3 pb-8 sm:py-10">
      {/* Background soft pink gradient aura directly on page */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-full pointer-events-none -z-10">
        <div className="absolute top-4 left-12 w-80 h-80 bg-rose-200/40 rounded-full blur-3xl" />
        <div className="absolute top-12 right-12 w-96 h-96 bg-pink-300/30 rounded-full blur-3xl" />
        <div className="absolute bottom-6 left-1/3 w-72 h-72 bg-amber-100/40 rounded-full blur-2xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* =========================================================================
            1. ĐẨY CHỮ "GRADUATION PARTY" LÊN TRÊN CÙNG, Ở GIỮA TRANG
               - Chữ nét thanh, uyển chuyển (Dancing Script calligraphy)
               - Bên cạnh là 2 con thỏ (trái) và con mèo (phải) bám vào chữ!
            ========================================================================= */}
        <div className="text-center mx-auto mb-6 sm:mb-8 pt-1">
          {/* Badge nhỏ xinh xắn */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 border border-rose-200/80 shadow-2xs text-rose-700 text-xs font-semibold backdrop-blur-xs mb-2">
            <span className="text-sm">🌸</span>
            <span>THƯ MỜI LỄ TỐT NGHIỆP TRỌNG THỂ</span>
            <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
            <span className="text-rose-800 font-bold">{partyInfo.classYear}</span>
            <span className="text-sm">🎓</span>
          </div>

          {/* CHỮ GRADUATION PARTY NÉT THANH VỚI THỎ VÀ MÈO BÁM TRỰC TIẾP VÀO CHỮ */}
          <div className="relative inline-flex items-center justify-center my-3 sm:my-5">
            {/* 2 Con thỏ to, bám trực tiếp đè móng lên chữ 'Graduation' bên trái */}
            <div className="absolute -left-6 sm:-left-12 md:-left-14 -top-12 sm:-top-18 md:-top-22 z-20 pointer-events-none select-none">
              <BunniesHuggingTitle />
            </div>

            {/* Chữ Graduation Party phông uốn lượn mềm mại uyển chuyển */}
            <h1 className="font-wavy text-6xl sm:text-8xl md:text-9xl font-normal tracking-wide px-4 sm:px-8 py-2 leading-none select-none relative z-10">
              <span className="bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 bg-clip-text text-transparent drop-shadow-2xs">
                Graduation Party
              </span>
            </h1>

            {/* Con mèo to, bám trực tiếp đè móng lên chữ 'Party' bên phải */}
            <div className="absolute -right-6 sm:-right-12 md:-right-14 -top-12 sm:-top-18 md:-top-22 z-20 pointer-events-none select-none">
              <CatHuggingTitle />
            </div>
          </div>

          {/* Dòng giới thiệu tân cử nhân in thanh thoát bên dưới tiêu đề */}
          <p className="text-stone-600 text-xs sm:text-sm font-medium mt-1">
            Tân Cử Nhân: <strong className="text-rose-700 font-bold tracking-wider [word-spacing:0.45rem]">{partyInfo.graduateName}</strong> · {partyInfo.schoolName}
          </p>
        </div>

        {/* =========================================================================
            2. PHẦN BÊN DƯỚI CHIA LÀM 2 BÊN IN TRỰC TIẾP TRÊN TRANG (KHÔNG KHUNG HỘP):
            - BÊN TRÁI: ẢNH KIỂU DÁN POLAROID (WASHI TAPE & SHADOW)
            - BÊN PHẢI: LỜI NHẮN, THỜI GIAN, ĐỊA ĐIỂM, ĐẾM NGƯỢC, NÚT HÀNH ĐỘNG
            ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* BÊN TRÁI (md:col-span-5): CẢNH VẪN NHỎ & VỪA KHUNG POLAROID, CHỈ CẮT NỀN NGƯỜI PHÓNG TO ĐÈ LÊN */}
          <div className="md:col-span-5 flex justify-center pt-24 sm:pt-28">
            <div className="relative w-full max-w-[310px] sm:max-w-[330px] group">
              
              {/* Băng dính Washi Tape DÁN GÓC TRÊN BÊN TRÁI */}
              <div className="absolute -top-3.5 -left-4 z-10 w-24 h-7 washi-tape-pink rounded-xs -rotate-12 flex items-center justify-center">
                <span className="text-[10px] font-black text-rose-800 tracking-widest uppercase">
                  GRAD 2026
                </span>
              </div>

              {/* Băng dính Washi Tape DÁN GÓC TRÊN BÊN PHẢI */}
              <div className="absolute -top-3.5 -right-4 z-10 w-24 h-7 washi-tape-cream rounded-xs rotate-12 flex items-center justify-center">
                <span className="text-[10px] font-black text-amber-800 tracking-widest uppercase">
                  MEMORIES ✨
                </span>
              </div>

              {/* TẤM ẢNH POLAROID (overflow-visible để người tách nền trồi to ra khỏi khung) */}
              <div className="p-3.5 sm:p-4 bg-white rounded-2xl pasted-photo-shadow transform -rotate-2 group-hover:rotate-0 transition-transform duration-500 border border-stone-100 relative overflow-visible">
                
                {/* Vùng khung ảnh tỷ lệ 3:4 */}
                <div className="relative aspect-3/4 overflow-visible">
                  {/* LỚP 1 (Ở DƯỚI TRONG KHUNG): Ảnh gốc giữ nguyên cảnh nhỏ & vừa vặn gọn trong khung Polaroid */}
                  <div className="absolute inset-0 rounded-xl overflow-hidden bg-gradient-to-b from-rose-200 via-pink-100 to-rose-50 shadow-inner">
                    <img
                      src={partyInfo.avatarUrl || '/images/avatar.jpg'}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-rose-400/10 via-transparent to-white/15 pointer-events-none" />
                  </div>

                  {/* Hoa 6 cánh trang trí mềm mại giống ảnh mẫu */}
                  <svg
                    viewBox="0 0 40 40"
                    className="absolute top-6 right-3 w-8 h-8 z-[25] text-pink-200/90 drop-shadow-xs pointer-events-none"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <g transform="translate(20,20)">
                      {[0, 60, 120, 180, 240, 300].map((deg) => (
                        <ellipse key={deg} cx="0" cy="-10" rx="3.2" ry="7.5" transform={`rotate(${deg})`} />
                      ))}
                    </g>
                  </svg>

                  {/* LỚP 2 (AI TÁCH NỀN CHỈ LẤY NGƯỜI, PHÓNG TO ĐÈ LÊN TRÊN KHUNG): Vượt lên trên & hai bên, cắt gọn ở mép dưới */}
                  <div className="absolute inset-x-[-18%] -top-52 sm:-top-60 bottom-0 overflow-hidden rounded-b-xl z-20 pointer-events-none flex items-end justify-center">
                    <img
                      src={partyInfo.avatarCutoutUrl || '/images/avatar-cutout.png'}
                      alt={`Ảnh tốt nghiệp của ${partyInfo.graduateName}`}
                      referrerPolicy="no-referrer"
                      className="w-[96%] max-h-[525px] sm:max-h-[565px] object-contain object-bottom drop-shadow-[0_12px_24px_rgba(159,18,57,0.26)] group-hover:scale-[1.03] transition-transform duration-700 origin-bottom"
                    />
                  </div>

                  {/* Lớp phủ chuyển sắc ở đáy ảnh để chữ thông tin nổi bật */}
                  <div className="absolute inset-x-0 bottom-0 h-24 rounded-b-xl bg-gradient-to-t from-stone-950/65 via-stone-950/25 to-transparent pointer-events-none z-[25]" />

                  {/* Huy hiệu cử nhân & thông tin giữ nguyên ở mép dưới ảnh */}
                  <div className="absolute bottom-3 left-3 right-3 text-white text-left z-30">
                    <span className="px-2.5 py-0.5 rounded-full bg-rose-500/90 backdrop-blur-xs text-[10px] font-bold uppercase tracking-wider shadow-xs">
                      Tân Cử Nhân 🎓
                    </span>
                    <p className="text-xl font-bold font-serif-display mt-0.5 leading-snug drop-shadow-xs tracking-wider [word-spacing:0.45rem]">
                      {partyInfo.graduateName}
                    </p>
                    <p className="text-[11px] text-rose-100">
                      {partyInfo.schoolName}
                    </p>
                  </div>
                </div>

                {/* Hoa 6 cánh góc dưới trái của khung Polaroid */}
                <svg
                  viewBox="0 0 40 40"
                  className="absolute bottom-11 left-1 w-9 h-9 z-30 text-pink-200 drop-shadow-xs pointer-events-none"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <g transform="translate(20,20)">
                    {[0, 60, 120, 180, 240, 300].map((deg) => (
                      <ellipse key={deg} cx="0" cy="-10" rx="3.2" ry="7.5" transform={`rotate(${deg})`} />
                    ))}
                  </g>
                </svg>

                {/* Phần lề dưới của ảnh Polaroid với chữ viết tay: "Thanh xuân rực rỡ nhất 🌸" */}
                <div className="pt-3 pb-0.5 px-1.5 flex items-center justify-between text-stone-600">
                  <span className="font-handwriting text-2xl text-rose-600 font-bold tracking-wide">
                    Thanh xuân rực rỡ nhất 🌸
                  </span>
                  <span className="text-[11px] font-mono text-stone-400 font-semibold">
                    #13.12.2026
                  </span>
                </div>

                {/* Sticker trái tim 3D dán đè ở mép dưới */}
                <div className="absolute -bottom-3 -right-3 z-30 w-11 h-11 bg-gradient-to-tr from-pink-500 to-rose-400 rounded-full shadow-lg flex items-center justify-center text-white text-lg animate-bounce border-2 border-white">
                  💖
                </div>
              </div>

              {/* Dòng ghi chú bên dưới tấm ảnh: Ghé photobooth & Dress code CÙNG 1 DÒNG, 2 BOX KHÁC NHAU */}
              <div className="mt-3.5 w-full grid grid-cols-2 gap-2 text-center">
                {/* Box 1: Ghé photobooth */}
                <div className="p-2 sm:py-2.5 sm:px-2.5 rounded-xl bg-white/95 border border-rose-200/90 shadow-2xs flex items-center justify-center gap-1.5 text-[11px] sm:text-xs font-semibold text-rose-700">
                  <span className="text-sm shrink-0">📸</span>
                  <span className="leading-tight">Ghé photobooth check-in cùng Phương nhé!</span>
                </div>

                {/* Box 2: Dress code */}
                <div className="p-2 sm:py-2.5 sm:px-2.5 rounded-xl bg-gradient-to-r from-pink-50 to-rose-50/90 border border-rose-200/90 shadow-2xs flex items-center justify-center gap-1.5 text-[11px] sm:text-xs font-semibold text-rose-700">
                  <span className="text-sm shrink-0">👗</span>
                  <span className="leading-tight"><strong>Dress code:</strong> Pastel nhẹ nhàng ✨</span>
                </div>
              </div>
            </div>
          </div>

          {/* BÊN PHẢI (md:col-span-7): CÁC DÒNG CHỮ IN TRỰC TIẾP TRÊN TRANG */}
          <div className="md:col-span-7 space-y-4 text-left">
            
            {/* 1. DÒNG THỜI GIAN & ĐỊA ĐIỂM (2 BOXES LÊN TRÊN) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              
              {/* Box 1: Thời gian tổ chức */}
              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/80 backdrop-blur-xs border border-rose-200/80 shadow-2xs">
                <div className="w-9 h-9 rounded-xl bg-rose-500 text-white flex items-center justify-center shrink-0 shadow-2xs">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1 flex flex-col justify-between h-full">
                  <div>
                    <span className="text-[10px] font-bold text-rose-600 uppercase tracking-wider block">
                      Thời Gian Tổ Chức
                    </span>
                    <p className="text-xs sm:text-sm font-extrabold text-stone-900 mt-0.5">
                      {partyInfo.timeStr.replace(/\s*\(Đón khách.*?\)/gi, '').trim()}
                    </p>
                    <p className="text-[11px] sm:text-xs text-stone-600 font-medium mt-1 flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-rose-500 shrink-0" />
                      <span>{partyInfo.dateStr}</span>
                    </p>
                  </div>
                  <div className="mt-2 pt-1.5 border-t border-rose-100/90 text-[10.5px] leading-snug text-rose-700 font-semibold">
                    🎓 Lịch trình dự kiến: <span className="font-bold">{partyInfo.ceremonyTimeStr || '15:10 - 16:40: Trao bằng tốt nghiệp'}</span>
                  </div>
                </div>
              </div>

              {/* Box 2: Địa điểm chào đón (link trực tiếp vào cả box địa điểm) */}
              <a
                href={partyInfo.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Ấn vào để Google Maps tự chỉ đường"
                className="group flex items-start gap-3 p-3.5 rounded-2xl bg-white/80 hover:bg-rose-50/90 backdrop-blur-xs border border-pink-200/80 hover:border-rose-300 shadow-2xs transition-all cursor-pointer"
              >
                <div className="w-9 h-9 rounded-xl bg-pink-500 group-hover:bg-rose-600 text-white flex items-center justify-center shrink-0 shadow-2xs transition-colors">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1 flex flex-col justify-between h-full">
                  <div>
                    <span className="text-[10px] font-bold text-pink-600 uppercase tracking-wider block">
                      Địa Điểm Chào Đón
                    </span>
                    <p className="text-xs sm:text-sm font-extrabold text-stone-900 group-hover:text-rose-600 transition-colors mt-0.5 leading-snug">
                      {partyInfo.venueName}
                    </p>
                    <p className="text-[11px] sm:text-xs text-stone-600 font-medium leading-snug mt-1">
                      {partyInfo.venueAddress}
                    </p>
                  </div>
                  <div className="mt-2 pt-1.5 border-t border-pink-100/90 text-[10.5px] leading-snug text-pink-700 group-hover:text-rose-600 font-semibold flex items-center gap-1 transition-colors">
                    <span>🚗 Nhấn để xem bản đồ &amp; chỉ đường</span>
                  </div>
                </div>
              </a>

            </div>

            {/* 2. LỜI NHẮN GỬI YÊU THƯƠNG (XUỐNG DƯỚI THỜI GIAN & ĐỊA ĐIỂM) */}
            <div className="relative py-2 pl-4 border-l-4 border-rose-400 my-1">
              <div className="flex items-center gap-1.5 text-rose-600 text-xs font-bold uppercase tracking-wider mb-0.5">
                <span>💌</span>
                <span>LỜI NHẮN GỬI YÊU THƯƠNG</span>
              </div>
              <p className="font-handwriting text-2xl sm:text-3xl lg:text-4xl font-bold text-rose-700 leading-relaxed tracking-wide">
                &ldquo;{partyInfo.quote}&rdquo;
              </p>
              <p className="text-xs text-stone-500 font-medium mt-1">
                Sự có mặt của bạn chính là món quà ấm áp và ý nghĩa nhất trong ngày mình nhận bằng! ✨
              </p>
            </div>

            {/* BỘ ĐẾM NGƯỢC GIỜ CHUNG VUI IN TRỰC TIẾP TRÊN TRANG */}
            <div className="p-3.5 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 text-white shadow-xs">
              <div className="flex items-center justify-between mb-2 text-xs font-semibold">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin" />
                  <span className="uppercase font-bold tracking-wider">ĐẾM NGƯỢC GIỜ CHUNG VUI CÙNG MÌNH:</span>
                </span>
                <span className="text-rose-100 font-mono text-[10px]">
                  {timeLeft.isPast ? 'Đang diễn ra 🎉' : 'Rất mong được gặp bạn 💕'}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2 text-center">
                <div className="bg-white/20 rounded-xl p-1.5 backdrop-blur-xs">
                  <div className="text-xl sm:text-2xl font-black font-mono tabular-nums leading-none">
                    {String(timeLeft.days).padStart(2, '0')}
                  </div>
                  <div className="text-[9px] text-rose-100 font-semibold uppercase mt-1">
                    Ngày
                  </div>
                </div>

                <div className="bg-white/20 rounded-xl p-1.5 backdrop-blur-xs">
                  <div className="text-xl sm:text-2xl font-black font-mono tabular-nums leading-none">
                    {String(timeLeft.hours).padStart(2, '0')}
                  </div>
                  <div className="text-[9px] text-rose-100 font-semibold uppercase mt-1">
                    Giờ
                  </div>
                </div>

                <div className="bg-white/20 rounded-xl p-1.5 backdrop-blur-xs">
                  <div className="text-xl sm:text-2xl font-black font-mono tabular-nums leading-none">
                    {String(timeLeft.minutes).padStart(2, '0')}
                  </div>
                  <div className="text-[9px] text-rose-100 font-semibold uppercase mt-1">
                    Phút
                  </div>
                </div>

                <div className="bg-white/20 rounded-xl p-1.5 backdrop-blur-xs">
                  <div className="text-xl sm:text-2xl font-black font-mono tabular-nums leading-none">
                    {String(timeLeft.seconds).padStart(2, '0')}
                  </div>
                  <div className="text-[9px] text-rose-100 font-semibold uppercase mt-1">
                    Giây
                  </div>
                </div>
              </div>
            </div>

            {/* HÀNG NÚT HÀNH ĐỘNG IN TRÊN TRANG */}
            <div className="space-y-2.5 pt-1">
              <button
                onClick={onScrollToRsvp}
                className="w-full py-3 px-5 rounded-2xl bg-gradient-to-r from-rose-600 via-pink-600 to-rose-500 hover:from-rose-700 hover:to-pink-700 text-white font-bold text-xs sm:text-sm shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 active:scale-98 cursor-pointer uppercase tracking-wider"
              >
                <Heart className="w-4 h-4 fill-current animate-pulse" />
                <span>XÁC NHẬN THAM DỰ NGAY</span>
              </button>

              {/* Cùng 1 hàng: Chỉ đường Maps, Lưu vào Lịch, Chia sẻ */}
              <div className="grid grid-cols-12 gap-2">
                <a
                  href={partyInfo.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="col-span-5 py-2.5 px-3 rounded-xl bg-white hover:bg-rose-50 border border-rose-300 text-rose-700 font-bold text-xs transition-all flex items-center justify-center gap-1.5 shadow-2xs hover:scale-102 uppercase tracking-wide"
                >
                  <Navigation className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                  <span className="truncate">CHỈ ĐƯỜNG MAPS 🚗</span>
                </a>

                <a
                  href={createGoogleCalendarUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="col-span-4 py-2.5 px-3 rounded-xl bg-white hover:bg-rose-50 border border-rose-200 text-stone-700 hover:text-rose-700 font-bold text-xs transition-all flex items-center justify-center gap-1.5 shadow-2xs hover:scale-102 uppercase tracking-wide"
                  title="Lưu vào Google Calendar"
                >
                  <Calendar className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                  <span className="truncate">LƯU VÀO LỊCH 📅</span>
                </a>

                <button
                  onClick={handleShare}
                  title="Chia sẻ thiệp mời"
                  className="col-span-3 py-2.5 px-2 rounded-xl bg-white hover:bg-rose-50 border border-stone-200 text-stone-700 hover:text-rose-700 font-bold text-xs shadow-2xs transition-all flex items-center justify-center gap-1 cursor-pointer hover:scale-102 uppercase tracking-wide"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span className="text-emerald-700 font-bold truncate">ĐÃ CHÉP</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5 text-stone-500 shrink-0" />
                      <span className="truncate">CHIA SẺ</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {copiedLink && (
              <p className="text-xs text-emerald-600 font-bold flex items-center gap-1 animate-fadeIn">
                <Check className="w-3.5 h-3.5" />
                <span>Đã sao chép liên kết thiệp mời! Hãy gửi cho bạn bè nhé ✨</span>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
