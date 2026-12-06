import React from 'react';
import { Settings } from 'lucide-react';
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
  return (
    <footer className="shrink-0 bg-stone-900 text-stone-300 py-1.5 sm:py-2 px-3 sm:px-6 border-t border-rose-950/40 relative z-30">
      <div className="max-w-6xl mx-auto flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 text-center sm:text-left">
        <div className="flex items-center gap-2 min-w-0 flex-1 justify-center sm:justify-start">
          <BrandLogoMark size="sm" className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 hidden sm:block" />
          <p className="text-[clamp(8.5px,2.15vw,12px)] sm:text-xs text-stone-300 max-[339px]:whitespace-normal min-[340px]:whitespace-nowrap truncate">
            &ldquo;{partyInfo.quote}&rdquo; —{' '}
            <span className="text-rose-300 font-semibold">
              {partyInfo.graduateName}
            </span>
          </p>
        </div>

        <div className="hidden md:flex items-center gap-2 text-[11px] text-stone-400 shrink-0">
          <span>{partyInfo.venueName}</span>
          <span>·</span>
          <span>Hà Nội, 13.12.2026</span>
        </div>

        <button
          type="button"
          onClick={onOpenHostDriveSync}
          title="Cài đặt hiển thị Hộp Quà Kỷ Niệm"
          className="p-1 rounded-lg text-stone-400 hover:text-rose-300 hover:bg-stone-800 transition-colors cursor-pointer shrink-0"
          aria-label="Cài đặt hiển thị Hộp Quà Kỷ Niệm"
        >
          <Settings className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
};
