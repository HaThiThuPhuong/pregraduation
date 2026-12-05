import React from 'react';

interface BrandLogoMarkProps {
  size?: 'sm' | 'md';
  className?: string;
}

export const BrandLogoMark: React.FC<BrandLogoMarkProps> = ({
  size = 'md',
  className = '',
}) => {
  const dim = size === 'sm' ? 'w-9 h-9' : 'w-10 h-10';

  return (
    <div
      className={`${dim} shrink-0 rounded-full drop-shadow-xs transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3 ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
        <defs>
          <linearGradient id="tpLogoRing" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="55%" stopColor="#ec4899" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
          <radialGradient id="tpLogoSeal" cx="24" cy="20" r="20" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="70%" stopColor="#fff1f2" />
            <stop offset="100%" stopColor="#ffe4e6" />
          </radialGradient>
          <linearGradient id="tpLogoMono" x1="14" y1="23" x2="34" y2="37" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#e11d48" />
            <stop offset="100%" stopColor="#9f1239" />
          </linearGradient>
        </defs>

        {/* Outer rose-gold seal ring */}
        <circle cx="24" cy="24" r="22.5" fill="url(#tpLogoRing)" />
        <circle cx="24" cy="24" r="19.5" fill="url(#tpLogoSeal)" stroke="#fef3c7" strokeWidth="1.2" />
        <circle cx="24" cy="24" r="17.4" stroke="#fda4af" strokeWidth="0.7" strokeDasharray="2 2.2" />

        {/* Graduation Cap */}
        <path d="M17.5 15.2 V18.6 C17.5 20.3 30.5 20.3 30.5 18.6 V15.2 Z" fill="#9f1239" />
        <path
          d="M24 7.8 L36.2 12.6 L24 17.4 L11.8 12.6 Z"
          fill="#881337"
          stroke="#ffe4e6"
          strokeWidth="0.7"
          strokeLinejoin="round"
        />

        {/* Gold tassel */}
        <circle cx="24" cy="12.5" r="1.15" fill="#fbbf24" />
        <path d="M24 12.5 Q32.5 13.5 33.4 19.6" stroke="#f59e0b" strokeWidth="1.35" strokeLinecap="round" />
        <path d="M33.4 19.4 L32.2 22.3 H34.6 Z" fill="#fbbf24" />

        {/* Personalized TP Monogram (Thu Phương) */}
        <path
          d="M13.6 24.4 Q18.5 23.1 23.2 24.4 M18.4 24.1 Q17.9 30 17.4 35.3"
          stroke="url(#tpLogoMono)"
          strokeWidth="2.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M25.4 24.3 Q24.9 30 24.4 35.3 M25.2 24.6 C31.4 23.5 34.4 25.8 33.4 28.9 C32.4 31.6 27.6 31.3 25.1 30.7"
          stroke="url(#tpLogoMono)"
          strokeWidth="2.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Celebratory sparkle & sakura petal */}
        <path
          d="M11.5 29.5 L12.3 31.3 L14.1 32.1 L12.3 32.9 L11.5 34.7 L10.7 32.9 L8.9 32.1 L10.7 31.3 Z"
          fill="#f59e0b"
        />
        <circle cx="35.5" cy="33.5" r="1.4" fill="#fb7185" />
      </svg>
    </div>
  );
};
