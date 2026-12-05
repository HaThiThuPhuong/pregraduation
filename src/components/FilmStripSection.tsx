import React, { useState } from 'react';
import { FilmPhoto } from '../types';
import { Play, Pause, ZoomIn, X, Heart, Sparkles } from 'lucide-react';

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
  // Period = 5 (exactly matching photos.length), creates graceful S-curves with alternating tilts
  const getRibbonWaveTransform = (index: number) => {
    const total = photos.length || 5;
    const cycle = index % total;
    const progress = (cycle / total) * Math.PI * 2;
    // Calculate smooth sine wave translation (-30px to +30px) and rotation (-6deg to +6deg)
    const yOffset = Math.round(Math.sin(progress + Math.PI / 2) * -32);
    const rotation = (Math.sin(progress + Math.PI / 2) * -6).toFixed(1);

    if (yOffset <= -20) return `translate-y-[-30px] -rotate-5`;
    if (yOffset <= -8) return `translate-y-[-12px] -rotate-2`;
    if (yOffset <= 12) return `translate-y-[12px] rotate-2`;
    if (yOffset > 12) return `translate-y-[32px] rotate-5`;
    return `translate-y-0 rotate-0`;
  };

  return (
    <section id="film-strip" className="py-10 sm:py-16 relative overflow-hidden bg-gradient-to-b from-white via-rose-50/60 to-white">
      {/* Background ambient pastel glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-80 bg-pink-200/35 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-80 bg-rose-200/35 rounded-full blur-3xl" />
      </div>

      {/* Section Header */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-8 sm:mb-12 text-center relative z-10">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-normal font-wavy text-rose-700 tracking-wide leading-tight">
          Dải Phim Kỷ Niệm
        </h2>
        <p className="mt-2 text-stone-600 text-xs sm:text-sm max-w-lg mx-auto font-medium">
          Những khoảnh khắc thanh xuân rực rỡ nhất ✨
        </p>

        {/* Play / Pause button */}
        <div className="mt-4 flex items-center justify-center">
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white border border-rose-200 text-xs font-semibold text-rose-700 hover:bg-rose-50 shadow-2xs transition-all hover:scale-103 cursor-pointer"
          >
            {isPaused ? (
              <>
                <Play className="w-3.5 h-3.5 text-rose-600 fill-current" />
                <span>Tiếp tục</span>
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5 text-rose-600" />
                <span>Tạm dừng</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* =========================================================================
          DẢI LỤA PHIM CONG CONG (WAVY SILK RIBBON TRACK)
          - Đỉnh và đáy có đường viền lụa sóng uốn lượn SVG bồng bềnh
          - Mỗi khung phim uốn cong mềm mại (rounded-[2.75rem], không vuông góc)
          - Nối giữa các khung phim là dải ruy băng lụa satin uốn lượn (SVG ribbon connectors)
          - Uốn lượn hình sin theo độ cao -32px đến +36px và xoay mềm mại -6deg đến +6deg
          ========================================================================= */}
      <div className="w-full relative py-12 sm:py-16 select-none overflow-hidden">
        
        {/* Đường lụa sóng uốn lượn phía TRÊN (Top Silk Ribbon Wave SVG) */}
        <div className="w-full h-10 overflow-hidden absolute top-0 left-0 right-0 pointer-events-none opacity-85 z-10">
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

        {/* Khung dải phim chạy Marquee uốn lượn */}
        <div className="py-6 overflow-hidden flex">
          <div
            className="flex items-center animate-film-strip px-4"
            style={{
              animationPlayState: isPaused ? 'paused' : 'running',
            }}
          >
            {extendedPhotos.map((photo, index) => {
              const waveClass = getRibbonWaveTransform(index);
              const isEven = index % 2 === 0;

              return (
                <React.Fragment key={`${photo.id}-${index}`}>
                  {/* KHUNG PHIM CONG MỀM NHƯ DẢI LỤA - HOÀN TOÀN BO CONG, KHÔNG VUÔNG GÓC */}
                  <div
                    onClick={() => setSelectedPhoto(photo)}
                    className={`group relative cursor-pointer shrink-0 transition-all duration-500 hover:scale-108 hover:z-30 ${waveClass}`}
                  >
                    {/* Nơ lụa satin 3D xinh xắn ở đỉnh khung phim với dải ruy băng lượn sóng */}
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 flex items-center justify-center pointer-events-none">
                      <div className="relative flex items-center justify-center">
                        {/* Cánh nơ trái */}
                        <div className="w-6 h-3 rounded-full bg-gradient-to-l from-rose-500 to-rose-400 shadow-sm -rotate-20 -mr-1.5" />
                        {/* Nút nơ ở giữa */}
                        <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-tr from-rose-600 via-rose-500 to-pink-400 shadow-md z-10 flex items-center justify-center">
                          <div className="w-1 h-1 rounded-full bg-white/80" />
                        </div>
                        {/* Cánh nơ phải */}
                        <div className="w-6 h-3 rounded-full bg-gradient-to-r from-rose-500 to-rose-400 shadow-sm rotate-20 -ml-1.5" />
                      </div>
                    </div>

                    {/* THÂN KHUNG PHIM DẢI LỤA: BO TRÒN TỐI ĐA (rounded-[2.75rem]), VIỀN SATIN HỒNG MỀM MẠI */}
                    <div className="w-64 sm:w-72 p-4 rounded-[2.75rem] bg-gradient-to-b from-white via-rose-50/95 to-pink-100/85 border-2 border-rose-200/90 shadow-[0_16px_36px_-8px_rgba(244,63,94,0.22)] group-hover:border-rose-400 group-hover:shadow-[0_20px_40px_-6px_rgba(244,63,94,0.35)] transition-all duration-300">
                      
                      {/* Đỉnh khung: Đường viền uốn cong mềm mại với hàng hạt ngọc trai (thay vì đường thẳng gãy góc) */}
                      <div className="flex items-center justify-between px-3 pt-1 pb-2">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-rose-300/80 shadow-2xs" />
                          <span className="w-2 h-2 rounded-full bg-rose-400/80 shadow-2xs" />
                          <span className="w-2 h-2 rounded-full bg-pink-300/80 shadow-2xs" />
                        </div>

                        {/* Tag số khung phim viết tay mềm mại */}
                        <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-100/80 text-[10px] font-bold text-rose-600 border border-rose-200/60 shadow-2xs">
                          <span>✨</span>
                          <span>{photo.frameNumber}</span>
                          <span>·</span>
                          <span>2026</span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-pink-300/80 shadow-2xs" />
                          <span className="w-2 h-2 rounded-full bg-rose-400/80 shadow-2xs" />
                          <span className="w-2 h-2 rounded-full bg-rose-300/80 shadow-2xs" />
                        </div>
                      </div>

                      {/* Đường lượn sóng nhỏ mềm mại SVG thay cho đường kẻ ngang thẳng */}
                      <div className="w-full h-2 mb-2 px-2 overflow-hidden opacity-60">
                        <svg className="w-full h-full" viewBox="0 0 200 8" fill="none">
                          <path
                            d="M0,4 Q25,0 50,4 T100,4 T150,4 T200,4"
                            stroke="#fb7185"
                            strokeWidth="1.5"
                            strokeDasharray="4 3"
                          />
                        </svg>
                      </div>

                      {/* Bức ảnh kỷ niệm bo tròn mềm mại (rounded-[2rem]), không góc cạnh */}
                      <div className="relative aspect-4/3 w-full rounded-[2rem] overflow-hidden bg-rose-100 shadow-inner border border-rose-100">
                        <img
                          src={photo.imageUrl}
                          alt={photo.caption}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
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

                      {/* Dòng ghi chú cảm xúc bên dưới ảnh với nét chữ mềm mại */}
                      <div className="mt-3 px-1.5 flex items-center justify-between text-stone-700">
                        <p className="text-xs font-semibold line-clamp-1 group-hover:text-rose-600 transition-colors">
                          {photo.caption}
                        </p>
                        <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-300 shrink-0 ml-1.5 opacity-75 group-hover:opacity-100 transition-opacity" />
                      </div>

                      {/* Đáy khung: Đường lượn sóng mềm mại và chữ viết tay */}
                      <div className="w-full h-2 mt-2 px-2 overflow-hidden opacity-60">
                        <svg className="w-full h-full" viewBox="0 0 200 8" fill="none">
                          <path
                            d="M0,4 Q25,8 50,4 T100,4 T150,4 T200,4"
                            stroke="#fb7185"
                            strokeWidth="1.5"
                            strokeDasharray="4 3"
                          />
                        </svg>
                      </div>

                      <div className="flex items-center justify-between px-2 pt-1.5 text-center">
                        <div className="flex items-center gap-1 text-rose-300 text-xs">
                          <span>🌸</span>
                        </div>
                        <span className="text-[11px] font-handwriting text-rose-500 font-bold tracking-wide">
                          sweet moments forever
                        </span>
                        <div className="flex items-center gap-1 text-rose-300 text-xs">
                          <span>🌸</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* =====================================================================
                      DẢI LỤA SATIN UỐN LƯỢN NỐI GIỮA CÁC KHUNG HÌNH (SILK RIBBON CONNECTOR)
                      - Vẽ đường cong bezier mềm mại nối hai khung hình lại với nhau
                      - Tạo cảm giác các bức ảnh cùng nằm trên một dải lụa dài uốn lượn bồng bềnh
                      ===================================================================== */}
                  <div className="shrink-0 flex items-center justify-center -mx-3 sm:-mx-4 z-10 pointer-events-none">
                    <div className="w-10 sm:w-14 h-24 flex items-center justify-center">
                      <svg className="w-full h-full overflow-visible" viewBox="0 0 50 60" fill="none">
                        <defs>
                          <linearGradient id={`silk-grad-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#fca5a5" />
                            <stop offset="50%" stopColor="#f43f5e" />
                            <stop offset="100%" stopColor="#fda4af" />
                          </linearGradient>
                        </defs>
                        {/* Dải lụa dày uốn cong hình chữ S */}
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
                        {/* Vệt sáng satin óng ánh chạy giữa dải lụa */}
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
                        {/* Đốm ngọc nhỏ xinh đính giữa nếp gấp lụa */}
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
        <div className="w-full h-10 overflow-hidden absolute bottom-0 left-0 right-0 pointer-events-none opacity-85 z-10">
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/75 backdrop-blur-sm animate-fadeIn">
          <div className="relative max-w-2xl w-full bg-white rounded-[2.5rem] overflow-hidden border-2 border-rose-300 shadow-2xl p-5 sm:p-7 text-stone-900 animate-scaleUp">
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-rose-100 hover:bg-rose-200 text-stone-600 hover:text-stone-900 transition-colors z-10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-4/3 w-full rounded-[2rem] overflow-hidden bg-rose-50 mb-4 border border-rose-200">
              <img
                src={selectedPhoto.imageUrl}
                alt={selectedPhoto.caption}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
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
