import React, { useState, useEffect } from 'react';
import {
  X,
  CheckCircle2,
  Gift,
  EyeOff,
  Eye,
  Clock,
  Download,
} from 'lucide-react';
import { GiftBoxSettings, GiftBoxVisibilityMode, RsvpRecord } from '../types';

interface HostDriveSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  wishes: RsvpRecord[];
  giftBoxSettings: GiftBoxSettings;
  isGiftBoxCurrentlyVisible: boolean;
  onSaveGiftBoxSettings: (next: GiftBoxSettings) => Promise<boolean>;
  onOpenGiftBoxPreview: () => void;
}

export const HostDriveSyncModal: React.FC<HostDriveSyncModalProps> = ({
  isOpen,
  onClose,
  wishes,
  giftBoxSettings,
  isGiftBoxCurrentlyVisible,
  onSaveGiftBoxSettings,
  onOpenGiftBoxPreview,
}) => {
  const [draftMode, setDraftMode] = useState<GiftBoxVisibilityMode>(giftBoxSettings.mode);
  const [draftRevealAt, setDraftRevealAt] = useState<string>(giftBoxSettings.revealAt);
  const [isSavingVisibility, setIsSavingVisibility] = useState(false);
  const [visibilityFeedback, setVisibilityFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setDraftMode(giftBoxSettings.mode);
      setDraftRevealAt(giftBoxSettings.revealAt || '2026-12-13T18:00');
      setVisibilityFeedback(null);
    }
  }, [isOpen, giftBoxSettings]);

  if (!isOpen) return null;

  const handleSaveVisibility = async () => {
    setIsSavingVisibility(true);
    setVisibilityFeedback(null);
    const ok = await onSaveGiftBoxSettings({
      mode: draftMode,
      revealAt: draftMode === 'scheduled' ? draftRevealAt : '',
    });
    setIsSavingVisibility(false);
    if (ok) {
      setVisibilityFeedback(
        draftMode === 'hidden'
          ? 'Đã lưu: Hộp Quà Kỷ Niệm đang ẩn trên giao diện (vẫn âm thầm nhận lời chúc).'
          : draftMode === 'visible'
          ? 'Đã lưu: Hộp Quà Kỷ Niệm đang hiển thị công khai trên giao diện.'
          : `Đã lưu: Hộp Quà sẽ tự động hiển thị vào lúc ${draftRevealAt.replace('T', ' ')}.`
      );
    } else {
      setVisibilityFeedback('Đã lưu cài đặt hiển thị trên trình duyệt.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-stone-950/75 backdrop-blur-sm">
      <div className="bg-white w-full max-w-xl max-h-[90dvh] rounded-3xl border border-rose-200 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-rose-100 flex items-center justify-between gap-3 bg-rose-50/50">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-stone-900">
              Cài đặt Hộp Quà Kỷ Niệm
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">
              Chỉnh thời điểm hiện Hộp Quà trên giao diện và xem toàn bộ xác nhận tham dự
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full bg-white hover:bg-rose-100 text-stone-500 hover:text-stone-800 border border-stone-200 cursor-pointer"
            aria-label="Đóng"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4 text-xs sm:text-sm text-stone-700">
          <div className="p-4 sm:p-5 rounded-2xl border-2 border-rose-200 bg-gradient-to-br from-rose-50/70 via-pink-50/40 to-white space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 className="font-bold text-stone-900 text-sm sm:text-base flex items-center gap-2">
                  <Gift className="w-4 h-4 text-rose-600" />
                  <span>Hiển thị Hộp Quà Kỷ Niệm</span>
                </h4>
                <p className="text-xs text-stone-500 mt-0.5">
                  Trạng thái hiện tại:{' '}
                  <strong className={isGiftBoxCurrentlyVisible ? 'text-emerald-700' : 'text-rose-700'}>
                    {isGiftBoxCurrentlyVisible ? 'Đang hiện công khai' : 'Đang ẩn (chỉ thu nhận lời chúc)'}
                  </strong>
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenGiftBoxPreview();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 text-white text-xs font-bold shadow-xs cursor-pointer"
              >
                <Gift className="w-3.5 h-3.5" />
                <span>Mở Hộp Quà ({wishes.length} lời chúc)</span>
              </button>
            </div>

            {/* Mode Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => setDraftMode('hidden')}
                className={`p-3 rounded-xl border-2 text-left transition-all cursor-pointer ${
                  draftMode === 'hidden'
                    ? 'border-rose-500 bg-rose-50/80 shadow-2xs'
                    : 'border-stone-200 bg-white hover:border-rose-200'
                }`}
              >
                <div className="flex items-center gap-1.5 font-bold text-xs text-stone-900">
                  <EyeOff className="w-3.5 h-3.5 text-rose-600" />
                  <span>Ẩn trên giao diện</span>
                </div>
                <p className="text-[11px] text-stone-500 mt-1">
                  Chỉ lưu âm thầm các xác nhận vào hộp quà, khách không mở xem được.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setDraftMode('visible')}
                className={`p-3 rounded-xl border-2 text-left transition-all cursor-pointer ${
                  draftMode === 'visible'
                    ? 'border-emerald-500 bg-emerald-50/70 shadow-2xs'
                    : 'border-stone-200 bg-white hover:border-emerald-200'
                }`}
              >
                <div className="flex items-center gap-1.5 font-bold text-xs text-stone-900">
                  <Eye className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Hiện ngay lập tức</span>
                </div>
                <p className="text-[11px] text-stone-500 mt-1">
                  Hiện nút "Mở xem Hộp Quà Kỷ Niệm" ngay dưới form để mọi người cùng xem.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setDraftMode('scheduled')}
                className={`p-3 rounded-xl border-2 text-left transition-all cursor-pointer ${
                  draftMode === 'scheduled'
                    ? 'border-amber-500 bg-amber-50/70 shadow-2xs'
                    : 'border-stone-200 bg-white hover:border-amber-200'
                }`}
              >
                <div className="flex items-center gap-1.5 font-bold text-xs text-stone-900">
                  <Clock className="w-3.5 h-3.5 text-amber-600" />
                  <span>Hẹn ngày giờ mở</span>
                </div>
                <p className="text-[11px] text-stone-500 mt-1">
                  Tự động ẩn trước giờ hẹn, đến đúng ngày giờ đã chọn sẽ tự hiện lên.
                </p>
              </button>
            </div>

            {draftMode === 'scheduled' && (
              <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <label htmlFor="giftbox-reveal-time" className="text-xs font-bold text-amber-950">
                  Thời điểm tự động hiện Hộp Quà:
                </label>
                <input
                  id="giftbox-reveal-time"
                  type="datetime-local"
                  value={draftRevealAt}
                  onChange={(e) => setDraftRevealAt(e.target.value)}
                  className="px-3 py-1.5 rounded-lg border border-amber-300 bg-white text-xs font-semibold text-stone-900 outline-none focus:border-amber-500"
                />
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="/api/wishes/download-excel"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-stone-200 hover:border-stone-300 text-stone-700 text-xs font-semibold"
                >
                  <Download className="w-3.5 h-3.5 text-rose-500" />
                  <span>Tải Excel (.xlsx)</span>
                </a>
                <a
                  href="/api/wishes/download-csv"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-stone-200 hover:border-stone-300 text-stone-700 text-xs font-semibold"
                >
                  <Download className="w-3.5 h-3.5 text-stone-500" />
                  <span>Tải CSV</span>
                </a>
              </div>

              <button
                type="button"
                onClick={handleSaveVisibility}
                disabled={isSavingVisibility}
                className="px-4 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold shadow-xs cursor-pointer disabled:opacity-60"
              >
                {isSavingVisibility ? 'Đang lưu...' : 'Lưu cài đặt hiển thị'}
              </button>
            </div>

            {visibilityFeedback && (
              <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-900 text-xs font-medium flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{visibilityFeedback}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
