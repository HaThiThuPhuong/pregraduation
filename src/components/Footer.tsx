import React from 'react';
import { Heart, ArrowUp, Settings } from 'lucide-react';
import { PartyInfo } from '../types';
import { BrandLogoMark } from './BrandLogo';

interface FooterProps {
  partyInfo: PartyInfo;
  onOpenHostDriveSync: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  partyInfo,
  onOpenHostDriveSync,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-stone-900 text-stone-300 py-12 border-t border-rose-950/40 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-stone-800 text-center md:text-left">
          <div>
            <div className="flex items-center justify-center md:justify-start gap-2.5 group">
              <BrandLogoMark size="sm" />
              <span className="text-xl font-bold bg-gradient-to-r from-rose-400 to-pink-400 bg-clip-text text-transparent">
                Graduation Party
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-rose-950 text-rose-300 border border-rose-800">
                {partyInfo.classYear}
              </span>
            </div>
            <p className="text-[clamp(9.5px,2.35vw,12px)] sm:text-xs text-stone-400 mt-1.5 whitespace-nowrap">
              &ldquo;{partyInfo.quote}&rdquo; —{' '}
              <span className="text-rose-300 font-medium">
                {partyInfo.graduateName}
              </span>
            </p>
          </div>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-xs font-semibold text-rose-300 border border-stone-700 transition-colors shadow-xs cursor-pointer"
          >
            <span>Về đầu trang</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div className="flex items-center gap-1.5">
            <span>Thiết kế dành tặng cho ngày Lễ Tốt Nghiệp</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
            <span>2026</span>
          </div>

          <div className="flex items-center gap-4 text-stone-400">
            <span>{partyInfo.venueName}</span>
            <span>·</span>
            <span>Hà Nội, Việt Nam</span>
            <button
              type="button"
              onClick={onOpenHostDriveSync}
              title="Cài đặt hiển thị Hộp Quà Kỷ Niệm"
              className="p-1.5 rounded-lg text-stone-500 hover:text-rose-300 hover:bg-stone-800 transition-colors cursor-pointer"
              aria-label="Cài đặt hiển thị Hộp Quà Kỷ Niệm"
            >
              <Settings className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
