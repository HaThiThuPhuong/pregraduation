import React, { useState, useEffect } from 'react';
import { RsvpRecord } from '../types';
import {
  Gift,
  Heart,
  Sparkles,
  Shuffle,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { soundManager } from '../utils/audio';
import { fireGiftPopConfetti } from '../utils/confetti';

interface GiftBoxesModalProps {
  isOpen: boolean;
  onClose: () => void;
  wishes: RsvpRecord[];
  newlyAddedId?: string | null;
  onOpenRsvpForm: () => void;
}

export const GiftBoxesModal: React.FC<GiftBoxesModalProps> = ({
  isOpen,
  onClose,
  wishes,
  newlyAddedId,
  onOpenRsvpForm,
}) => {
  // Box open or closed state - if there's a newly added wish, start opened
  const [isBoxOpen, setIsBoxOpen] = useState<boolean>(true);
  const [isOpening, setIsOpening] = useState<boolean>(false);

  // Active top card index
  const [activeCardIndex, setActiveCardIndex] = useState<number>(0);

  // Selected paper color filter: 'all' or specific
  const [selectedPaperColor, setSelectedPaperColor] = useState<
    'all' | 'pink' | 'rose' | 'peach' | 'lavender' | 'gold'
  >('all');

  // Liked cards set
  const [likedCardIds, setLikedCardIds] = useState<Set<string>>(new Set());

  // Shuffle seed
  const [shuffleSeed, setShuffleSeed] = useState<number>(0);

  // Detail modal for reading a single full card
  const [activeDetailCard, setActiveDetailCard] = useState<RsvpRecord | null>(null);

  // When modal opens or newlyAddedId changes, open the box and bring newly added card to front
  useEffect(() => {
    if (isOpen) {
      setIsBoxOpen(true);
      if (newlyAddedId) {
        const idx = wishes.findIndex((w) => w.id === newlyAddedId);
        if (idx >= 0) setActiveCardIndex(idx);
      }
    }
  }, [isOpen, newlyAddedId, wishes]);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleOpenBox = () => {
    setIsOpening(true);
    soundManager.playGiftOpenChime();
    setTimeout(() => {
      setIsBoxOpen(true);
      setIsOpening(false);
      soundManager.playSuccessFanfare();
      fireGiftPopConfetti(0.5, 0.45);
    }, 700);
  };

  const handleCloseBox = () => {
    soundManager.playChime();
    setIsBoxOpen(false);
    setIsOpening(false);
  };

  const handleShuffle = () => {
    soundManager.playChime();
    setShuffleSeed((prev) => prev + 1);
  };

  const handleNextCard = () => {
    if (displayWishes.length <= 1) return;
    soundManager.playChime();
    setActiveCardIndex((prev) => (prev + 1) % displayWishes.length);
  };

  const handlePrevCard = () => {
    if (displayWishes.length <= 1) return;
    soundManager.playChime();
    setActiveCardIndex((prev) => (prev - 1 + displayWishes.length) % displayWishes.length);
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

  // Filter wishes by color if selected
  const displayWishes =
    selectedPaperColor === 'all'
      ? wishes
      : wishes.filter((w) => w.boxColor === selectedPaperColor);

  const safeActiveIndex =
    displayWishes.length > 0 ? activeCardIndex % displayWishes.length : 0;

  // Visual styling for each paper color
  const getPaperColorStyle = (color?: string) => {
    switch (color) {
      case 'rose':
        return {
          name: 'Hồng Rose',
          bg: 'bg-gradient-to-br from-rose-50 via-rose-100/80 to-pink-50',
          border: 'border-rose-300',
          washiTape: 'bg-rose-300/90 border-x-2 border-dashed border-rose-400/50',
          tagBg: 'bg-rose-100 text-rose-700 border-rose-200',
          shadow: 'shadow-[0_20px_40px_-10px_rgba(244,63,94,0.28)]',
          accentColor: 'text-rose-600',
          heartFill: 'fill-rose-500 text-rose-500',
          icon: '🌹',
        };
      case 'pink':
        return {
          name: 'Hồng Pastel',
          bg: 'bg-gradient-to-br from-pink-50 via-pink-100/70 to-rose-50',
          border: 'border-pink-300',
          washiTape: 'bg-pink-300/90 border-x-2 border-dashed border-pink-400/50',
          tagBg: 'bg-pink-100 text-pink-700 border-pink-200',
          shadow: 'shadow-[0_20px_40px_-10px_rgba(236,72,153,0.28)]',
          accentColor: 'text-pink-600',
          heartFill: 'fill-pink-500 text-pink-500',
          icon: '🌸',
        };
      case 'peach':
        return {
          name: 'Cam Đào',
          bg: 'bg-gradient-to-br from-amber-50 via-orange-100/70 to-rose-50',
          border: 'border-orange-300',
          washiTape: 'bg-orange-300/90 border-x-2 border-dashed border-orange-400/50',
          tagBg: 'bg-orange-100 text-orange-800 border-orange-200',
          shadow: 'shadow-[0_20px_40px_-10px_rgba(249,115,22,0.28)]',
          accentColor: 'text-orange-600',
          heartFill: 'fill-orange-500 text-orange-500',
          icon: '🍑',
        };
      case 'lavender':
        return {
          name: 'Tím Lavender',
          bg: 'bg-gradient-to-br from-purple-50 via-violet-100/70 to-pink-50',
          border: 'border-purple-300',
          washiTape: 'bg-purple-300/90 border-x-2 border-dashed border-purple-400/50',
          tagBg: 'bg-purple-100 text-purple-800 border-purple-200',
          shadow: 'shadow-[0_20px_40px_-10px_rgba(168,85,247,0.28)]',
          accentColor: 'text-purple-600',
          heartFill: 'fill-purple-500 text-purple-500',
          icon: '💜',
        };
      case 'gold':
      default:
        return {
          name: 'Vàng Kim',
          bg: 'bg-gradient-to-br from-amber-50 via-yellow-100/75 to-amber-50',
          border: 'border-amber-300',
          washiTape: 'bg-amber-300/90 border-x-2 border-dashed border-amber-400/50',
          tagBg: 'bg-amber-100 text-amber-900 border-amber-200',
          shadow: 'shadow-[0_20px_40px_-10px_rgba(234,179,8,0.28)]',
          accentColor: 'text-amber-700',
          heartFill: 'fill-amber-500 text-amber-500',
          icon: '✨',
        };
    }
  };

  // Randomized layer transform offsets
  const cardTransforms = [
    { x: 0, y: 0, rotate: 0, scale: 1 },
    { x: 12, y: 14, rotate: 4.5, scale: 0.96 },
    { x: -14, y: 22, rotate: -5, scale: 0.93 },
    { x: 18, y: 30, rotate: 7, scale: 0.9 },
    { x: -16, y: 38, rotate: -7.5, scale: 0.87 },
    { x: 8, y: 46, rotate: 3, scale: 0.84 },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-stone-950/75 backdrop-blur-md animate-fadeIn">
      {/* Modal Dialog Container */}
      <div className="bg-gradient-to-b from-rose-50/95 via-pink-50/90 to-white w-full max-w-4xl max-h-[92dvh] rounded-[2rem] sm:rounded-[2.5rem] border-2 border-rose-200/90 shadow-2xl flex flex-col overflow-hidden relative">
        {/* Modal Top Bar */}
        <div className="px-5 sm:px-8 pt-5 pb-3 border-b border-rose-100 flex items-center justify-between gap-3 shrink-0 bg-white/70 backdrop-blur-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-rose-500 to-pink-500 text-white flex items-center justify-center shadow-xs shrink-0">
              <Gift className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-lg sm:text-xl font-normal font-wavy text-rose-700 tracking-wide truncate">
                  Hộp Quà Kỷ Niệm Chung
                </span>
                <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-extrabold shadow-2xs shrink-0">
                  {wishes.length} lời chúc 💌
                </span>
              </div>
              <p className="text-[11px] text-stone-500 truncate">
                Lá thư yêu thương lưu bút gửi tặng tân cử nhân
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenRsvpForm();
              }}
              className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white text-xs font-bold shadow-2xs transition-all flex items-center gap-1 cursor-pointer"
            >
              <Heart className="w-3.5 h-3.5 fill-current" />
              <span className="hidden sm:inline">Xác nhận tham dự</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              title="Đóng hộp quà"
              className="p-2 rounded-full bg-stone-100 hover:bg-rose-100 text-stone-500 hover:text-stone-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body: Scrollable Stage */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-5 flex flex-col items-center">
          {/* Color Filter Palette */}
          <div className="w-full max-w-xl mx-auto mb-4 text-center">
            <div className="flex items-center justify-center gap-1.5 flex-wrap">
              <span className="text-[11px] font-bold text-stone-500 mr-1">Lọc màu giấy:</span>
              <button
                onClick={() => {
                  setSelectedPaperColor('all');
                  setActiveCardIndex(0);
                }}
                className={`px-2.5 py-1 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                  selectedPaperColor === 'all'
                    ? 'bg-stone-800 text-white border-stone-800 shadow-2xs'
                    : 'bg-white text-stone-600 border-stone-200 hover:border-stone-400'
                }`}
              >
                Tất cả ({wishes.length})
              </button>
              {(['rose', 'pink', 'peach', 'lavender', 'gold'] as const).map((color) => {
                const p = getPaperColorStyle(color);
                const isSelected = selectedPaperColor === color;
                const count = wishes.filter((w) => w.boxColor === color).length;
                return (
                  <button
                    key={color}
                    onClick={() => {
                      setSelectedPaperColor(color);
                      setActiveCardIndex(0);
                    }}
                    title={`Giấy ${p.name} (${count})`}
                    className={`px-2 py-1 text-xs font-bold rounded-lg border flex items-center gap-1.5 transition-all cursor-pointer ${
                      isSelected
                        ? 'ring-2 ring-rose-500 bg-white border-rose-300 shadow-2xs'
                        : 'bg-white text-stone-600 border-stone-200 hover:border-stone-400'
                    }`}
                  >
                    <span className="text-xs">{p.icon}</span>
                    <span className="hidden sm:inline text-[11px]">{p.name}</span>
                    <span className="text-[10px] text-stone-400">({count})</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3D Gift Box Stage */}
          <div className="relative w-full flex-1 flex flex-col items-center justify-center my-1 min-h-[clamp(300px,46dvh,420px)]">
            {!isBoxOpen ? (
              /* Closed Box View */
              <div
                onClick={handleOpenBox}
                className={`cursor-pointer group flex flex-col items-center justify-center p-8 bg-white/95 hover:bg-rose-50/90 border-2 border-rose-200 hover:border-rose-400 rounded-[2.5rem] transition-all duration-300 max-w-md w-full relative select-none ${
                  isOpening ? 'scale-105 pointer-events-none' : 'box-pulse-glow hover:scale-102 hover:shadow-2xl'
                }`}
              >
                <div className="mb-3">
                  <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xs font-bold shadow-md">
                    <Sparkles className={`w-3.5 h-3.5 text-amber-300 ${isOpening ? 'animate-spin' : ''}`} />
                    <span>{isOpening ? 'Đang mở nắp hộp quà... ✨' : 'Chạm Để Mở Chiếc Hộp Quà Chung 🎁'}</span>
                  </span>
                </div>

                <div
                  className={`relative w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center my-3 ${
                    isOpening ? 'animate-gift-shake' : 'hover-gift-wobble'
                  }`}
                >
                  <div
                    className={`absolute inset-0 rounded-full transition-all duration-500 ${
                      isOpening
                        ? 'bg-amber-400/40 blur-2xl scale-125'
                        : 'bg-rose-400/25 blur-xl group-hover:bg-rose-400/45'
                    }`}
                  />

                  {/* Golden Light Burst emerging when opening */}
                  {isOpening && (
                    <div className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none">
                      <div className="w-40 h-40 rounded-full bg-gradient-to-tr from-amber-300 via-yellow-200 to-white animate-light-burst opacity-90 blur-md" />
                      <div className="absolute text-3xl animate-bounce">✨</div>
                      <div className="absolute -top-4 text-2xl animate-float">🎉</div>
                      <div className="absolute -bottom-2 text-2xl animate-ping">💖</div>
                    </div>
                  )}

                  {/* Box Base Body */}
                  <div className="absolute bottom-2 w-36 sm:w-40 h-32 sm:h-36 rounded-3xl bg-gradient-to-br from-rose-500 via-pink-500 to-rose-600 shadow-2xl border-2 border-white/60 overflow-hidden z-10">
                    <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-8 bg-gradient-to-b from-amber-300 via-yellow-200 to-amber-400 shadow-sm" />
                    <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-8 bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 shadow-sm" />
                  </div>

                  {/* Box Lid & Big Satin Bow */}
                  <div
                    className={`absolute top-8 sm:top-6 w-40 sm:w-44 h-14 rounded-2xl bg-gradient-to-r from-rose-600 via-pink-500 to-rose-600 shadow-xl border-2 border-white/70 z-20 ${
                      isOpening ? 'animate-lid-fly' : 'group-hover:-translate-y-2 transition-transform duration-300'
                    }`}
                  >
                    <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-8 bg-gradient-to-b from-amber-300 to-amber-400 shadow-xs" />
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex items-center justify-center">
                      <div className="w-9 h-7 rounded-full bg-gradient-to-l from-amber-400 to-yellow-200 shadow-md border border-white/50 -rotate-25 -mr-2" />
                      <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-amber-500 via-yellow-300 to-amber-400 shadow-lg border border-white z-10 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-white" />
                      </div>
                      <div className="w-9 h-7 rounded-full bg-gradient-to-r from-amber-400 to-yellow-200 shadow-md border border-white/50 rotate-25 -ml-2" />
                    </div>
                  </div>

                  <div className="absolute -top-2 -left-2 text-xl animate-float">✨</div>
                  <div className="absolute -bottom-1 -right-2 text-xl animate-float" style={{ animationDelay: '1.2s' }}>🌸</div>
                </div>

                <h3 className="text-base sm:text-lg font-black text-stone-900 mt-2">
                  {isOpening ? 'Đang mở nắp hộp...' : 'Nhấn vào để mở nắp hộp quà 🎁'}
                </h3>
                <p className="text-xs text-stone-500 mt-1 max-w-xs text-center font-medium">
                  {`Chứa đựng ${wishes.length} lá thư chúc mừng từ người thân và bạn bè`}
                </p>

                <button
                  type="button"
                  disabled={isOpening}
                  className="mt-3 px-6 py-2 rounded-full bg-gradient-to-r from-rose-600 via-pink-600 to-rose-500 text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer"
                >
                  <Gift className="w-4 h-4" />
                  <span>{isOpening ? 'Đang mở hộp quà...' : 'Mở Hộp Quà Ngay 💖'}</span>
                </button>
              </div>
            ) : (
              /* Opened Box View: Layered Stack of Cards */
              <div className="relative w-full max-w-lg flex flex-col items-center animate-note-emerge">
                {/* Visual Box Lid at top corner */}
                <button
                  type="button"
                  onClick={handleCloseBox}
                  title="Nhấn để đóng nắp hộp quà"
                  className="absolute -top-7 -right-2 sm:-right-4 z-35 rotate-12 select-none cursor-pointer flex items-center gap-1.5 px-3 py-1 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 text-white text-[11px] font-bold shadow-md border border-white/60 hover:scale-105 active:scale-95 transition-all"
                >
                  <Gift className="w-3.5 h-3.5" />
                  <span>Đóng Nắp 📦</span>
                </button>

                {/* Stack of Cards */}
                <div className="relative w-full h-[clamp(280px,44dvh,380px)] flex items-center justify-center">
                  <div className="absolute -bottom-4 w-48 sm:w-56 h-12 rounded-b-3xl bg-gradient-to-br from-rose-500/80 via-pink-500/70 to-rose-600/80 border-b-2 border-x-2 border-white/40 shadow-xl opacity-60 pointer-events-none z-0 flex items-center justify-center">
                    <div className="w-7 h-full bg-amber-300/60 shadow-2xs" />
                    <span className="absolute bottom-1 text-[9px] font-bold text-white/90 drop-shadow-xs">🎁 Chiếc Hộp Quà Kỷ Niệm</span>
                  </div>

                  {displayWishes.length === 0 ? (
                    <div className="text-center py-10 px-8 bg-white/95 backdrop-blur-md rounded-3xl border-2 border-rose-200/80 shadow-md max-w-sm mx-auto animate-fadeIn z-10">
                      <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-tr from-pink-100 to-rose-100 flex items-center justify-center text-2xl shadow-inner mb-3">
                        💌
                      </div>
                      <h4 className="text-stone-900 font-bold text-sm sm:text-base">
                        {wishes.length === 0
                          ? 'Hộp quà hiện đang trống'
                          : 'Chưa có lá thư nào với màu giấy này'}
                      </h4>
                      <p className="text-stone-500 text-xs mt-1 leading-relaxed">
                        {wishes.length === 0
                          ? 'Hãy là người đầu tiên gửi lá thư chúc mừng ngọt ngào đến Phương nhé!'
                          : 'Bạn có thể chọn màu giấy khác hoặc xem tất cả các màu.'}
                      </p>
                      {wishes.length === 0 ? (
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onOpenRsvpForm();
                          }}
                          className="mt-4 px-5 py-2 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white text-xs font-bold shadow-md hover:scale-105 transition-all cursor-pointer inline-flex items-center gap-1.5"
                        >
                          <Heart className="w-3.5 h-3.5 fill-current" />
                          <span>Gửi lá thư đầu tiên 💌</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSelectedPaperColor('all')}
                          className="mt-4 px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold cursor-pointer"
                        >
                          Xem tất cả các màu
                        </button>
                      )}
                    </div>
                  ) : (
                    Array.from({ length: Math.min(displayWishes.length, 6) }).map((_, i) => {
                      const cardIndex = (safeActiveIndex + i) % displayWishes.length;
                      const item = displayWishes[cardIndex];
                      const paper = getPaperColorStyle(item.boxColor);
                      const isTop = i === 0;
                      const tfIndex = (i + shuffleSeed) % cardTransforms.length;
                      const tf = cardTransforms[tfIndex];

                      const zIndex = 25 - i;
                      const style: React.CSSProperties = isTop
                        ? {
                            transform: `translate(0px, 0px) rotate(${((shuffleSeed % 5) - 2) * 1.5}deg)`,
                            zIndex: 30,
                            transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                          }
                        : {
                            transform: `translate(${tf.x}px, ${tf.y}px) rotate(${tf.rotate}deg) scale(${tf.scale})`,
                            zIndex,
                            opacity: Math.max(0.4, 1 - i * 0.14),
                            pointerEvents: i === 1 ? 'auto' : 'none',
                            transition: 'all 0.4s ease-out',
                          };

                      const isLiked = likedCardIds.has(item.id);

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
                          className={`absolute w-[min(84vw,390px)] h-[clamp(260px,40dvh,350px)] rounded-[2rem] sm:rounded-[2.5rem] p-4 sm:p-6 select-none ${
                            paper.bg
                          } border-2 ${paper.border} ${paper.shadow} ${
                            isTop
                              ? 'cursor-default ring-1 ring-white/60'
                              : 'cursor-pointer hover:opacity-100 hover:scale-98'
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

                          {/* Top Info: Sender & Attendance */}
                          <div>
                            <div className="flex items-start justify-between gap-2 pt-1 mb-2">
                              <div>
                                <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block">
                                  Người gửi:
                                </span>
                                <h4 className="text-base sm:text-xl font-black text-stone-900 leading-tight">
                                  {item.name}
                                </h4>
                              </div>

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

                            {/* Handwritten Wish Text Box */}
                            <div
                              onClick={() => {
                                if (isTop) setActiveDetailCard(item);
                              }}
                              className="p-3 sm:p-4 rounded-2xl bg-white/80 backdrop-blur-xs border border-stone-200/70 shadow-inner relative overflow-hidden my-1 cursor-pointer hover:bg-white/95 transition-colors group"
                              title="Chạm để xem toàn bộ lời chúc"
                            >
                              <span className="absolute top-0 right-2 text-3xl font-serif-display text-rose-200/60 select-none pointer-events-none">
                                “
                              </span>
                              <p className="font-handwriting text-xl sm:text-2xl text-stone-800 font-bold leading-relaxed line-clamp-4 relative z-10 whitespace-pre-line">
                                {item.wishes}
                              </p>
                            </div>
                          </div>

                          {/* Card Footer: Timestamp, Like, Next Layer */}
                          <div className="pt-2 border-t border-stone-200/80 flex items-center justify-between text-xs text-stone-500">
                            <span className="text-[10px] font-medium text-stone-400">
                              {item.createdAt}
                            </span>

                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={(e) => handleToggleLike(item.id, e)}
                                className="p-1.5 rounded-full hover:bg-white text-stone-400 hover:text-rose-500 transition-colors cursor-pointer"
                                title="Thả tim lưu lại"
                              >
                                <Heart
                                  className={`w-4 h-4 ${
                                    isLiked ? paper.heartFill + ' scale-110' : 'text-stone-400'
                                  }`}
                                />
                              </button>

                              {isTop && (
                                <button
                                  type="button"
                                  onClick={handleNextCard}
                                  className="px-3 py-1 rounded-xl bg-white hover:bg-rose-50 text-rose-600 font-bold text-xs shadow-2xs border border-rose-200 hover:border-rose-300 transition-all flex items-center gap-1 cursor-pointer"
                                >
                                  <span>Lật lớp sau</span>
                                  <ChevronRight className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Bottom Navigator for Stack */}
                {displayWishes.length > 0 && (
                  <div className="mt-3 flex flex-wrap items-center justify-center gap-2 bg-white/95 backdrop-blur-xs px-4 py-2 rounded-2xl border border-rose-200 shadow-md">
                    <span className="px-2.5 py-1 rounded-lg bg-rose-50 border border-rose-200 font-mono text-xs font-bold text-rose-600">
                      Lớp {safeActiveIndex + 1} / {displayWishes.length}
                    </span>

                    <div className="h-4 w-px bg-rose-200" />

                    <button
                      type="button"
                      onClick={handleShuffle}
                      title="Xáo trộn ngẫu nhiên thứ tự các lớp"
                      className="px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-rose-100 text-stone-700 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <Shuffle className="w-3.5 h-3.5 text-rose-500" />
                      <span>Xáo trộn</span>
                    </button>

                    <button
                      type="button"
                      onClick={handlePrevCard}
                      disabled={displayWishes.length <= 1}
                      className="p-1 rounded-lg bg-stone-100 hover:bg-rose-100 text-stone-700 text-xs transition-colors disabled:opacity-40 cursor-pointer"
                      title="Lớp trước"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={handleNextCard}
                      disabled={displayWishes.length <= 1}
                      className="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-1 transition-colors disabled:opacity-40 cursor-pointer"
                      title="Lớp tiếp theo"
                    >
                      <span>Lớp tiếp theo</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-4 sm:px-6 py-3 border-t border-rose-100 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 bg-white/60">
          <span>💌 Chiếc hộp quà kỷ niệm lưu giữ khoảnh khắc thanh xuân rực rỡ</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold transition-colors cursor-pointer ml-auto"
          >
            Đóng lại
          </button>
        </div>
      </div>

      {/* Detail Full Card Reading View Modal */}
      {activeDetailCard && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          {(() => {
            const paper = getPaperColorStyle(activeDetailCard.boxColor);
            const isLiked = likedCardIds.has(activeDetailCard.id);
            return (
              <div
                className={`max-w-lg w-full max-h-[90dvh] overflow-y-auto rounded-[2rem] sm:rounded-[2.5rem] p-5 sm:p-8 ${paper.bg} border-2 ${paper.border} ${paper.shadow} relative text-left`}
              >
                <div
                  className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-0.5 ${paper.washiTape} shadow-xs rounded-xs flex items-center justify-center`}
                >
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-stone-800">
                    {paper.name} {paper.icon}
                  </span>
                </div>

                <button
                  onClick={() => setActiveDetailCard(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-white/90 hover:bg-white text-stone-500 hover:text-stone-800 transition-colors shadow-2xs border border-rose-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-3 mb-4 mt-2">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-500 to-pink-500 text-white flex items-center justify-center shadow-md text-xl">
                    {paper.icon}
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-rose-600 uppercase tracking-wider">
                      Lá Thư Lời Chúc Từ
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-stone-900">
                      {activeDetailCard.name}
                    </h3>
                  </div>
                </div>

                <div className="mb-4">
                  {activeDetailCard.attendance === 'yes' && (
                    <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-200 shadow-2xs">
                      <span>🎉</span>
                      <span>Tôi nhất định sẽ tham dự</span>
                    </div>
                  )}
                  {activeDetailCard.attendance === 'maybe' && (
                    <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold border border-amber-200 shadow-2xs">
                      <span>💭</span>
                      <span>Mình vẫn đang còn phân vân</span>
                    </div>
                  )}
                  {activeDetailCard.attendance === 'no' && (
                    <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-stone-100 text-stone-700 text-xs font-bold border border-stone-200 shadow-2xs">
                      <span>💌</span>
                      <span>Xin lỗi mình bận mất rồi</span>
                    </div>
                  )}
                </div>

                <div className="p-5 sm:p-6 rounded-2xl bg-white/90 border border-stone-200/80 shadow-inner relative overflow-hidden">
                  <div className="absolute top-2 right-3 text-4xl text-rose-100 font-serif-display select-none">
                    “
                  </div>
                  <p className="font-handwriting text-2xl sm:text-3xl text-stone-800 font-bold leading-relaxed relative z-10 whitespace-pre-line">
                    {activeDetailCard.wishes}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-stone-200/70 text-xs text-stone-500">
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-rose-500" />
                    <span>Gửi lúc: {activeDetailCard.createdAt}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        handleToggleLike(activeDetailCard.id, e);
                      }}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-2xs cursor-pointer ${
                        isLiked
                          ? 'bg-rose-500 text-white'
                          : 'bg-white text-stone-700 border border-stone-200 hover:border-rose-300'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-white' : 'text-rose-500'}`} />
                      <span>{isLiked ? 'Đã thả tim 💕' : 'Thả tim'}</span>
                    </button>

                    <button
                      onClick={() => setActiveDetailCard(null)}
                      className="px-4 py-2 rounded-xl bg-stone-800 text-white text-xs font-bold hover:bg-stone-900 transition-all cursor-pointer"
                    >
                      Đóng
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
};
