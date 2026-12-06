import React, { useState } from 'react';
import { MapPin, Navigation, Copy, Check, ExternalLink, Phone } from 'lucide-react';
import { PartyInfo } from '../types';

interface DetailsAndMapSectionProps {
  partyInfo: PartyInfo;
}

export const DetailsAndMapSection: React.FC<DetailsAndMapSectionProps> = ({ partyInfo }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(`${partyInfo.venueName}, ${partyInfo.venueAddress}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  const mapQuery = `${partyInfo.venueName.replace(/^Phòng Khánh tiết,\s*/i, '')}, ${partyInfo.venueAddress}`;

  return (
    <section
      id="venue-details"
      className="py-6 sm:py-8 lg:py-10 scroll-mt-16 bg-white relative"
    >
      <div className="w-full max-w-4xl mx-auto px-3 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-2.5 sm:mb-4">
          <h2 className="text-[clamp(1.65rem,4.5vw,2.75rem)] font-normal font-wavy text-rose-700 tracking-wide leading-[1.35] pt-0.5">
            Địa Điểm Tổ Chức
          </h2>
          <p className="text-stone-600 text-[11px] sm:text-xs max-w-lg mx-auto font-medium">
            Rất mong được đón tiếp bạn trong ngày trọng đại này 💕
          </p>
        </div>

        {/* Focused Venue & Direct Google Maps Card */}
        <div className="space-y-2.5 sm:space-y-3">
          <div className="bg-white rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 border-2 border-rose-200 shadow-sm relative overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 sm:pb-3 border-b border-rose-100">
              <div className="min-w-0">
                <span className="text-[10px] font-bold text-rose-600 uppercase tracking-wider">
                  ĐỊA ĐIỂM CHÀO ĐÓN BẠN
                </span>
                <a
                  href={partyInfo.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Ấn vào để Google Maps tự chỉ đường"
                  className="group block"
                >
                  <h3 className="text-sm sm:text-lg font-extrabold text-stone-900 group-hover:text-rose-600 transition-colors mt-0.5 underline decoration-rose-300 underline-offset-4 group-hover:decoration-rose-500">
                    {partyInfo.venueName} 🚗
                  </h3>
                </a>
                <p className="text-[11px] sm:text-xs font-semibold text-stone-600 mt-1 flex items-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                  <span>{partyInfo.venueAddress}</span>
                </p>
              </div>

              {/* Quick copy address */}
              <button
                onClick={handleCopyAddress}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-semibold transition-all shrink-0 self-start sm:self-auto shadow-2xs cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700">Đã sao chép!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Sao chép địa chỉ</span>
                  </>
                )}
              </button>
            </div>

            {/* Map Preview Graphic & Direct Action */}
            <div className="mt-2.5 sm:mt-3 relative rounded-xl sm:rounded-2xl overflow-hidden border border-rose-200 bg-rose-50/50">
              <div className="w-full h-[clamp(180px,33dvh,260px)] bg-stone-100 relative">
                  <iframe
                    title="Google Maps Location"
                    className="w-full h-full border-0 filter contrast-105"
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(
                      mapQuery
                    )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                    loading="lazy"
                  />
                <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:right-auto flex flex-wrap gap-2">
                  <a
                    href={partyInfo.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-initial px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-[11px] sm:text-xs shadow-md transition-all flex items-center justify-center gap-1.5 hover:scale-102"
                  >
                    <Navigation className="w-3.5 h-3.5 animate-pulse" />
                    <span>Ấn vào để Google Maps tự chỉ đường 🚗</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Contact Box */}
          <div className="bg-stone-50 rounded-xl sm:rounded-2xl p-2.5 sm:p-3 border border-stone-200 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs text-stone-600">
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-stone-400 shrink-0" />
              <span>Cần hỗ trợ đón tiếp hoặc chỉ đường?</span>
            </span>
            <a
              href={`tel:${partyInfo.contactPhone.replace(/\s+/g, '')}`}
              className="font-bold text-rose-600 hover:text-rose-700 whitespace-nowrap"
            >
              Hotline: {partyInfo.contactPhone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
