import React, { useState } from 'react';
import { Heart, Send, Sparkles, Gift } from 'lucide-react';
import { AttendanceStatus, RsvpRecord } from '../types';
import { soundManager } from '../utils/audio';
import { fireCelebrationConfetti } from '../utils/confetti';

interface RsvpFormSectionProps {
  onAddRsvp: (record: RsvpRecord) => void;
  showGiftBoxButton?: boolean;
  onViewGiftBoxes?: () => void;
  wishesCount?: number;
}

export const RsvpFormSection: React.FC<RsvpFormSectionProps> = ({
  onAddRsvp,
  showGiftBoxButton = false,
  onViewGiftBoxes,
  wishesCount = 0,
}) => {
  const [name, setName] = useState('');
  const [wishes, setWishes] = useState('');
  const [attendance, setAttendance] = useState<AttendanceStatus>('yes');
  const [boxColor, setBoxColor] = useState<'pink' | 'rose' | 'peach' | 'lavender' | 'gold'>('rose');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [lastSubmitted, setLastSubmitted] = useState<{
    name: string;
    attendance: AttendanceStatus;
  } | null>(null);

  const attendanceOptions: { id: AttendanceStatus; label: string; icon: string; desc: string }[] = [
    {
      id: 'yes',
      label: 'Tôi nhất định sẽ tham dự',
      icon: '🎉',
      desc: 'Hẹn gặp Phương ngày tốt nghiệp! Sẽ có mặt đúng giờ để chung vui.',
    },
    {
      id: 'maybe',
      label: 'Mình vẫn đang còn phân vân',
      icon: '💭',
      desc: 'Mình sẽ cố gắng sắp xếp lịch và báo sớm cho bạn nhé.',
    },
    {
      id: 'no',
      label: 'Xin lỗi mình bận mất rồi',
      icon: '💌',
      desc: 'Dù không đến được nhưng mình gửi trọn vẹn lời chúc tốt đẹp nhất!',
    },
  ];

  const boxColorOptions: { id: 'pink' | 'rose' | 'peach' | 'lavender' | 'gold'; label: string; bg: string; icon: string }[] = [
    { id: 'rose', label: 'Giấy Hồng Rose', bg: 'bg-rose-500', icon: '🌹' },
    { id: 'pink', label: 'Giấy Hồng Pastel', bg: 'bg-pink-400', icon: '🌸' },
    { id: 'peach', label: 'Giấy Cam Đào', bg: 'bg-orange-400', icon: '🍑' },
    { id: 'lavender', label: 'Giấy Tím Lavender', bg: 'bg-purple-400', icon: '💜' },
    { id: 'gold', label: 'Giấy Vàng Kim', bg: 'bg-amber-400', icon: '✨' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      setErrorMsg('Vui lòng nhập tên của bạn nhé 💕');
      return;
    }
    if (!wishes.trim()) {
      setErrorMsg('Đừng quên gửi gắm đôi dòng lời chúc ngọt ngào nha ✨');
      return;
    }

    setErrorMsg('');
    setIsSubmitting(true);

    // Play victory sound & confetti
    soundManager.playSuccessFanfare();
    fireCelebrationConfetti();

    const newRecord: RsvpRecord = {
      id: `wish-${Date.now()}`,
      name: name.trim(),
      attendance,
      wishes: wishes.trim(),
      boxColor,
      ribbonColor:
        boxColor === 'rose'
          ? '#e11d48'
          : boxColor === 'pink'
          ? '#db2777'
          : boxColor === 'peach'
          ? '#ea580c'
          : boxColor === 'lavender'
          ? '#9333ea'
          : '#ca8a04',
      isCustomNew: true,
      createdAt: 'Vừa xong',
    };

    const submittedName = name.trim();
    const submittedAttendance = attendance;

    setTimeout(() => {
      onAddRsvp(newRecord);
      setLastSubmitted({ name: submittedName, attendance: submittedAttendance });
      setIsSubmitting(false);
      setName('');
      setWishes('');
    }, 600);
  };

  const renderPersonalizedThankYou = () => {
    if (!lastSubmitted) return null;

    const { name: guestName, attendance: guestAttendance } = lastSubmitted;

    let message: React.ReactNode = null;
    if (guestAttendance === 'yes') {
      message = (
        <>
          Thu Phương cảm ơn <strong className="text-rose-700">{guestName}</strong> vì lời chúc đáng yêu này. Thu Phương rất vui và biết ơn vì{' '}
          <strong className="text-rose-700">{guestName}</strong> sẽ dành thời gian đến chung vui trong ngày đặc biệt của Thu Phương 💕
        </>
      );
    } else if (guestAttendance === 'maybe') {
      message = (
        <>
          Thu Phương cảm ơn <strong className="text-rose-700">{guestName}</strong> vì lời chúc nhé. Thu Phương vẫn rất mong hôm ấy có thể gặp{' '}
          <strong className="text-rose-700">{guestName}</strong> và cùng chia sẻ niềm vui trong ngày đặc biệt này ✨
        </>
      );
    } else {
      message = (
        <>
          Thu Phương cảm ơn <strong className="text-rose-700">{guestName}</strong> vì lời chúc dành cho Thu Phương nhé. Dù hôm ấy không thể gặp nhau, Thu Phương vẫn rất trân trọng tình cảm và sự quan tâm của{' '}
          <strong className="text-rose-700">{guestName}</strong> 💌
        </>
      );
    }

    return (
      <div
        role="status"
        aria-live="polite"
        className="mt-3.5 p-4 rounded-2xl bg-gradient-to-r from-rose-50 via-pink-50/90 to-rose-50 border-2 border-rose-200 text-center shadow-xs animate-fadeIn"
      >
        <p className="text-xs sm:text-sm font-semibold text-stone-800 leading-relaxed">
          <span className="font-extrabold text-rose-700">{guestName}</span>: {message}
        </p>
      </div>
    );
  };

  return (
    <section
      id="rsvp-form"
      className="py-6 sm:py-8 lg:py-10 scroll-mt-16 bg-gradient-to-b from-white via-rose-50/60 to-pink-50/40 relative"
    >
      <div className="w-full max-w-3xl mx-auto px-3 sm:px-6">
        {/* Header */}
        <div className="text-center mb-2 sm:mb-3.5">
          <h2 className="text-[clamp(1.65rem,4.5vw,2.65rem)] font-normal font-wavy text-rose-700 tracking-wide leading-[1.35] pt-0.5">
            Xác Nhận Tham Dự
          </h2>
          <p className="text-stone-600 text-[11px] sm:text-xs max-w-lg mx-auto font-medium">
            Gửi xác nhận và lời chúc ấm áp vào <strong className="text-rose-600">Chiếc Hộp Quà Kỷ Niệm 🎁</strong> nhé!
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-white/95 backdrop-blur-md rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 border-2 border-rose-200 shadow-md relative overflow-hidden">
          {/* Decorative Corner Ribbon */}
          <div className="hidden sm:block absolute top-0 right-0 w-24 h-24 overflow-hidden pointer-events-none">
            <div className="absolute transform rotate-45 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-[9px] font-bold py-1 right-[-34px] top-[20px] w-[120px] text-center shadow-xs">
              RSVP 2026
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-2.5 sm:space-y-3">
            {errorMsg && (
              <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-300 text-rose-700 text-xs font-semibold flex items-center gap-2">
                <span>⚠️</span>
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Field 1: Name */}
            <div>
              <label htmlFor="guest-name" className="block text-xs font-bold text-stone-800 mb-1">
                Tên của bạn <span className="text-rose-500">*</span>
              </label>
              <input
                id="guest-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="VD: Mai Anh, Hoàng Nam (Nhóm bạn thân)..."
                className="w-full px-3.5 py-2 rounded-xl border border-rose-200 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none text-stone-900 text-xs sm:text-sm placeholder:text-stone-400 bg-rose-50/20 transition-all"
                required
              />
            </div>

            {/* Field 2: Attendance selection (always 3-col compact row) */}
            <div>
              <label className="block text-xs font-bold text-stone-800 mb-1.5">
                Bạn có thể đến chung vui cùng mình không? <span className="text-rose-500">*</span>
              </label>

              <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5">
                {attendanceOptions.map((opt) => {
                  const isSelected = attendance === opt.id;
                  return (
                    <button
                      type="button"
                      key={opt.id}
                      aria-pressed={isSelected}
                      onClick={() => setAttendance(opt.id)}
                      className={`relative flex flex-col text-left p-2 sm:p-3 rounded-xl sm:rounded-2xl border-2 cursor-pointer transition-all ${
                        isSelected
                          ? 'border-rose-500 bg-rose-50/75 shadow-2xs'
                          : 'border-rose-100 hover:border-rose-200 bg-white'
                      }`}
                    >
                      <div className="w-full flex items-center justify-between mb-1">
                        <span className="text-base sm:text-lg">{opt.icon}</span>
                        <div
                          className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center ${
                            isSelected ? 'border-rose-600 bg-rose-600' : 'border-stone-300'
                          }`}
                        >
                          {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </div>
                      </div>
                      <span className="text-[11px] sm:text-xs font-bold text-stone-900 leading-tight">
                        {opt.label}
                      </span>
                      <span className="hidden sm:block text-[10px] text-stone-500 mt-1 leading-snug">
                        {opt.desc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Field 3: Wishes */}
            <div>
              <label htmlFor="guest-wishes" className="block text-xs font-bold text-stone-800 mb-1">
                Lời chúc gửi tặng tân cử nhân <span className="text-rose-500">*</span>
              </label>
              <textarea
                id="guest-wishes"
                rows={2}
                value={wishes}
                onChange={(e) => setWishes(e.target.value)}
                placeholder="Gửi đôi dòng tâm tình, lời chúc tốt nghiệp hoặc kỷ niệm đáng nhớ cùng Phương nhé..."
                className="w-full px-3.5 py-2 rounded-xl border border-rose-200 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none text-stone-900 text-xs sm:text-sm placeholder:text-stone-400 bg-rose-50/20 transition-all resize-none"
                required
              />
            </div>

            {/* Field 4: Choose Wish Paper Color */}
            <div>
              <label className="block text-[11px] font-bold text-stone-800 mb-1">
                Chọn màu giấy thiệp của bạn:
              </label>
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                {boxColorOptions.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setBoxColor(item.id)}
                    className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl border text-[10.5px] sm:text-xs font-bold transition-all cursor-pointer ${
                      boxColor === item.id
                        ? 'border-rose-500 bg-rose-50 text-rose-800 ring-1 ring-rose-200 shadow-2xs'
                        : 'border-stone-200 hover:border-stone-300 text-stone-600 bg-white'
                    }`}
                  >
                    <span>{item.icon}</span>
                    <span className={`w-2.5 h-2.5 rounded-full ${item.bg}`} />
                    <span>{item.label.replace(/^Giấy\s+/i, '')}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-0.5">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2.5 sm:py-3 px-5 rounded-xl sm:rounded-2xl bg-gradient-to-r from-rose-600 via-pink-600 to-rose-500 hover:from-rose-700 hover:to-pink-700 text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 active:scale-98 disabled:opacity-70 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Sparkles className="w-4 h-4 animate-spin" />
                    <span>Đang gửi xác nhận tham dự...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Gửi xác nhận tham dự 💌</span>
                  </>
                )}
              </button>

              {renderPersonalizedThankYou()}
            </div>

            {showGiftBoxButton && onViewGiftBoxes && (
              <div className="pt-0.5 text-center animate-fadeIn">
                <button
                  type="button"
                  onClick={onViewGiftBoxes}
                  className="text-xs font-bold text-rose-600 hover:text-rose-800 underline underline-offset-2 inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Gift className="w-3.5 h-3.5 text-rose-500" />
                  <span>Mở xem Hộp Quà Kỷ Niệm ({wishesCount} lời chúc) 🎁</span>
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};
