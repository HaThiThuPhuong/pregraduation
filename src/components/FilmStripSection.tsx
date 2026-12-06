import React, { useState } from 'react';
import { FilmPhoto } from '../types';
import { Play, Pause, ZoomIn, X, Heart } from 'lucide-react';

interface FilmStripSectionProps {
  photos: FilmPhoto[];
}

export const FilmStripSection: React.FC<FilmStripSectionProps> = ({ photos }) => {
  const [isPaused, setIsPaused] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<FilmPhoto | null>(null);

  // Repeat photos in an even cycle (2x when >= 4 items, 4x when < 4) so the -50% marquee loops 100% seamlessly
  const extendedPhotos =
    photos.length >= 4
      ? [...photos, ...photos]
      : [...photos, ...photos, ...photos, ...photos];

  // Sine wave transforms to create a natural, flowing silk ribbon wave (Dải lụa uốn lượn)
  const getRibbonWaveTransform = (index: number) => {
    const total = photos.length || 5;
    const cycle = index % total;
    const progress = (cycle / total) * Math.PI * 2;
    const yOffset = Math.round(Math.sin(progress + Math.PI / 2) * -20);

    if (yOffset <= -12) return `translate-y-[-8px] sm:translate-y-[-15px] -rotate-4`;
    if (yOffset <= -5) return `translate-y-[-4px] sm:translate-y-[-6px] -rotate-2`;
    if (yOffset <= 8) return `translate-y-[4px] sm:translate-y-[6px] rotate-2`;
    if (yOffset > 8) return `translate-y-[10px] sm:translate-y-[15px] rotate-4`;
    return `translate-y-0 rotate-0`;
  };

  return (
    <section
      id="film-strip"
      className="py-5 sm:py-6 lg:py-8 scroll-mt-16 relative overflow-hidden bg-gradient-to-b from-white via-rose-50/60 to-white"
    >
      {/* Background ambient pastel glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-64 bg-pink-200/35 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-80 h-64 bg-rose-200/35 rounded-full blur-3xl" />
      </div>

      {/* Section Header */}
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 mb-2 sm:mb-3 text-center relative z-10">
        <h2 className="text-[clamp(1.75rem,4.5vw,3rem)] font-normal font-wavy text-rose-700 tracking-wide leading-[1.35] pt-0.5">
          Dải Phim Kỷ Niệm
        </h2>
        <div className="mt-1 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          <p className="text-stone-600 text-xs sm:text-sm font-medium">
            Những khoảnh khắc thanh xuân rực rỡ nhất ✨
          </p>
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-rose-200 text-[11px] font-semibold text-rose-700 hover:bg-rose-50 shadow-2xs transition-all cursor-pointer"
          >
            {isPaused ? (
              <>
                <Play className="w-3 h-3 text-rose-600 fill-current" />
                <span>Tiếp tục</span>
              </>
            ) : (
              <>
                <Pause className="w-3 h-3 text-rose-600" />
                <span>Tạm dừng</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* DẢI LỤA PHIM CONG CONG (WAVY SILK RIBBON TRACK) */}
      <div className="w-full relative select-none overflow-hidden">
        
        {/* Đường lụa sóng uốn lượn phía TRÊN (Top Silk Ribbon Wave SVG) */}
        <div className="w-full h-7 overflow-hidden absolute top-0 left-0 right-0 pointer-events-none opacity-85 z-0">
          <svg className="w-full h-full" viewBox="0 0 1200 48" preserveAspectRatio="none">
            <path
              d="M0,24 C160,46 320,2 480,24 C640,46 800,2 960,24 C1100,44 1200,16 1200,16 L1200,0 L0,0 Z"
              fill="rgba(254, 226, 236, 0.75)"
            />
            <path
              d="M0,28 C180,48 360,6 540,28 C720,50 900,8 1080,30 C1160,38 1200,22 1200,22"
              stroke="#fb7185"
              strokeWidth="2.5"
              strokeDasharray="8 6"
              fill="none"
              opacity="0.65"
            />
          </svg>
        </div>

        {/* Khung dải phim chạy Marquee uốn lượn - luôn nằm trên mép sóng & đủ khoảng thoáng cho nơ */}
        <div className="relative z-10 pt-11 pb-9 sm:pt-14 sm:pb-12 overflow-hidden flex">
          <div
            className="flex items-center animate-film-strip px-3"
            style={{
              animationPlayState: isPaused ? 'paused' : 'running',
            }}
          >
            {extendedPhotos.map((photo, index) => {
              const waveClass = getRibbonWaveTransform(index);
              const isEven = index % 2 === 0;

              return (
                <React.Fragment key={`${photo.id}-${index}`}>
                  {/* KHUNG PHIM CONG MỀM NHƯ DẢI LỤA */}
                  <div
                    onClick={() => setSelectedPhoto(photo)}
                    className={`group relative cursor-pointer shrink-0 transition-all duration-500 hover:scale-105 hover:z-30 ${waveClass}`}
                  >
                    {/* Nơ lụa satin 3D xinh xắn ở đỉnh khung phim */}
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 flex items-center justify-center pointer-events-none">
                      <div className="relative flex items-center justify-center">
                        <div className="w-6 h-3 rounded-full bg-gradient-to-l from-rose-500 to-rose-400 shadow-sm -rotate-20 -mr-1.5" />
                        <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-tr from-rose-600 via-rose-500 to-pink-400 shadow-md z-10 flex items-center justify-center">
                          <div className="w-1 h-1 rounded-full bg-white/80" />
                        </div>
                        <div className="w-6 h-3 rounded-full bg-gradient-to-r from-rose-500 to-rose-400 shadow-sm rotate-20 -ml-1.5" />
                      </div>
                    </div>

                    {/* THÂN KHUNG PHIM DẢI LỤA - KÍCH THƯỚC CÂN ĐỐI, KHÔNG CHE NƠ */}
                    <div className="w-[min(60vw,15.25rem)] sm:w-64 md:w-[16.5rem] p-2 sm:p-2.5 rounded-[1.7rem] sm:rounded-[2rem] bg-gradient-to-b from-white via-rose-50/95 to-pink-100/85 border-2 border-rose-200/90 shadow-[0_14px_30px_-8px_rgba(244,63,94,0.22)] group-hover:border-rose-400 transition-all duration-300">
                      
                      {/* Đỉnh khung gọn gàng */}
                      <div className="flex items-center justify-between px-2.5 pt-0.5 pb-1.5">
                        <div className="flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-300/80 shadow-2xs" />
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-400/80 shadow-2xs" />
                          <span className="w-1.5 h-1.5 rounded-full bg-pink-300/80 shadow-2xs" />
                        </div>

                        <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-100/85 text-[10px] font-bold text-rose-600 border border-rose-200/60 shadow-2xs">
                          <span>✨</span>
                          <span>{photo.frameNumber}</span>
                          <span>·</span>
                          <span>2026</span>
                        </div>

                        <div className="flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-pink-300/80 shadow-2xs" />
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-400/80 shadow-2xs" />
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-300/80 shadow-2xs" />
                        </div>
                      </div>

                      {/* Bức ảnh kỷ niệm to, tỷ lệ đứng gần vuông giúp chân dung rõ & ít khoảng trống */}
                      <div className="relative aspect-[10/11] w-full rounded-[1.45rem] sm:rounded-[1.75rem] overflow-hidden bg-rose-100 shadow-inner border border-rose-100">
                        <img
                          src={photo.imageUrl}
                          alt={photo.caption}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-106"
                        />

                        {/* Lớp bóng kính phản quang satin mềm mại */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-rose-900/15 via-transparent to-white/25 pointer-events-none" />

                        {/* Icon zoom hiện lên khi hover */}
                        <div className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-white/90 text-rose-600 opacity-0 group-hover:opacity-100 transition-opacity shadow-xs backdrop-blur-xs">
                          <ZoomIn className="w-4 h-4" />
                        </div>

                        {/* Tag danh mục bo cong tròn trịa */}
                        <div className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-rose-950/75 backdrop-blur-xs text-[10px] font-bold text-rose-200 border border-rose-400/40 shadow-xs">
                          {photo.tag}
                        </div>
                      </div>

                      {/* Dòng ghi chú cảm xúc bên dưới ảnh */}
                      <div className="mt-2 px-1.5 pb-0.5 flex items-start justify-between gap-1.5 text-stone-700 min-h-[2.15rem]">
                        <p className="text-[11.5px] sm:text-xs font-semibold leading-[1.35] group-hover:text-rose-600 transition-colors">
                          {photo.caption}
                        </p>
                        <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-300 shrink-0 mt-0.5 opacity-80 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </div>
                  </div>

                  {/* DẢI LỤA SATIN UỐN LƯỢN NỐI GIỮA CÁC KHUNG HÌNH */}
                  <div className="shrink-0 flex items-center justify-center -mx-3 sm:-mx-3.5 z-10 pointer-events-none">
                    <div className="w-8 sm:w-11 h-24 flex items-center justify-center">
                      <svg className="w-full h-full overflow-visible" viewBox="0 0 50 60" fill="none">
                        <defs>
                          <linearGradient id={`silk-grad-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#fca5a5" />
                            <stop offset="50%" stopColor="#f43f5e" />
                            <stop offset="100%" stopColor="#fda4af" />
                          </linearGradient>
                        </defs>
                        <path
                          d={
                            isEven
                              ? 'M0,18 C18,2 32,58 50,42'
                              : 'M0,42 C18,58 32,2 50,18'
                          }
                          stroke={`url(#silk-grad-${index})`}
                          strokeWidth="9"
                          strokeLinecap="round"
                          className="opacity-75"
                        />
                        <path
                          d={
                            isEven
                              ? 'M2,16 C18,0 30,56 48,40'
                              : 'M2,40 C18,56 30,0 48,16'
                          }
                          stroke="#ffffff"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          className="opacity-80"
                        />
                        <circle
                          cx="25"
                          cy="30"
                          r="3.5"
                          fill="#ffe4e6"
                          stroke="#fb7185"
                          strokeWidth="1.5"
                          className="shadow-xs"
                        />
                      </svg>
                    </div>
                  </div>
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Đường lụa sóng uốn lượn phía DƯỚI (Bottom Silk Ribbon Wave SVG) */}
        <div className="w-full h-7 overflow-hidden absolute bottom-0 left-0 right-0 pointer-events-none opacity-85 z-0">
          <svg className="w-full h-full" viewBox="0 0 1200 48" preserveAspectRatio="none">
            <path
              d="M0,20 C200,2 400,44 600,20 C800,2 1000,44 1200,20 L1200,48 L0,48 Z"
              fill="rgba(254, 226, 236, 0.75)"
            />
            <path
              d="M0,14 C180,-4 360,38 540,14 C720,-4 900,38 1080,14 C1150,8 1200,20 1200,20"
              stroke="#fb7185"
              strokeWidth="2.5"
              strokeDasharray="8 6"
              fill="none"
              opacity="0.65"
            />
          </svg>
        </div>
      </div>

      {/* Lightbox Modal phóng to ảnh khi click */}
      {selectedPhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-stone-950/75 backdrop-blur-sm animate-fadeIn">
          <div className="relative max-w-2xl w-full max-h-[92dvh] overflow-y-auto bg-white rounded-[2rem] sm:rounded-[2.5rem] border-2 border-rose-300 shadow-2xl p-4 sm:p-7 text-stone-900 animate-scaleUp">
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 p-2 rounded-full bg-rose-100 hover:bg-rose-200 text-stone-600 hover:text-stone-900 transition-colors z-10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center justify-center max-h-[65dvh] w-full rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden bg-rose-50/70 p-2 mb-4 border border-rose-200">
              <img
                src={selectedPhoto.imageUrl}
                alt={selectedPhoto.caption}
                referrerPolicy="no-referrer"
                className="max-h-[60dvh] w-auto max-w-full object-contain rounded-[1.15rem] sm:rounded-[1.5rem]"
              />
            </div>

            <div className="flex items-center justify-between text-xs text-rose-600 font-mono mb-2">
              <span className="font-bold">{selectedPhoto.frameNumber} · GRADUATION 2026 🌸</span>
              <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-700 font-bold">
                {selectedPhoto.tag}
              </span>
            </div>

            <p className="text-base sm:text-lg font-bold text-stone-900 font-serif-display">
              {selectedPhoto.caption}
            </p>

            <div className="mt-5 pt-3 border-t border-rose-100 flex justify-end">
              <button
                onClick={() => setSelectedPhoto(null)}
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white text-xs font-bold transition-all shadow-xs cursor-pointer hover:scale-103"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
