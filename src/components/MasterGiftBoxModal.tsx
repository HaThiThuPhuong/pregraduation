import React, { useState, useId } from 'react';
import { RsvpRecord } from '../types';
import {
  Gift,
  Heart,
  Sparkles,
  X,
  RotateCcw,
  Layers,
  Shuffle,
  ChevronLeft,
  ChevronRight,
  Sparkle,
} from 'lucide-react';
import { soundManager } from '../utils/audio';
import { fireGiftPopConfetti } from '../utils/confetti';

interface MasterGiftBoxModalProps {
  isOpen: boolean;
  onClose: () => void;
  wishes: RsvpRecord[];
  newlyAddedId?: string | null;
}

export const MasterGiftBoxModal: React.FC<MasterGiftBoxModalProps> = ({
  isOpen,
  onClose,
  wishes,
  newlyAddedId,
}) => {
  // Box open or closed inside modal
  const [isLidOpen, setIsLidOpen] = useState(true);
  const [activeCardIndex, setActiveCardIndex] = useState<number>(() => {
    if (newlyAddedId) {
      const idx = wishes.findIndex((w) => w.id === newlyAddedId);
      return idx >= 0 ? idx : 0;
    }
    return 0;
  });
  const [likedCardIds, setLikedCardIds] = useState<Set<string>>(new Set());
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(1);

  if (!isOpen) return null;

  // Preset offsets and rotations for cards to stack randomly on top of each other
  // Like cards falling loosely into / bursting out of the gift box
  const cardTransforms = [
    { rotate: -3.5, x: -6, y: -4, scale: 1 },
    { rotate: 4.2, x: 8, y: 6, scale: 0.98 },
    { rotate: -6.8, x: -14, y: 12, scale: 0.96 },
    { rotate: 5.5, x: 12, y: 18, scale: 0.94 },
    { rotate: -2.1, x: -8, y: 24, scale: 0.92 },
    { rotate: 7.2, x: 16, y: 30, scale: 0.9 },
    { rotate: -5.4, x: -12, y: 36, scale: 0.88 },
    { rotate: 3.8, x: 10, y: 42, scale: 0.86 },
  ];

  const handleOpenLid = (e?: React.MouseEvent) => {
    soundManager.playGiftOpenChime();
    soundManager.playSuccessFanfare();
    if (e) {
      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      const x = (rect.left + rect.width / 2) / window.innerWidth;
      const y = (rect.top + rect.height / 2) / window.innerHeight;
      fireGiftPopConfetti(x, y);
    } else {
      fireGiftPopConfetti(0.5, 0.4);
    }
    setIsLidOpen(true);
  };

  const handleCloseLid = () => {
    setIsLidOpen(false);
  };

  const handleShuffleCards = () => {
    soundManager.playChime();
    setShuffleSeed((prev) => prev + 1);
  };

  const handleNextCard = () => {
    if (wishes.length <= 1) return;
    soundManager.playChime();
    setActiveCardIndex((prev) => (prev + 1) % wishes.length);
  };

  const handlePrevCard = () => {
    if (wishes.length <= 1) return;
    soundManager.playChime();
    setActiveCardIndex((prev) => (prev - 1 + wishes.length) % wishes.length);
  };

  const handleToggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    soundManager.playHeartPop();
    setLikedCardIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  // Paper styling according to the guest's chosen color
  const getPaperColorStyle = (color: string) => {
    switch (color) {
      case 'rose':
        return {
          name: 'Hồng Rose',
          bg: 'bg-gradient-to-br from-rose-50 via-rose-100/80 to-pink-50',
          border: 'border-rose-300',
          washiTape: 'bg-rose-300/90 border-x-2 border-dashed border-rose-400/50',
          tagBg: 'bg-rose-100 text-rose-700 border-rose-200',
          shadow: 'shadow-[0_18px_38px_-10px_rgba(244,63,94,0.32)]',
          accent: 'text-rose-600',
          heartFill: 'fill-rose-500 text-rose-500',
          icon: '🌹',
        };
      case 'pink':
        return {
          name: 'Hồng Pastel',
          bg: 'bg-gradient-to-br from-pink-50 via-pink-100/75 to-rose-50',
          border: 'border-pink-300',
          washiTape: 'bg-pink-300/90 border-x-2 border-dashed border-pink-400/50',
          tagBg: 'bg-pink-100 text-pink-700 border-pink-200',
          shadow: 'shadow-[0_18px_38px_-10px_rgba(236,72,153,0.32)]',
          accent: 'text-pink-600',
          heartFill: 'fill-pink-500 text-pink-500',
          icon: '🌸',
        };
      case 'peach':
        return {
          name: 'Cam Đào',
          bg: 'bg-gradient-to-br from-amber-50 via-orange-100/75 to-rose-50',
          border: 'border-orange-300',
          washiTape: 'bg-orange-300/90 border-x-2 border-dashed border-orange-400/50',
          tagBg: 'bg-orange-100 text-orange-800 border-orange-200',
          shadow: 'shadow-[0_18px_38px_-10px_rgba(249,115,22,0.32)]',
          accent: 'text-orange-600',
          heartFill: 'fill-orange-500 text-orange-500',
          icon: '🍑',
        };
      case 'lavender':
        return {
          name: 'Tím Lavender',
          bg: 'bg-gradient-to-br from-purple-50 via-violet-100/75 to-pink-50',
          border: 'border-purple-300',
          washiTape: 'bg-purple-300/90 border-x-2 border-dashed border-purple-400/50',
          tagBg: 'bg-purple-100 text-purple-800 border-purple-200',
          shadow: 'shadow-[0_18px_38px_-10px_rgba(168,85,247,0.32)]',
          accent: 'text-purple-600',
          heartFill: 'fill-purple-500 text-purple-500',
          icon: '💜',
        };
      case 'gold':
      default:
        return {
          name: 'Vàng Kim',
          bg: 'bg-gradient-to-br from-amber-50 via-yellow-100/80 to-amber-50',
          border: 'border-amber-300',
          washiTape: 'bg-amber-300/90 border-x-2 border-dashed border-amber-400/50',
          tagBg: 'bg-amber-100 text-amber-900 border-amber-200',
          shadow: 'shadow-[0_18px_38px_-10px_rgba(234,179,8,0.32)]',
          accent: 'text-amber-700',
          heartFill: 'fill-amber-500 text-amber-500',
          icon: '✨',
        };
    }
  };

  const currentWish = wishes[activeCardIndex] || wishes[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-stone-950/75 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-gradient-to-b from-rose-50/95 via-pink-50/90 to-white rounded-[2.5rem] shadow-2xl border-2 border-rose-300/90 p-5 sm:p-7 text-center overflow-hidden my-auto max-h-[96vh] flex flex-col justify-between">
        {/* Decorative sparkles in background */}
        <div className="absolute top-4 left-6 text-2xl animate-float pointer-events-none select-none">✨</div>
        <div className="absolute top-12 right-12 text-xl animate-float pointer-events-none select-none" style={{ animationDelay: '1.2s' }}>🌸</div>
        <div className="absolute bottom-6 left-8 text-xl animate-float pointer-events-none select-none" style={{ animationDelay: '2.4s' }}>💖</div>

        {/* Modal Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-white/90 hover:bg-rose-100 text-stone-600 hover:text-stone-900 transition-colors shadow-sm border border-rose-200 cursor-pointer"
          title="Đóng hộp quà"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Title */}
        <div className="mb-2 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-100/90 text-rose-700 text-[11px] font-bold border border-rose-200 shadow-2xs mb-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-spin" />
            <span>CHIẾC HỘP QUÀ KỶ NIỆM CHUNG 🎁</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-stone-900 font-serif-display">
            {isLidOpen ? 'Các Lớp Lời Chúc Xếp Ngẫu Nhiên' : 'Chiếc Hộp Quà Đang Được Đóng Nắp'}
          </h3>
          <p className="text-xs text-stone-600 font-medium max-w-md mx-auto mt-0.5">
            {isLidOpen
              ? `Tất cả ${wishes.length} tấm thiệp màu xếp chồng ngẫu nhiên lên nhau. Chạm để lật từng lớp!`
              : 'Nhấn vào chiếc hộp để mở nắp tung pháo hoa và đọc những lá thư xếp lớp bên trong! 💕'}
          </p>
        </div>

        {/* Main Stage: Gift Box Lid Open / Stacked Floating Cards */}
        <div className="relative my-3 flex-1 min-h-[360px] sm:min-h-[400px] flex items-center justify-center">
          {!isLidOpen ? (
            /* CLOSED GIFT BOX VIEW */
            <div
              onClick={handleOpenLid}
              className="cursor-pointer group flex flex-col items-center justify-center p-6 transition-all duration-300 hover:scale-105"
            >
              {/* 3D Box Graphic */}
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center">
                {/* Ambient glow */}
                <div className="absolute inset-0 rounded-full bg-rose-400/20 blur-xl group-hover:bg-rose-400/40 transition-all" />

                {/* Box Base Body */}
                <div className="absolute bottom-2 w-36 sm:w-40 h-32 sm:h-36 rounded-3xl bg-gradient-to-br from-rose-500 via-pink-500 to-rose-600 shadow-2xl border-2 border-white/60 overflow-hidden">
                  {/* Vertical Ribbon */}
                  <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-7 bg-gradient-to-b from-amber-300 via-yellow-200 to-amber-400 shadow-sm" />
                  {/* Horizontal Ribbon */}
                  <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-7 bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 shadow-sm" />
                </div>

                {/* Box Lid & Big Bow */}
                <div className="absolute top-10 sm:top-8 w-40 sm:w-44 h-14 rounded-2xl bg-gradient-to-r from-rose-600 via-pink-500 to-rose-600 shadow-xl border-2 border-white/70 z-20 group-hover:-translate-y-2 transition-transform duration-300">
                  <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-7 bg-gradient-to-b from-amber-300 to-amber-400 shadow-xs" />

                  {/* Satin Bow */}
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex items-center justify-center">
                    <div className="w-9 h-6 rounded-full bg-gradient-to-l from-amber-400 to-yellow-200 shadow-md border border-white/50 -rotate-25 -mr-2" />
                    <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-amber-500 via-yellow-300 to-amber-400 shadow-lg border border-white z-10 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-white" />
                    </div>
                    <div className="w-9 h-6 rounded-full bg-gradient-to-r from-amber-400 to-yellow-200 shadow-md border border-white/50 rotate-25 -ml-2" />
                  </div>
                </div>

                {/* Hanging note */}
                <div className="absolute -bottom-2 z-30 px-3 py-1 rounded-full bg-white text-rose-600 font-bold text-xs shadow-md border border-rose-200">
                  {wishes.length} LỜI CHÚC BÊN TRONG 💝
                </div>
              </div>

              <button
                type="button"
                className="mt-6 px-6 py-2.5 rounded-full bg-gradient-to-r from-rose-600 to-pink-600 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all group-hover:scale-105 flex items-center gap-2"
              >
                <Gift className="w-4 h-4" />
                <span>Nhấn để Mở Nắp Hộp Quà Ngay 🎁</span>
              </button>
            </div>
          ) : (
            /* OPEN GIFT BOX: RANDOM OVERLAPPING STACK OF CARDS */
            <div className="relative w-full max-w-md h-[360px] sm:h-[390px] flex items-center justify-center">
              {/* Opened Lid resting gracefully in the top-right background */}
              <div
                className="absolute -top-6 -right-4 sm:-right-8 w-28 h-10 rounded-xl bg-gradient-to-r from-rose-400 via-pink-400 to-rose-400/80 shadow-md border border-white/50 z-0 rotate-18 opacity-80 pointer-events-none select-none flex items-center justify-center"
              >
                <span className="text-[10px] text-white font-bold">Nắp Hộp Quà ✨</span>
              </div>

              {/* The stack of cards behind the active card (simulating 3D layered stationery) */}
              {Array.from({ length: Math.min(wishes.length, 6) })
                .map((_, i) => {
                  const cardIndex = (activeCardIndex + i) % wishes.length;
                  const item = wishes[cardIndex];
                  const paper = getPaperColorStyle(item.boxColor);
                  const isTop = i === 0;
                  const tfIndex = (i + shuffleSeed) % cardTransforms.length;
                  const tf = cardTransforms[tfIndex];

                  // Invert layer stacking so i=0 is on top (highest z-index)
                  const zIndex = 20 - i;
                  // Dynamic styles for the stack
                  const style: React.CSSProperties = isTop
                    ? {
                        transform: `translate(0px, 0px) rotate(${((shuffleSeed % 5) - 2) * 1.2}deg)`,
                        zIndex: 25,
                        transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                      }
                    : {
                        transform: `translate(${tf.x}px, ${tf.y}px) rotate(${tf.rotate}deg) scale(${tf.scale})`,
                        zIndex,
                        opacity: Math.max(0.4, 1 - i * 0.15),
                        pointerEvents: i === 1 ? 'auto' : 'none',
                        transition: 'all 0.4s ease-out',
                      };

                  return (
                    <div
                      key={`${item.id}-${i}`}
                      onClick={() => {
                        if (!isTop) {
                          setActiveCardIndex(cardIndex);
                          soundManager.playChime();
                        }
                      }}
                      style={style}
                      className={`absolute w-full max-w-[340px] sm:max-w-[380px] h-[320px] sm:h-[340px] rounded-[2rem] p-5 sm:p-6 select-none ${
                        paper.bg
                      } border-2 ${paper.border} ${paper.shadow} ${
                        isTop ? 'cursor-default' : 'cursor-pointer hover:opacity-100 hover:scale-98'
                      } flex flex-col justify-between text-left`}
                    >
                      {/* Washi Tape Header */}
                      <div
                        className={`absolute -top-3 left-1/2 -translate-x-1/2 z-30 px-4 py-0.5 ${paper.washiTape} shadow-xs rounded-xs rotate-[-1.5deg] flex items-center justify-center`}
                      >
                        <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-stone-800">
                          {paper.name} {paper.icon}
                        </span>
                      </div>

                      {/* Card Content (Only fully shown on top card; preview on bottom) */}
                      <div>
                        {/* Top Info */}
                        <div className="flex items-start justify-between gap-2 pt-1 mb-2">
                          <div>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block">
                              Người gửi:
                            </span>
                            <h4 className="text-base sm:text-lg font-black text-stone-900 leading-tight">
                              {item.name}
                            </h4>
                          </div>

                          {/* Attendance Status Badge */}
                          <div>
                            {item.attendance === 'yes' && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold border border-emerald-200">
                                <span>🎉 Sẽ tham dự</span>
                              </span>
                            )}
                            {item.attendance === 'maybe' && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold border border-amber-200">
                                <span>💭 Phân vân</span>
                              </span>
                            )}
                            {item.attendance === 'no' && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-700 text-[10px] font-bold border border-stone-200">
                                <span>💌 Bận rồi</span>
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Wish Text Handwritten Note Box */}
                        <div className="p-3.5 sm:p-4 rounded-2xl bg-white/80 backdrop-blur-xs border border-stone-200/70 shadow-inner relative overflow-hidden my-1">
                          <span className="absolute top-0 right-2 text-3xl font-serif-display text-rose-200/60 select-none pointer-events-none">
                            “
                          </span>
                          <p className="font-handwriting text-xl sm:text-2xl text-stone-800 font-bold leading-relaxed line-clamp-4 relative z-10 whitespace-pre-line">
                            {item.wishes}
                          </p>
                        </div>
                      </div>

                      {/* Card Footer: Timestamp, Like, Next layer hint */}
                      <div className="pt-2 border-t border-stone-200/80 flex items-center justify-between text-xs text-stone-500">
                        <span className="text-[10px] font-medium text-stone-400">
                          {item.createdAt}
                        </span>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={(e) => handleToggleLike(item.id, e)}
                            className="p-1 rounded-full hover:bg-white text-stone-400 hover:text-rose-500 transition-colors"
                            title="Thả tim lưu lại"
                          >
                            <Heart
                              className={`w-4 h-4 ${
                                likedCardIds.has(item.id)
                                  ? paper.heartFill + ' scale-110'
                                  : 'text-stone-400'
                              }`}
                            />
                          </button>

                          {isTop && (
                            <button
                              type="button"
                              onClick={handleNextCard}
                              className="px-2.5 py-1 rounded-lg bg-white/90 hover:bg-white text-rose-600 font-bold text-[11px] shadow-2xs border border-rose-200 hover:border-rose-300 transition-all flex items-center gap-1 cursor-pointer"
                            >
                              <span>Lật lớp sau</span>
                              <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          )}
        </div>

        {/* Bottom Interactive Controls */}
        <div className="relative z-10 pt-2 border-t border-rose-200/60 flex flex-wrap items-center justify-between gap-2.5 text-xs">
          {isLidOpen ? (
            <>
              {/* Pagination indicator */}
              <div className="flex items-center gap-2 text-stone-600 font-medium">
                <span className="px-2.5 py-1 rounded-lg bg-white border border-rose-200 font-mono text-xs font-bold text-rose-600 shadow-2xs">
                  Lớp {activeCardIndex + 1} / {wishes.length}
                </span>
                <span className="text-[11px] text-stone-500 hidden sm:inline">
                  (Màu giấy của người gửi)
                </span>
              </div>

              {/* Action Buttons: Prev, Next, Shuffle & Close Lid */}
              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={handleShuffleCards}
                  title="Xáo trộn vị trí các lớp ngẫu nhiên"
                  className="px-3 py-1.5 rounded-xl bg-white hover:bg-rose-50 text-stone-700 border border-rose-200 font-semibold text-xs flex items-center gap-1 shadow-2xs transition-colors cursor-pointer"
                >
                  <Shuffle className="w-3.5 h-3.5 text-rose-500" />
                  <span className="hidden sm:inline">Xáo trộn</span>
                </button>

                <button
                  type="button"
                  onClick={handlePrevCard}
                  disabled={wishes.length <= 1}
                  className="p-1.5 rounded-xl bg-white hover:bg-rose-50 text-stone-700 border border-rose-200 font-semibold shadow-2xs transition-colors disabled:opacity-40 cursor-pointer"
                  title="Lớp trước"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleNextCard}
                  disabled={wishes.length <= 1}
                  className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-bold shadow-xs transition-all flex items-center gap-1 cursor-pointer disabled:opacity-40"
                  title="Lật lớp tiếp theo"
                >
                  <span>Lớp tiếp theo</span>
                  <ChevronRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleCloseLid}
                  className="px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium text-xs flex items-center gap-1 transition-colors cursor-pointer"
                  title="Đóng nắp hộp quà lại"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Đóng nắp</span>
                </button>
              </div>
            </>
          ) : (
            <div className="w-full flex items-center justify-between text-xs text-stone-500">
              <span>Hộp quà chung chứa {wishes.length} tấm thiệp lưu bút</span>
              <button
                type="button"
                onClick={handleOpenLid}
                className="font-bold text-rose-600 hover:text-rose-700"
              >
                Mở lại nắp hộp quà ✨
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
