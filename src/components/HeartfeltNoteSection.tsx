import React, { useState } from 'react';
import { Heart, RefreshCw, Sparkles } from 'lucide-react';
import { PartyInfo } from '../types';
import { soundManager } from '../utils/audio';

interface HeartfeltNoteSectionProps {
  partyInfo: PartyInfo;
  ilyPhotos?: [string, string];
}

export const HeartfeltNoteSection: React.FC<HeartfeltNoteSectionProps> = ({
  partyInfo,
  ilyPhotos,
}) => {
  const [swapped, setSwapped] = useState(false);

  const primarySrc = ilyPhotos?.[0] || '/images/photo-1.jpg';
  const primaryAlt = `Khoảnh khắc tốt nghiệp của ${partyInfo.nickname}`;
  const insetSrc = ilyPhotos?.[1] || '/images/photo-2.jpg';
  const insetAlt = 'Kỷ niệm thanh xuân rực rỡ';

  const mainImage = swapped
    ? { src: insetSrc, alt: insetAlt, label: 'Kỷ niệm tuổi 21 ✨' }
    : { src: primarySrc, alt: primaryAlt, label: 'Ngày trưởng thành 🌸' };

  const pipImage = swapped
    ? { src: primarySrc, alt: primaryAlt, label: 'Ngày trưởng thành 🌸' }
    : { src: insetSrc, alt: insetAlt, label: 'Kỷ niệm tuổi 21 ✨' };

  const handleSwapPhotos = () => {
    soundManager.playChime();
    setSwapped((prev) => !prev);
  };

  return (
    <section
      id="heartfelt-note"
      className="py-6 sm:py-8 lg:py-10 scroll-mt-16 bg-gradient-to-b from-white via-rose-50/55 to-white relative"
    >
      <div className="w-full max-w-5xl mx-auto px-3 sm:px-6 relative z-10">
        {/* Compact Section Heading */}
        <div className="text-center mb-2.5 sm:mb-5">
          <h2 className="text-[clamp(1.65rem,4.5vw,2.75rem)] font-normal font-wavy text-rose-700 tracking-wide leading-[1.35] pt-0.5">
            Đôi Lời Bày Tỏ
          </h2>
          <p className="text-stone-600 text-[11px] sm:text-xs max-w-lg mx-auto font-medium">
            Góc nhỏ gửi gắm tâm tình của {partyInfo.nickname} trước khoảnh khắc bước sang chặng đường mới 💕
          </p>
        </div>

        {/* MOBILE COMPACT PHOTO PAIR HEADER (keeps entire letter + signature visible on 1 mobile screen!) */}
        <div className="md:hidden mb-2.5">
          <button
            type="button"
            onClick={handleSwapPhotos}
            className="w-full flex items-center gap-2.5 bg-white/95 p-2 rounded-2xl border border-rose-200/80 shadow-2xs text-left cursor-pointer"
            title="Nhấn để đổi vị trí hai bức ảnh"
          >
            <div className="relative w-14 h-16 rounded-xl overflow-hidden bg-rose-100 shrink-0 border border-rose-100">
              <img
                src={mainImage.src}
                alt={mainImage.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-rose-100 shrink-0 border-2 border-white shadow-sm -ml-5 mt-4">
              <img
                src={pipImage.src}
                alt={pipImage.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0 flex-1 pl-1">
              <p className="font-handwriting text-lg font-bold text-rose-700 leading-none truncate">
                {mainImage.label}
              </p>
              <p className="text-[10.5px] text-stone-500 mt-0.5 truncate">
                {pipImage.label}
              </p>
            </div>
            <span className="px-2 py-1 rounded-lg bg-rose-50 text-rose-600 border border-rose-200 text-[10px] font-bold flex items-center gap-1 shrink-0">
              <RefreshCw className="w-3 h-3" />
              <span>Đổi ảnh</span>
            </span>
          </button>
        </div>

        {/* DESKTOP 2-COLUMN + LETTER BODY */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-8 items-center">
          {/* LEFT ON DESKTOP (md+): Interactive Picture-in-Picture Photo */}
          <div className="hidden md:flex md:col-span-5 lg:col-span-4 justify-center">
            <div className="relative w-full max-w-[260px] pb-[14%] pr-[6%]">
              <div
                className="absolute -top-2.5 left-6 z-30 w-20 h-5 washi-tape-pink rounded-xs -rotate-6 flex items-center justify-center pointer-events-none"
                aria-hidden="true"
              >
                <span className="text-[9px] font-black text-rose-800 tracking-widest uppercase">
                  KỶ NIỆM ✨
                </span>
              </div>

              <div className="relative bg-white p-2.5 rounded-2xl border border-rose-100 pasted-photo-shadow -rotate-2 transition-transform duration-500 hover:rotate-0">
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-rose-100">
                  <img
                    src={mainImage.src}
                    alt={mainImage.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/45 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-white/85 backdrop-blur-xs text-[9.5px] font-bold text-rose-700 shadow-2xs">
                    {mainImage.label}
                  </div>
                </div>

                <div className="pt-2 pb-0.5 px-1">
                  <span className="font-handwriting text-lg font-bold text-rose-700">
                    Lưu giữ thanh xuân
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSwapPhotos}
                title="Nhấn để đổi vị trí hai bức ảnh"
                className="group absolute bottom-0 right-0 z-20 w-[44%] max-w-[120px] bg-white p-1.5 rounded-xl border-2 border-white shadow-[0_12px_24px_-6px_rgba(190,18,60,0.32)] rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-300 cursor-pointer text-left"
              >
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-rose-100">
                  <img
                    src={pipImage.src}
                    alt={pipImage.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-rose-950/0 group-hover:bg-rose-950/15 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-full bg-white/90 text-rose-600 shadow-xs">
                      <RefreshCw className="w-3 h-3" />
                    </span>
                  </div>
                </div>

                <div className="pt-1 px-0.5 flex items-center justify-between gap-1">
                  <span className="font-handwriting text-xs font-bold text-rose-700 truncate">
                    {pipImage.label}
                  </span>
                  <Heart className="w-2.5 h-2.5 text-rose-500 fill-rose-400 shrink-0" />
                </div>
              </button>
            </div>
          </div>

          {/* RIGHT: Condensed Heartfelt Letter + Real Signature (fits 100% on 1 screen) */}
          <div className="md:col-span-7 lg:col-span-8">
            <div className="relative bg-[#fdfaf2] rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-rose-200/85 shadow-[0_14px_36px_-12px_rgba(190,18,60,0.14)]">
              <div
                className="absolute -top-3 right-5 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-rose-500 to-pink-600 text-white shadow-md border-2 border-white flex items-center justify-center"
                aria-hidden="true"
              >
                <Heart className="w-3.5 h-3.5 fill-current" />
              </div>

              <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.15em] text-rose-600 mb-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Tâm Tình Của {partyInfo.nickname}</span>
              </div>

              <h3 className="font-handwriting text-xl sm:text-2xl font-bold text-rose-800 leading-snug mb-2">
                Gửi những người thương đã luôn bên cạnh mình...
              </h3>

              <div className="space-y-2 text-[12px] sm:text-[14px] text-stone-700 leading-snug sm:leading-relaxed font-medium">
                <p>
                  Ba năm thanh xuân tại <strong className="text-stone-900">{partyInfo.schoolName}</strong> trôi qua thật nhanh, để lại biết bao kỷ niệm khó quên từ những buổi học miệt mài đến những lần cười nói rộn ràng cùng bạn bè.
                </p>
                <p>
                  Để có được ngày khoác lên mình chiếc áo cử nhân hôm nay, mình thật sự biết ơn tình yêu thương của gia đình, sự tận tâm của thầy cô và từng cái nắm tay động viên của những người bạn luôn đồng hành bên cạnh.
                </p>
                <p>
                  Ngày <strong className="text-rose-700">13/12/2026</strong> tới đây là dấu mốc vô cùng đặc biệt với mình. Chẳng mong gì hơn ngoài việc được nhìn thấy nụ cười của bạn, cùng ôm nhau một cái thật chặt và lưu lại những bức ảnh kỷ niệm đẹp nhất.
                </p>
              </div>

              {/* Handwritten Signature */}
              <div className="mt-3 sm:mt-4 pt-2.5 sm:pt-3 border-t border-rose-200/70 flex flex-wrap items-end justify-between gap-2">
                <span className="text-[11px] text-stone-500 font-medium">
                  Cảm ơn bạn vì đã là một phần thanh xuân rực rỡ ✨
                </span>
                <div className="text-right shrink-0 ml-auto flex items-end gap-2">
                  <span className="text-[11px] text-stone-500 font-semibold pb-1">
                    Thương mến,
                  </span>
                  <div className="flex items-end gap-1">
                    <img
                      src="/images/signature-phuong.png"
                      alt={`Chữ ký ${partyInfo.nickname}`}
                      className="h-10 sm:h-12 w-auto object-contain select-none"
                    />
                    <span className="text-base sm:text-xl leading-none pb-0.5" aria-hidden="true">
                      💕
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
