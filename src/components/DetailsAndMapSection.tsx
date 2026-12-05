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
    <section id="venue-details" className="py-8 sm:py-12 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal font-wavy text-rose-700 tracking-wide">
            Địa Điểm Tổ Chức
          </h2>
          <p className="mt-1 text-stone-600 text-xs sm:text-sm max-w-lg mx-auto font-medium">
            Rất mong được đón tiếp bạn trong ngày trọng đại này 💕
          </p>
        </div>

        {/* Focused Venue & Direct Google Maps Card */}
        <div className="space-y-4">
          <div className="bg-white rounded-3xl p-5 sm:p-7 border-2 border-rose-200 shadow-sm relative overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-rose-100">
              <div>
                <span className="text-[11px] font-bold text-rose-600 uppercase tracking-wider">
                  ĐỊA ĐIỂM CHÀO ĐÓN BẠN
                </span>
                <a
                  href={partyInfo.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Ấn vào để Google Maps tự chỉ đường"
                  className="group block"
                >
                  <h3 className="text-base sm:text-xl font-extrabold text-stone-900 group-hover:text-rose-600 transition-colors mt-1 underline decoration-rose-300 underline-offset-4 group-hover:decoration-rose-500">
                    {partyInfo.venueName} 🚗
                  </h3>
                </a>
                <p className="text-xs sm:text-sm font-semibold text-stone-600 mt-1.5 flex items-start gap-1.5">
                  <MapPin className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>{partyInfo.venueAddress}</span>
                </p>
              </div>

              {/* Quick copy address */}
              <button
                onClick={handleCopyAddress}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-semibold transition-all shrink-0 self-start sm:self-auto shadow-2xs cursor-pointer"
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
            <div className="mt-4 relative rounded-2xl overflow-hidden border border-rose-200 bg-rose-50/50">
              {/* Embed OpenStreetMap / Google Maps iframe preview */}
              <div className="w-full h-60 sm:h-72 bg-stone-100 relative">
                  <iframe
                    title="Google Maps Location"
                    className="w-full h-full border-0 filter contrast-105"
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(
                      mapQuery
                    )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                    loading="lazy"
                  />
                {/* Overlay button directing to turn-by-turn navigation */}
                <div className="absolute bottom-3 left-3 right-3 sm:right-auto flex flex-wrap gap-2">
                  <a
                    href={partyInfo.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 hover:scale-102"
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
          <div className="bg-stone-50 rounded-2xl p-3.5 border border-stone-200 flex items-center justify-between text-xs text-stone-600">
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-stone-400" />
              <span>Cần hỗ trợ đón tiếp hoặc chỉ đường?</span>
            </span>
            <a
              href={`tel:${partyInfo.contactPhone.replace(/\s+/g, '')}`}
              className="font-bold text-rose-600 hover:text-rose-700"
            >
              Hotline: {partyInfo.contactPhone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
