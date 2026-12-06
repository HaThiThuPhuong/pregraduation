import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Calendar, Clock, Heart, MapPin, Music } from 'lucide-react';
import { PartyInfo } from '../types';
import { soundManager, BGM_TRACK_TITLE } from '../utils/audio';
import { fireCelebrationConfetti } from '../utils/confetti';

interface OpeningCurtainScreenProps {
  partyInfo: PartyInfo;
  openingPhotos?: [string, string];
  onComplete: () => void;
}

export const OpeningCurtainScreen: React.FC<OpeningCurtainScreenProps> = ({
  partyInfo,
  openingPhotos,
  onComplete,
}) => {
  // 'sealed' -> closed envelope; 'unfolding' -> flap lifts + card rises out; 'exiting' -> bloom into main page
  const [phase, setPhase] = useState<'sealed' | 'unfolding' | 'exiting'>('sealed');
  const [flapBehindCard, setFlapBehindCard] = useState(false);
  const [cardEmerged, setCardEmerged] = useState(false);
  const [fitScale, setFitScale] = useState(1);
  const [cardBounds, setCardBounds] = useState<{ w: number; h: number } | null>(null);

  const viewportRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const hasStartedUnfold = useRef(false);
  const hasEntered = useRef(false);
  const timersRef = useRef<number[]>([]);

  const updateFitScale = useCallback(() => {
    const vp = viewportRef.current;
    const card = cardRef.current;
    if (!vp || !card) return;

    const naturalW = card.offsetWidth;
    const naturalH = card.offsetHeight;
    if (!naturalW || !naturalH) return;

    const vpW = vp.clientWidth;
    const vpH = vp.clientHeight;
    const padX = vpW < 640 ? 16 : 32;
    const padY = vpH < 640 ? 16 : 28;

    const availW = Math.max(220, vpW - padX);
    const availH = Math.max(220, vpH - padY);
    const nextScale = Math.max(0.32, Math.min(1, availW / naturalW, availH / naturalH));
    const roundedScale = Math.round(nextScale * 1000) / 1000;

    setCardBounds((prev) =>
      prev && prev.w === naturalW && prev.h === naturalH ? prev : { w: naturalW, h: naturalH }
    );
    setFitScale((prev) => (Math.abs(prev - roundedScale) > 0.002 ? roundedScale : prev));
  }, []);

  useLayoutEffect(() => {
    updateFitScale();
    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) updateFitScale();
      });
    }

    const ro = new ResizeObserver(() => {
      updateFitScale();
    });
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (cardRef.current) ro.observe(cardRef.current);

    window.addEventListener('resize', updateFitScale);
    window.visualViewport?.addEventListener('resize', updateFitScale);

    return () => {
      cancelled = true;
      ro.disconnect();
      window.removeEventListener('resize', updateFitScale);
      window.visualViewport?.removeEventListener('resize', updateFitScale);
    };
  }, [updateFitScale]);

  useEffect(() => {
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, []);

  const avatarCutoutSrc = partyInfo.avatarCutoutUrl || '/images/avatar-cutout.png';
  const leftPolaroid = openingPhotos?.[0] || '/images/photo-1.jpg';
  const rightPolaroid = openingPhotos?.[1] || '/images/photo-2.jpg';

  const clearAllTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const startUnfoldSequence = () => {
    if (hasStartedUnfold.current) return;
    hasStartedUnfold.current = true;

    setPhase('unfolding');
    soundManager.playOpeningReveal();

    // 1. Switch flap z-index behind the card cleanly as it passes 90deg mid-flip
    const tFlap = window.setTimeout(() => {
      setFlapBehindCard(true);
    }, 720);

    // 2. Slowly slide portrait + polaroids upward out of the open envelope
    const tCard = window.setTimeout(() => {
      setCardEmerged(true);
      fireCelebrationConfetti();
    }, 620);

    // 3. Second celebration sparkle once card fully rises
    const tConfetti2 = window.setTimeout(() => {
      fireCelebrationConfetti();
    }, 1950);

    // 4. Hold cleanly so guests can enjoy the animation & read details before entering Graduation Party
    const tAutoEnter = window.setTimeout(() => {
      enterMainPage();
    }, 7600);

    timersRef.current.push(tFlap, tCard, tConfetti2, tAutoEnter);
  };

  const enterMainPage = () => {
    if (hasEntered.current) return;
    hasEntered.current = true;

    soundManager.startBackgroundMusic();
    fireCelebrationConfetti();
    setPhase('exiting');

    const tDone = window.setTimeout(() => {
      onComplete();
    }, 1150);
    timersRef.current.push(tDone);
  };

  // Automatically start music, unfold the opening screen, and transition into the Graduation Party page
  useEffect(() => {
    soundManager.startBackgroundMusic();

    const autoStart = window.setTimeout(() => {
      startUnfoldSequence();
    }, 950);

    return () => {
      window.clearTimeout(autoStart);
      clearAllTimers();
    };
  }, []);

  const handleUserInteraction = () => {
    soundManager.startBackgroundMusic();

    if (!hasStartedUnfold.current) {
      startUnfoldSequence();
      return;
    }

    if (cardEmerged) {
      enterMainPage();
    }
  };

  const isFlapOpen = phase === 'unfolding' || phase === 'exiting';
  const isExiting = phase === 'exiting';

  return (
    <div
      ref={viewportRef}
      onClick={handleUserInteraction}
      className={`fixed inset-0 h-dvh w-screen z-50 overflow-hidden overscroll-none touch-none select-none cursor-pointer flex items-center justify-center p-2 sm:p-4 bg-gradient-to-br from-rose-200 via-pink-200 to-rose-300 transition-all duration-[1050ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isExiting ? 'opacity-0 scale-110 pointer-events-none' : 'opacity-100 scale-100'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Thư mời Tốt Nghiệp - Phong thư đang mở"
    >
      {/* Warm celebration bloom on final reveal */}
      <div
        className={`fixed inset-0 pointer-events-none transition-opacity duration-700 z-40 ${
          isExiting ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[36rem] h-[36rem] rounded-full bg-gradient-to-tr from-amber-200/70 via-rose-200/60 to-white/80 blur-3xl animate-light-burst" />
      </div>

      {/* Exact-sized fit wrapper so the entire opening poster always stays 100% on-screen with zero scrolling */}
      <div
        className="relative flex items-center justify-center shrink-0"
        style={
          cardBounds
            ? {
                width: `${cardBounds.w * fitScale}px`,
                height: `${cardBounds.h * fitScale}px`,
              }
            : undefined
        }
      >
        {/* Framed Vertical-Striped Poster Card (Pink Theme) */}
        <div
          ref={cardRef}
          className="relative shrink-0 w-[min(92vw,450px)] rounded-2xl overflow-hidden shadow-[0_24px_60px_-12px_rgba(159,18,57,0.35)] border-[5px] sm:border-[8px] border-rose-400 flex flex-col"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, #ffd6e4 0px, #ffd6e4 24px, #ffe6f0 24px, #ffe6f0 48px)',
            transform: fitScale < 1 ? `scale(${fitScale})` : undefined,
            transformOrigin: 'center center',
          }}
        >
        {/* TOP PIXEL HUD BAR */}
        <div className="px-3.5 sm:px-4 pt-2.5 sm:pt-3.5 pb-1 flex items-center justify-between relative z-20">
          <div className="flex items-center">
            <svg
              viewBox="0 0 18 16"
              className="w-5 h-5 sm:w-6 sm:h-6 -mr-1.5 z-10 drop-shadow-xs shrink-0"
              aria-hidden="true"
            >
              <path
                d="M3 1h3v1h2v1h2V2h2V1h3v1h2v4h-1v2h-1v2h-2v2h-2v2H8v-1H6v-2H4v-2H3V8H2V6H1V2h2V1z"
                fill="#4c0519"
              />
              <path
                d="M3 2h3v1h2v1h2V3h2V2h3v1h1v3h-1v2h-1v2h-2v2h-2v1H8v-1H6v-2H4V8H3V6H2V3h1V2z"
                fill="#f43f5e"
              />
              <rect x="4" y="4" width="2" height="2" fill="#fda4af" />
            </svg>
            <div className="w-[clamp(5.5rem,24vw,8rem)] h-3 sm:h-3.5 bg-rose-100/90 border-2 border-[#881337] rounded-r-sm overflow-hidden p-[1px]">
              <div
                className="h-full bg-gradient-to-r from-rose-500 to-pink-500 origin-left"
                style={{
                  animation: 'introProgressScale 8.5s linear forwards',
                }}
              />
            </div>
          </div>

          <div className="flex items-center gap-1" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <svg key={i} viewBox="0 0 18 16" className="w-4 h-4 sm:w-5 sm:h-5 drop-shadow-xs">
                <path
                  d="M3 1h3v1h2v1h2V2h2V1h3v1h2v4h-1v2h-1v2h-2v2h-2v2H8v-1H6v-2H4v-2H3V8H2V6H1V2h2V1z"
                  fill="#292524"
                />
                <path
                  d="M3 2h3v1h2v1h2V3h2V2h3v1h1v3h-1v2h-1v2h-2v2h-2v1H8v-1H6v-2H4V8H3V6H2V3h1V2z"
                  fill="#ef4444"
                />
                <rect x="4" y="4" width="2" height="2" fill="#fca5a5" />
              </svg>
            ))}
          </div>
        </div>

        {/* TITLE: "Thư mời TỐT NGHIỆP" (appears as envelope opens) */}
        <div
          className={`px-3 pt-0.5 pb-1 text-center relative z-30 -mb-[clamp(0.6rem,2dvh,1.25rem)] transition-all duration-[1300ms] delay-300 ease-out ${
            cardEmerged ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-95 pointer-events-none'
          }`}
        >
          <div className="inline-flex items-baseline justify-center gap-1.5 sm:gap-2 flex-wrap">
            <span
              className="text-[clamp(1.05rem,3.6vw,1.5rem)] font-black text-white tracking-tight"
              style={{
                paintOrder: 'stroke fill',
                WebkitTextStroke: '4.5px #efb459',
                textShadow: '0 2px 0 rgba(55, 65, 81, 0.25)',
              }}
            >
              Thư mời
            </span>
            <span
              className="text-[clamp(1.5rem,5.8vw,2.35rem)] font-black text-[#e11d48] tracking-tight uppercase"
              style={{
                paintOrder: 'stroke fill',
                WebkitTextStroke: '6px #fef0c7',
                textShadow: '0 3px 0 rgba(159, 18, 57, 0.2)',
              }}
            >
              TỐT NGHIỆP
            </span>
          </div>
        </div>

        {/* CENTER COLLAGE STAGE */}
        <div className="relative px-[clamp(0.85rem,3.5vw,1.75rem)] pt-1.5 pb-[clamp(0.65rem,1.8dvh,1rem)] flex-1 flex flex-col items-center">
          {/* Floating Doodle Stars */}
          <svg
            viewBox="0 0 28 28"
            className={`absolute left-2.5 top-[34%] w-4 h-4 sm:w-5 sm:h-5 z-20 transition-all duration-700 ${
              cardEmerged ? 'opacity-100 scale-100 animate-float' : 'opacity-0 scale-50'
            }`}
            aria-hidden="true"
          >
            <polygon
              points="14,2 17.5,9.5 26,10.5 19.5,16.5 21,25 14,21 7,25 8.5,16.5 2,10.5 10.5,9.5"
              fill="#facc15"
              stroke="#292524"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
          <svg
            viewBox="0 0 28 28"
            className={`absolute left-2 bottom-[24%] w-5 h-5 sm:w-6 sm:h-6 z-20 -rotate-12 transition-all duration-700 delay-150 ${
              cardEmerged ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
            }`}
            aria-hidden="true"
          >
            <polygon
              points="14,2 17.5,9.5 26,10.5 19.5,16.5 21,25 14,21 7,25 8.5,16.5 2,10.5 10.5,9.5"
              fill="#fbcfe8"
              stroke="#292524"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
          <svg
            viewBox="0 0 28 28"
            className={`absolute right-2.5 top-[22%] w-5 h-5 sm:w-6 sm:h-6 z-20 rotate-12 transition-all duration-700 delay-100 ${
              cardEmerged ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
            }`}
            aria-hidden="true"
          >
            <polygon
              points="14,2 17.5,9.5 26,10.5 19.5,16.5 21,25 14,21 7,25 8.5,16.5 2,10.5 10.5,9.5"
              fill="#fbcfe8"
              stroke="#292524"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
          <svg
            viewBox="0 0 28 28"
            className={`absolute right-1.5 top-[41%] w-6 h-6 sm:w-8 sm:h-8 z-20 rotate-6 transition-all duration-700 delay-200 ${
              cardEmerged ? 'opacity-100 scale-100 animate-float' : 'opacity-0 scale-50'
            }`}
            style={{ animationDelay: '0.8s' }}
            aria-hidden="true"
          >
            <polygon
              points="14,2 17.5,9.5 26,10.5 19.5,16.5 21,25 14,21 7,25 8.5,16.5 2,10.5 10.5,9.5"
              fill="#fde047"
              stroke="#292524"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
          <svg
            viewBox="0 0 28 28"
            className={`absolute right-2 bottom-[20%] w-5 h-5 sm:w-6 sm:h-6 z-20 -rotate-6 transition-all duration-700 delay-150 ${
              cardEmerged ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
            }`}
            aria-hidden="true"
          >
            <polygon
              points="14,2 17.5,9.5 26,10.5 19.5,16.5 21,25 14,21 7,25 8.5,16.5 2,10.5 10.5,9.5"
              fill="#fde047"
              stroke="#292524"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>

          {/* RISING INNER CARD (co giãn mượt theo chiều rộng & chiều cao khung hình) */}
          <div
            className={`relative w-[86%] rounded-2xl border-[3px] border-[#f6c46f] shadow-md pt-[clamp(0.75rem,2dvh,1.25rem)] pb-[clamp(1.25rem,3.5dvh,2.5rem)] px-2 overflow-visible z-20 transition-all duration-[2000ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              cardEmerged
                ? 'translate-y-0 opacity-100 scale-100'
                : 'translate-y-36 sm:translate-y-44 opacity-0 scale-90'
            }`}
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, #feeec6 0px, #feeec6 14px, #fff6dd 14px, #fff6dd 28px)',
            }}
          >
            {/* Playfully tilted & scattered Y2K stickers across left & right */}
            <span
              className="absolute top-2.5 left-2 sm:left-3 z-30 -rotate-[14deg] px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-lg border-2 border-white/95 bg-[#f7c873]/90 text-white text-[11px] sm:text-sm font-black tracking-wider shadow-sm pointer-events-none"
            >
              MEITU
            </span>

            <span
              className="absolute top-4 right-2.5 sm:right-4 z-30 rotate-[15deg] px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-lg border-2 border-white/95 bg-[#f7c873]/90 text-white text-[11px] sm:text-sm font-black tracking-wider shadow-sm pointer-events-none"
            >
              OK
            </span>

            {/* Enlarged LIKE ♥ Speech Bubble tilted playfully on the left edge */}
            <div className="absolute top-[22%] -left-2.5 sm:-left-4 z-35 -rotate-[7deg] bg-[#f07d86] border-2 border-stone-900 rounded-2xl px-3 sm:px-4 py-1.5 sm:py-2 shadow-md flex items-center gap-1.5 text-white pointer-events-none">
              <span className="text-[clamp(0.95rem,3.6vw,1.35rem)] font-black tracking-wide leading-none">
                LIKE
              </span>
              <Heart className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.2] stroke-stone-900 fill-[#fb7185]" />
              <div className="absolute -bottom-2 right-3.5 w-3 h-3 bg-[#f07d86] border-r-2 border-b-2 border-stone-900 rotate-45" />
            </div>

            {/* Right-side decorative outlined heart + pixel sparkles */}
            <div
              className="absolute top-[22%] right-2.5 sm:right-3 z-20 rotate-[10deg] flex flex-col items-end gap-1.5 pointer-events-none"
              aria-hidden="true"
            >
              <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-white stroke-[2] fill-rose-300/50" />
              <div className="text-rose-500 font-mono text-xs sm:text-sm font-black leading-none">+</div>
              <div className="text-pink-500 font-mono text-[11px] sm:text-xs font-black leading-none mr-1">×</div>
            </div>

            {/* AI Background-Removed Cutout Portrait scaling smoothly with viewport height & card width */}
            <div className="relative z-20 mx-auto w-[104%] -ml-[2%] mt-1 -mb-[clamp(2.2rem,5.5dvh,3.75rem)] flex justify-center pointer-events-none">
              <img
                src={avatarCutoutSrc}
                alt={partyInfo.graduateName}
                referrerPolicy="no-referrer"
                onLoad={updateFitScale}
                className="w-auto max-w-[94%] max-h-[clamp(185px,36dvh,420px)] h-auto object-contain object-bottom drop-shadow-[0_14px_24px_rgba(159,18,57,0.26)] select-none"
              />
            </div>
          </div>

          {/* PINK-ROSE ENVELOPE WITH 3D HINGED TOP FLAP */}
          <div className="relative w-full -mt-[clamp(3.25rem,7.5dvh,6rem)]">
            {/* Back wall of envelope behind emerging card */}
            <div className="relative z-10 h-0">
              <div className="absolute inset-x-0 top-0 h-14 bg-[#9f1239] rounded-t-sm pointer-events-none" />
            </div>

            {/* 3D Animated Top Envelope Flap (flips 0deg -> 176deg and moves z-40 -> z-10 behind emerging card) */}
            <div
              className={`absolute inset-x-0 top-0 h-[clamp(86px,14dvh,134px)] pointer-events-none ${
                flapBehindCard ? 'z-10' : 'z-40'
              }`}
              style={{ perspective: '1100px' }}
              aria-hidden="true"
            >
              <div
                className="w-full h-full transition-transform duration-[1600ms] ease-[cubic-bezier(0.32,0.08,0.24,1)]"
                style={{
                  transformOrigin: 'top center',
                  transform: isFlapOpen ? 'rotateX(176deg)' : 'rotateX(0deg)',
                  transformStyle: 'preserve-3d',
                }}
              >
                <svg viewBox="0 0 400 130" preserveAspectRatio="none" className="w-full h-full drop-shadow-md">
                  <polygon
                    points="0,0 400,0 200,126"
                    fill={flapBehindCard ? '#be123c' : '#fb7185'}
                    stroke="#9f1239"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
            </div>

            {/* Left Polaroid emerging upward */}
            <div
              className={`absolute -left-1.5 sm:-left-1 -top-[clamp(2.25rem,5dvh,3.5rem)] z-35 w-[28%] sm:w-[29%] transition-all duration-[1900ms] delay-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                cardEmerged
                  ? 'translate-y-0 -rotate-[8deg] opacity-100 scale-100'
                  : 'translate-y-24 rotate-0 opacity-0 scale-75'
              }`}
            >
              <svg
                viewBox="0 0 80 42"
                className="w-12 sm:w-16 h-7 sm:h-9 -mb-2 ml-2 sm:ml-3 overflow-visible pointer-events-none"
                aria-hidden="true"
              >
                <path d="M22 36 Q28 22 40 16" stroke="#292524" strokeWidth="1.2" fill="none" />
                <path d="M35 38 Q42 26 54 22" stroke="#292524" strokeWidth="1.2" fill="none" />
                <polygon
                  points="18,8 20,13 25,14 21,17 22,22 18,19 14,22 15,17 11,14 16,13"
                  fill="#facc15"
                  stroke="#292524"
                  strokeWidth="1.2"
                />
                <polygon
                  points="45,4 48,12 56,13 50,18 52,26 45,22 38,26 40,18 34,13 42,12"
                  fill="#fde047"
                  stroke="#292524"
                  strokeWidth="1.2"
                />
              </svg>
              <div className="bg-white p-1 sm:p-1.5 pb-2.5 sm:pb-3.5 rounded-sm shadow-[0_10px_22px_rgba(15,23,42,0.28)] border border-stone-200">
                <div className="aspect-square overflow-hidden bg-slate-200">
                  <img
                    src={leftPolaroid}
                    alt="Kỷ niệm 1"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right Polaroid emerging upward */}
            <div
              className={`absolute -right-1.5 sm:-right-1 -top-[clamp(2rem,4.5dvh,3rem)] z-35 w-[29%] sm:w-[30%] transition-all duration-[1900ms] delay-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                cardEmerged
                  ? 'translate-y-0 rotate-[7deg] opacity-100 scale-100'
                  : 'translate-y-24 rotate-0 opacity-0 scale-75'
              }`}
            >
              <svg
                viewBox="0 0 24 16"
                className="w-8 sm:w-10 h-5 sm:h-7 mx-auto -mb-2.5 sm:-mb-3 relative z-10 drop-shadow-sm"
                aria-hidden="true"
              >
                <path
                  d="M2 14V4h2v2h2v2h2V4h2V2h4v2h2v4h2V6h2V4h2v10H2z"
                  fill="#292524"
                />
                <path
                  d="M3 13V5h1v2h2v2h3V5h1V3h4v2h1v4h3V7h1V5h1v8H3z"
                  fill="#facc15"
                />
                <rect x="11" y="7" width="2" height="3" fill="#ef4444" />
                <rect x="6" y="9" width="2" height="2" fill="#38bdf8" />
                <rect x="16" y="9" width="2" height="2" fill="#38bdf8" />
              </svg>
              <div className="bg-white p-1 sm:p-1.5 pb-3 sm:pb-4 rounded-sm shadow-[0_10px_22px_rgba(15,23,42,0.28)] border border-stone-200">
                <div className="aspect-square overflow-hidden bg-slate-200">
                  <img
                    src={rightPolaroid}
                    alt="Kỷ niệm 2"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Front Envelope Pocket Body (z-30 stays cleanly in front of rising card z-20) */}
            <div className="relative z-30 rounded-b-2xl overflow-hidden bg-[#be123c] shadow-[0_18px_35px_-6px_rgba(159,18,57,0.45)] pt-[clamp(1rem,2.6dvh,1.5rem)] pb-[clamp(0.85rem,2.2dvh,1.25rem)] px-3 sm:px-4">
              <svg
                viewBox="0 0 400 220"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                <polygon points="0,0 400,0 200,115" fill="#9f1239" />
                <polygon points="0,0 205,112 0,220" fill="#e11d48" />
                <polygon points="400,0 195,112 400,220" fill="#ec4899" />
                <polygon points="0,220 200,98 400,220" fill="#f43f5e" />
                <path
                  d="M0,0 L200,110 L400,0 M0,220 L200,104 L400,220"
                  stroke="#9f1239"
                  strokeWidth="1.5"
                  fill="none"
                  opacity="0.45"
                />
              </svg>

              {/* Center Stamp Seal & Time/Date Pills */}
              <div className="relative z-40 flex flex-col items-center">
                <div
                  className={`w-[clamp(5.25rem,13dvh,7.75rem)] h-[clamp(5.25rem,13dvh,7.75rem)] rounded-full bg-white border-[4px] sm:border-[5px] border-[#f6c46f] shadow-lg flex flex-col items-center justify-center p-1.5 sm:p-2 text-center transition-transform duration-700 ${
                    isFlapOpen ? 'scale-100' : 'scale-105 animate-pulse'
                  }`}
                >
                  <span className="text-rose-500 text-[9px] sm:text-[10px] leading-none mb-0.5">✦</span>
                  <span className="text-[clamp(9px,1.5dvh,12px)] font-black text-rose-700 uppercase leading-tight tracking-tight">
                    CHỨNG NHẬN
                  </span>
                  <span className="text-[clamp(8.5px,1.4dvh,11px)] font-black text-rose-700 uppercase leading-tight mt-0.5">
                    &ldquo;BƯỚC VÀO&rdquo;
                  </span>
                  <span className="text-[clamp(6.5px,1.1dvh,8px)] font-bold text-rose-700 uppercase tracking-tight leading-tight mt-0.5">
                    THỊ TRƯỜNG LAO ĐỘNG
                  </span>
                  <span className="text-rose-500 text-[9px] sm:text-[10px] leading-none mt-0.5">✦</span>
                </div>

                {/* Time & Date Pill Badges (revealed as envelope opens) */}
                <div
                  className={`mt-2 sm:mt-3 flex flex-col items-center gap-1.5 sm:gap-2 w-full max-w-[215px] transition-all duration-[1100ms] delay-300 ease-out ${
                    cardEmerged
                      ? 'opacity-100 translate-y-0 scale-100'
                      : 'opacity-0 translate-y-3 scale-95 pointer-events-none'
                  }`}
                >
                  <div className="w-full py-1 sm:py-1.5 px-3 rounded-full bg-[#f7c873] border border-white/85 shadow-sm flex items-center justify-center gap-1.5 text-white text-[11px] sm:text-sm font-bold">
                    <Clock className="w-3.5 h-3.5 shrink-0" />
                    <span>Vào lúc: {partyInfo.timeStr}</span>
                  </div>
                  <div className="w-full py-1 sm:py-1.5 px-3 rounded-full bg-[#f7c873] border border-white/85 shadow-sm flex items-center justify-center gap-1.5 text-white text-[11px] sm:text-sm font-bold tabular-nums">
                    <Calendar className="w-3.5 h-3.5 shrink-0" />
                    <span>13/12/2026</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM ROSE-PINK VENUE FOOTER BAND (venue info revealed as envelope opens) */}
        <div className="bg-gradient-to-r from-rose-600 via-pink-600 to-rose-600 px-3 sm:px-4 py-2.5 sm:py-3.5 text-center text-white relative z-20">
          <div
            className={`transition-all duration-[1100ms] delay-500 ease-out ${
              cardEmerged
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-3 pointer-events-none'
            }`}
          >
            <p className="text-xs sm:text-sm font-extrabold uppercase tracking-wide leading-snug">
              {partyInfo.venueName}
            </p>
            <div className="mt-0.5 sm:mt-1 flex items-center justify-center gap-1.5 text-[10.5px] sm:text-xs text-rose-100 font-medium">
              <MapPin className="w-3.5 h-3.5 text-white shrink-0" />
              <span>{partyInfo.venueAddress}</span>
            </div>
          </div>

          <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 text-[10.5px] sm:text-[11px] font-semibold text-white transition-colors max-w-full">
            <Music className="w-3 h-3 shrink-0" />
            <span className="truncate">
              {`Đang phát: ${BGM_TRACK_TITLE} ✨`}
            </span>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
};
