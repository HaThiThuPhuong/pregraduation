import React, { useLayoutEffect, useRef, useState } from 'react';
import { PartyInfo } from '../types';
import { soundManager } from '../utils/audio';

interface CalendarSectionProps {
  partyInfo: PartyInfo;
}

const WEEKDAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

// December 2026: Dec 1 is Tuesday (T3) -> 1 leading empty cell before day 1
const DECEMBER_2026_CELLS: Array<number | null> = [
  null,
  ...Array.from({ length: 31 }, (_, i) => i + 1),
  null,
  null,
  null,
];

interface ArrowCoords {
  width: number;
  height: number;
  sx: number;
  sy: number;
  t1x: number;
  t1y: number;
  t2x: number;
  t2y: number;
}

export const CalendarSection: React.FC<CalendarSectionProps> = ({ partyInfo }) => {
  const [pulseNotes, setPulseNotes] = useState(false);
  const [coords, setCoords] = useState<ArrowCoords | null>(null);

  const paperBodyRef = useRef<HTMLDivElement>(null);
  const day13Ref = useRef<HTMLButtonElement>(null);
  const note1510Ref = useRef<HTMLDivElement>(null);
  const note1700Ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const measure = () => {
      const body = paperBodyRef.current;
      const d13 = day13Ref.current;
      const n1 = note1510Ref.current;
      const n2 = note1700Ref.current;

      if (!body || !d13 || !n1 || !n2 || window.innerWidth < 640) {
        setCoords(null);
        return;
      }

      const bRect = body.getBoundingClientRect();
      const dRect = d13.getBoundingClientRect();
      const n1Rect = n1.getBoundingClientRect();
      const n2Rect = n2.getBoundingClientRect();

      setCoords({
        width: bRect.width,
        height: bRect.height,
        sx: dRect.right - bRect.left + 8,
        sy: dRect.top - bRect.top + dRect.height * 0.48,
        t1x: n1Rect.left - bRect.left - 8,
        t1y: n1Rect.top - bRect.top + n1Rect.height * 0.45,
        t2x: n2Rect.left - bRect.left - 8,
        t2y: n2Rect.top - bRect.top + n2Rect.height * 0.48,
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    if (paperBodyRef.current) observer.observe(paperBodyRef.current);
    window.addEventListener('resize', measure);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const handleDay13Click = () => {
    soundManager.playChime();
    setPulseNotes(true);
    setTimeout(() => setPulseNotes(false), 750);
  };

  // Build hand-drawn curly-looped SVG arrow paths from Heart 13 -> notes
  const renderCurlyArrows = () => {
    if (!coords) return null;
    const { width, height, sx, sy, t1x, t1y, t2x, t2y } = coords;

    // Upper curly looped arrow (smooth C1-continuous cursive loop like reference)
    const dx1 = Math.max(44, t1x - sx);
    const mx1 = sx + dx1 * 0.48;
    const my1 = (sy + t1y) * 0.5;
    const loopPath1 = `M ${sx} ${sy} C ${sx + dx1 * 0.52} ${sy + 10}, ${mx1 + 13} ${my1 - 12}, ${mx1} ${my1 - 12} C ${mx1 - 13} ${my1 - 12}, ${mx1 - 4} ${my1 + 12}, ${t1x} ${t1y}`;

    // Lower sweeping curved arrow bowing gracefully to 17:00
    const mx2 = (sx + t2x) * 0.5;
    const dipY = Math.max(sy + 26, t2y + 10);
    const loopPath2 = `M ${sx - 4} ${sy + 12} C ${sx + 4} ${dipY}, ${mx2} ${dipY}, ${t2x} ${t2y}`;

    return (
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="hidden sm:block absolute inset-0 w-full h-full pointer-events-none z-20 overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <marker
            id="handArrowRose"
            viewBox="0 0 12 12"
            refX="9"
            refY="6"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto"
          >
            <path
              d="M 2 2 L 10 6 L 2 10"
              stroke="#be123c"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </marker>
        </defs>

        <path
          d={loopPath1}
          stroke="#be123c"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          markerEnd="url(#handArrowRose)"
        />

        <path
          d={loopPath2}
          stroke="#be123c"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          markerEnd="url(#handArrowRose)"
        />
      </svg>
    );
  };

  return (
    <section
      id="graduation-calendar"
      className="py-6 sm:py-8 lg:py-10 scroll-mt-16 bg-gradient-to-b from-rose-50/50 via-pink-50/35 to-rose-50/30 relative"
    >
      <div className="w-full max-w-2xl md:max-w-3xl mx-auto px-3 sm:px-6">
        {/* Slightly tilted tear-off notepad paper sheet */}
        <div className="relative sm:-rotate-[0.75deg] transition-transform duration-300">
          {/* Main Cream Paper Sheet (top + middle) */}
          <div className="bg-[#fdfaf2] rounded-t-3xl border-x border-t border-rose-200/80 shadow-[0_14px_36px_-12px_rgba(190,18,60,0.16)] px-4 sm:px-7 pt-3 pb-3.5 relative">
            {/* Punched Binder Holes & Top Slots */}
            <div
              className="flex items-center justify-between px-2 min-[380px]:px-4 sm:px-10 mb-2"
              aria-hidden="true"
            >
              {Array.from({ length: 7 }).map((_, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <div className="w-[3px] h-3 -mt-3 bg-rose-400/80" />
                  <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-rose-600/85 shadow-inner border border-rose-700/20" />
                </div>
              ))}
            </div>

            {/* Paper Header Title */}
            <div className="text-center mb-2 sm:mb-3">
              <h2 className="text-[clamp(1.85rem,4.5vw,2.75rem)] font-normal font-wavy text-rose-700 tracking-wide leading-[1.35] pt-0.5">
                Tháng 12 · 2026
              </h2>
              <p className="text-[clamp(1.2rem,3vw,1.65rem)] font-normal font-wavy text-stone-800 tracking-wide leading-[1.35] -mt-0.5">
                Lịch Hẹn Tốt Nghiệp · {partyInfo.nickname}
              </p>
            </div>

            {/* Unified Paper Canvas: Calendar Grid + Direct Handwritten Margin Notes */}
            <div
              ref={paperBodyRef}
              className="relative grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-12 items-center"
            >
              {/* Hand-drawn curly SVG arrows from Day 13 -> 15:10 & 17:00 */}
              {renderCurlyArrows()}

              {/* LEFT: 7-Column Calendar Grid */}
              <div className="sm:col-span-7">
                {/* Weekday Header with Marker Highlighter Brush Stroke */}
                <div className="relative py-1.5 mb-2">
                  {/* Soft yellow/warm marker highlighter bar */}
                  <div
                    className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-6 sm:h-7 bg-amber-200/70 -rotate-[0.6deg] rounded-sm pointer-events-none"
                    style={{
                      clipPath: 'polygon(1% 12%, 99% 4%, 100% 88%, 0% 94%)',
                    }}
                    aria-hidden="true"
                  />
                  <div className="relative grid grid-cols-7 gap-1 text-center">
                    {WEEKDAYS.map((day) => (
                      <div
                        key={day}
                        className={`text-xs sm:text-sm font-bold tracking-wider ${
                          day === 'CN' ? 'text-rose-700' : 'text-stone-900'
                        }`}
                      >
                        {day}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Calendar Dates Grid */}
                <div className="grid grid-cols-7 gap-y-1 gap-x-1 text-center">
                  {DECEMBER_2026_CELLS.map((day, idx) => {
                    if (day === null) {
                      return <div key={`empty-${idx}`} className="h-7 sm:h-9" />;
                    }

                    const isTargetDay = day === 13;
                    const isSunday = idx % 7 === 6;

                    if (isTargetDay) {
                      return (
                        <button
                          ref={day13Ref}
                          key={day}
                          type="button"
                          onClick={handleDay13Click}
                          aria-label="Ngày 13 tháng 12 - 15:10 Trao bằng tốt nghiệp và 17:00 Chụp ảnh kỷ niệm"
                          className="relative h-7 sm:h-9 flex items-center justify-center group cursor-pointer focus-visible:outline-2 focus-visible:outline-rose-600 rounded-full"
                        >
                          {/* Hand-drawn SVG Heart Circle around 13 */}
                          <svg
                            viewBox="0 0 100 92"
                            className="absolute inset-0 w-full h-full scale-[1.25] pointer-events-none overflow-visible"
                            fill="none"
                            aria-hidden="true"
                          >
                            <path
                              d="M50 83 C31 70, 9 54, 10 31 C11 16, 24 8, 37 12 C44 14, 48 20, 50 25 C53 19, 58 13, 66 11 C79 8, 91 18, 90 33 C89 55, 67 71, 48 84"
                              stroke="#be123c"
                              strokeWidth="3.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="animate-draw-heart"
                            />
                            <path
                              d="M47 82 C49 84, 52 83, 55 80"
                              stroke="#fb7185"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                            />
                          </svg>

                          <span className="relative z-10 text-sm sm:text-base font-extrabold text-rose-800 tabular-nums">
                            13
                          </span>
                        </button>
                      );
                    }

                    return (
                      <div
                        key={day}
                        className={`h-7 sm:h-9 flex items-center justify-center text-xs sm:text-sm font-medium tabular-nums select-none ${
                          isSunday ? 'text-rose-700/80 font-semibold' : 'text-stone-800'
                        }`}
                      >
                        {String(day).padStart(2, '0')}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* RIGHT: Handwritten Ink Notes directly on the cream calendar paper (NO box) */}
              <div
                className={`sm:col-span-5 transition-transform duration-300 ${
                  pulseNotes ? 'scale-[1.03]' : ''
                }`}
              >
                {/* Mobile curly 2-branch hand-drawn SVG connector */}
                <div className="sm:hidden flex flex-col items-center mb-1" aria-hidden="true">
                  <span className="font-handwriting text-base font-bold text-rose-700">
                    ♥ Ngày 13/12
                  </span>
                  <svg viewBox="0 0 220 34" className="w-52 h-8 overflow-visible" fill="none">
                    <defs>
                      <marker
                        id="handArrowRoseMobile"
                        viewBox="0 0 12 12"
                        refX="9"
                        refY="6"
                        markerWidth="6"
                        markerHeight="6"
                        orient="auto"
                      >
                        <path
                          d="M 2 2 L 10 6 L 2 10"
                          stroke="#be123c"
                          strokeWidth="2.1"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                        />
                      </marker>
                    </defs>
                    <path
                      d="M 106 4 C 82 10, 68 18, 52 28"
                      stroke="#be123c"
                      strokeWidth="2"
                      strokeLinecap="round"
                      markerEnd="url(#handArrowRoseMobile)"
                    />
                    <path
                      d="M 114 4 C 138 10, 152 18, 168 28"
                      stroke="#be123c"
                      strokeWidth="2"
                      strokeLinecap="round"
                      markerEnd="url(#handArrowRoseMobile)"
                    />
                  </svg>
                </div>

                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-1 sm:gap-7">
                  {/* Note 1 */}
                  <div ref={note1510Ref} className="text-center sm:text-left sm:pl-3">
                    <p className="font-handwriting text-[clamp(1.05rem,4.5vw,1.35rem)] sm:text-2xl font-bold text-rose-700 leading-tight">
                      15:10 - 16:40
                    </p>
                    <p className="font-handwriting text-[clamp(0.95rem,4vw,1.25rem)] sm:text-[1.45rem] font-bold text-rose-800 leading-snug">
                      Trao bằng tốt nghiệp 🎓
                    </p>
                  </div>

                  {/* Note 2 */}
                  <div ref={note1700Ref} className="text-center sm:text-left sm:pl-3">
                    <p className="font-handwriting text-[clamp(1.05rem,4.5vw,1.35rem)] sm:text-2xl font-bold text-rose-700 leading-tight">
                      17:00
                    </p>
                    <p className="font-handwriting text-[clamp(0.95rem,4vw,1.25rem)] sm:text-[1.45rem] font-bold text-rose-800 leading-snug">
                      Chụp ảnh kỷ niệm 📸
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Torn-paper Bottom Edge Silhouette matching cream sheet */}
          <svg
            viewBox="0 0 800 28"
            preserveAspectRatio="none"
            className="w-full h-5 sm:h-7 block -mt-[1px] drop-shadow-[0_10px_12px_rgba(190,18,60,0.12)]"
            aria-hidden="true"
          >
            <path
              d="M0,0 L800,0 L800,12 Q780,22 760,10 Q742,4 720,16 Q698,25 676,12 Q655,6 632,18 Q608,26 584,11 Q562,5 540,17 Q516,24 492,13 Q468,3 444,16 Q420,27 396,12 Q374,4 352,18 Q328,25 304,11 Q280,5 256,19 Q232,26 208,13 Q184,4 160,17 Q136,24 112,10 Q88,4 64,16 Q36,26 16,12 L0,18 Z"
              fill="#fdfaf2"
            />
          </svg>
        </div>
      </div>
    </section>
  );
};
