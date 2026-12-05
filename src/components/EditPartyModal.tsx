import React, { useState } from 'react';
import { PartyInfo } from '../types';
import { X, Check, RotateCcw, Sparkles } from 'lucide-react';
import { DEFAULT_PARTY_INFO } from '../data/defaultData';

interface EditPartyModalProps {
  partyInfo: PartyInfo;
  isOpen: boolean;
  onClose: () => void;
  onSave: (newInfo: PartyInfo) => void;
}

export const EditPartyModal: React.FC<EditPartyModalProps> = ({
  partyInfo,
  isOpen,
  onClose,
  onSave,
}) => {
  const [formData, setFormData] = useState<PartyInfo>({ ...partyInfo });

  if (!isOpen) return null;

  const handleChange = (field: keyof PartyInfo, value: string) => {
    setFormData((prev) => {
      const updated = { ...prev, [field]: value };
      // If venue address changed, automatically update Google maps navigation link
      if (field === 'venueAddress') {
        updated.mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
          value
        )}`;
      }
      return updated;
    });
  };

  const handleReset = () => {
    setFormData({ ...DEFAULT_PARTY_INFO });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-xs animate-fadeIn">
      <div className="relative max-w-xl w-full bg-white rounded-3xl shadow-2xl border border-rose-200 p-6 sm:p-8 max-h-[90vh] overflow-y-auto text-left">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-500 hover:text-stone-900 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-rose-500" />
          <h3 className="text-xl font-bold text-stone-900">
            Tùy Chỉnh Thông Tin Buổi Tiệc
          </h3>
        </div>
        <p className="text-xs text-stone-500 mb-6">
          Chỉnh sửa thông tin cá nhân, ngày giờ và địa chỉ để biến trang web thành thiệp mời thực tế của bạn!
        </p>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-stone-700 mb-1">Họ và tên tân cử nhân</label>
              <input
                type="text"
                value={formData.graduateName}
                onChange={(e) => handleChange('graduateName', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-rose-200 focus:border-rose-500 outline-none"
                required
              />
            </div>
            <div>
              <label className="block font-bold text-stone-700 mb-1">Tên thân mật / Nickname</label>
              <input
                type="text"
                value={formData.nickname}
                onChange={(e) => handleChange('nickname', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-rose-200 focus:border-rose-500 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-stone-700 mb-1">Trường học / Viện</label>
              <input
                type="text"
                value={formData.schoolName}
                onChange={(e) => handleChange('schoolName', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-rose-200 focus:border-rose-500 outline-none"
                required
              />
            </div>
            <div>
              <label className="block font-bold text-stone-700 mb-1">Chuyên ngành / Niên khóa</label>
              <input
                type="text"
                value={formData.major}
                onChange={(e) => handleChange('major', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-rose-200 focus:border-rose-500 outline-none"
              />
            </div>
          </div>

          {/* Quote */}
          <div>
            <label className="block font-bold text-stone-700 mb-1">
              Câu nói tâm tình (Lời mở đầu)
            </label>
            <input
              type="text"
              value={formData.quote}
              onChange={(e) => handleChange('quote', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-rose-200 focus:border-rose-500 outline-none"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-stone-700 mb-1">Ngày tổ chức</label>
              <input
                type="text"
                value={formData.dateStr}
                onChange={(e) => handleChange('dateStr', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-rose-200 focus:border-rose-500 outline-none"
                required
              />
            </div>
            <div>
              <label className="block font-bold text-stone-700 mb-1">Giờ tổ chức</label>
              <input
                type="text"
                value={formData.timeStr}
                onChange={(e) => handleChange('timeStr', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-rose-200 focus:border-rose-500 outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-stone-700 mb-1">Tên sảnh / Hội trường</label>
            <input
              type="text"
              value={formData.venueName}
              onChange={(e) => handleChange('venueName', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-rose-200 focus:border-rose-500 outline-none"
              required
            />
          </div>

          <div>
            <label className="block font-bold text-stone-700 mb-1">Địa chỉ chi tiết (Chỉ đường GG Maps)</label>
            <input
              type="text"
              value={formData.venueAddress}
              onChange={(e) => handleChange('venueAddress', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-rose-200 focus:border-rose-500 outline-none"
              required
            />
          </div>

          <div className="pt-4 flex items-center justify-between gap-3 border-t border-stone-200">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-stone-600 hover:bg-stone-100 text-xs font-semibold transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Khôi phục mặc định</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl border border-stone-200 text-stone-700 hover:bg-stone-50 font-semibold text-xs transition-colors"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs shadow-xs transition-all flex items-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                <span>Lưu thay đổi</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
