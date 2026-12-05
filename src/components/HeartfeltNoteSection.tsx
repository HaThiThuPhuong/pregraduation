import React, { useState } from 'react';
import { Heart, RefreshCw, Sparkles } from 'lucide-react';
import { FilmPhoto, PartyInfo } from '../types';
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
      className="py-10 sm:py-16 bg-gradient-to-b from-white via-rose-50/55 to-white relative overflow-hidden"
    >
      {/* Soft ambient background glow */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-12 left-10 w-64 h-64 bg-pink-200/25 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-rose-200/25 rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal font-wavy text-rose-700 tracking-wide">
            Đôi Lời Bày Tỏ
          </h2>
          <p className="mt-1 text-stone-600 text-xs sm:text-sm max-w-lg mx-auto font-medium">
            Một góc nhỏ gửi gắm tâm tình của {partyInfo.nickname} trước khoảnh khắc bước sang chặng đường mới 💕
          </p>
        </div>

        {/* 2-Column Layout: Left = Ảnh trong ảnh (PiP) | Right = Lời bày tỏ */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* LEFT: Picture-in-Picture (Ảnh trong ảnh) */}
          <div className="md:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[320px] sm:max-w-[340px] pb-6 pr-3 sm:pr-5">
              {/* Top Washi Tape Accent */}
              <div
                className="absolute -top-3 left-8 z-30 w-24 h-6 washi-tape-pink rounded-xs -rotate-6 flex items-center justify-center pointer-events-none"
                aria-hidden="true"
              >
                <span className="text-[10px] font-black text-rose-800 tracking-widest uppercase">
                  KỶ NIỆM ✨
                </span>
              </div>

              {/* Main Outer Photo Frame */}
              <div className="relative bg-white p-3 sm:p-3.5 rounded-3xl border border-rose-100 pasted-photo-shadow -rotate-2 transition-transform duration-500 hover:rotate-0">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-rose-100">
                  <img
                    src={mainImage.src}
                    alt={mainImage.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/45 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/85 backdrop-blur-xs text-[10px] font-bold text-rose-700 shadow-2xs">
                    {mainImage.label}
                  </div>
                </div>

                {/* Inner caption bar at bottom-left of main Polaroid */}
                <div className="pt-2.5 pb-1 px-1 flex items-center justify-between">
                  <span className="font-handwriting text-lg sm:text-xl font-bold text-rose-700">
                    Lưu giữ thanh xuân
                  </span>
                </div>
              </div>

              {/* Picture-in-Picture (Ảnh nhỏ lồng bên trong/góc dưới phải của ảnh lớn) */}
              <button
                type="button"
                onClick={handleSwapPhotos}
                title="Nhấn để đổi vị trí hai bức ảnh"
                className="group absolute bottom-0 right-0 z-20 w-36 sm:w-40 bg-white p-2 rounded-2xl border-2 border-white shadow-[0_14px_30px_-6px_rgba(190,18,60,0.32)] rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-300 cursor-pointer text-left"
              >
                {/* Mini decorative pin/tape */}
                <div
                  className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-12 h-4 washi-tape-cream rounded-xs -rotate-2 pointer-events-none"
                  aria-hidden="true"
                />

                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-rose-100">
                  <img
                    src={pipImage.src}
                    alt={pipImage.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-rose-950/0 group-hover:bg-rose-950/15 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-full bg-white/90 text-rose-600 shadow-xs">
                      <RefreshCw className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>

                <div className="pt-1.5 px-0.5 flex items-center justify-between gap-1">
                  <span className="font-handwriting text-sm font-bold text-rose-700 truncate">
                    {pipImage.label}
                  </span>
                  <Heart className="w-3 h-3 text-rose-500 fill-rose-400 shrink-0" />
                </div>
              </button>
            </div>
          </div>

          {/* RIGHT: Lời Bày Tỏ (Heartfelt Personal Letter) */}
          <div className="md:col-span-7">
            <div className="relative bg-[#fdfaf2] rounded-3xl p-6 sm:p-8 border border-rose-200/85 shadow-[0_16px_40px_-12px_rgba(190,18,60,0.14)]">
              {/* Decorative heart wax seal badge in top-right */}
              <div
                className="absolute -top-3.5 right-6 w-10 h-10 rounded-full bg-gradient-to-br from-rose-500 to-pink-600 text-white shadow-md border-2 border-white flex items-center justify-center"
                aria-hidden="true"
              >
                <Heart className="w-4 h-4 fill-current" />
              </div>

              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-rose-600 mb-2">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Tâm Tình Của {partyInfo.nickname}</span>
              </div>

              <h3 className="font-handwriting text-2xl sm:text-3xl font-bold text-rose-800 leading-snug mb-4">
                Gửi những người thương đã luôn bên cạnh mình...
              </h3>

              <div className="space-y-3.5 text-sm sm:text-[15px] text-stone-700 leading-relaxed font-medium">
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
              <div className="mt-6 pt-4 border-t border-rose-200/70 flex items-end justify-between gap-4">
                <span className="text-xs text-stone-500 font-medium">
                  Cảm ơn bạn vì đã là một phần thanh xuân rực rỡ ✨
                </span>
                <div className="text-right shrink-0">
                  <span className="block text-[11px] text-stone-500 font-semibold">
                    Thương mến,
                  </span>
                  <div className="mt-1 flex items-end justify-end gap-1.5">
                    <img
                      src="/images/signature-phuong.png"
                      alt={`Chữ ký ${partyInfo.nickname}`}
                      className="h-14 sm:h-16 w-auto object-contain select-none"
                    />
                    <span className="text-xl sm:text-2xl leading-none pb-1" aria-hidden="true">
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
