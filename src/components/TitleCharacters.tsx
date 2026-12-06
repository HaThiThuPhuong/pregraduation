import React from 'react';

// 2 Adorable Bunnies hugging onto the letter 'G' and 'Graduation'
export const BunniesHuggingTitle: React.FC<{ className?: string; sizeClassName?: string }> = ({
  className = '',
  sizeClassName = 'w-[clamp(4.75rem,17vw,10.75rem)] h-[clamp(4.75rem,17vw,10.75rem)]',
}) => (
  <svg
    viewBox="0 0 170 160"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${sizeClassName} drop-shadow-md transition-transform duration-300 hover:scale-105 ${className}`}
  >
    {/* Big Fluffy White Bunny */}
    <g className="animate-float" style={{ animationDuration: '4s' }}>
      {/* Bunny Left Long Ear */}
      <path
        d="M48 22C42 4 28 6 24 24C20 42 34 68 44 76"
        fill="#FFFFFF"
        stroke="#fda4af"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M44 26C40 12 30 14 28 26C26 38 36 56 42 62"
        fill="#fbcfe8"
      />

      {/* Bunny Right Floppy Ear (slanted cute bend) */}
      <path
        d="M74 20C75 4 60 2 55 20C50 38 58 64 64 74"
        fill="#FFFFFF"
        stroke="#fda4af"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M70 24C70 12 60 11 58 24C56 37 60 54 63 62"
        fill="#fbcfe8"
      />

      {/* Bunny Body leaning forward onto the title */}
      <ellipse
        cx="58"
        cy="96"
        rx="26"
        ry="28"
        fill="#FFFFFF"
        stroke="#fda4af"
        strokeWidth="3"
      />

      {/* Bunny Head */}
      <ellipse
        cx="58"
        cy="70"
        rx="32"
        ry="28"
        fill="#FFFFFF"
        stroke="#fda4af"
        strokeWidth="3"
      />

      {/* Cute graduation ribbon on bunny ear */}
      <path
        d="M32 46L24 40L28 50L20 54L28 58L24 68L32 62"
        fill="#f43f5e"
      />
      <circle cx="30" cy="54" r="4" fill="#fb7185" />

      {/* Eyes: Happy smiling arc ^ ^ */}
      <path
        d="M42 67C45 62 52 62 55 67"
        stroke="#881337"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M66 67C69 62 76 62 79 67"
        stroke="#881337"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Rosy blush cheeks */}
      <ellipse cx="38" cy="76" rx="7" ry="4.5" fill="#f472b6" opacity="0.65" />
      <ellipse cx="82" cy="76" rx="7" ry="4.5" fill="#f472b6" opacity="0.65" />

      {/* Cute Bunny Nose & Mouth */}
      <polygon points="60,74 57,77 63,77" fill="#f43f5e" />
      <path
        d="M60 77V81M60 81C57 84 53 84 50 82M60 81C63 84 67 84 70 82"
        stroke="#881337"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Cute Whiskers */}
      <path d="M28 73L14 71M28 80L15 82" stroke="#fda4af" strokeWidth="2" strokeLinecap="round" />
      <path d="M90 73L104 71M90 80L103 82" stroke="#fda4af" strokeWidth="2" strokeLinecap="round" />

      {/* FRONT CLINGING PAWS (bám chặt đè lên mép chữ!) */}
      {/* Left Paw */}
      <g transform="translate(38, 96)">
        <ellipse cx="8" cy="14" rx="9" ry="12" fill="#FFFFFF" stroke="#fda4af" strokeWidth="3" />
        <circle cx="8" cy="18" r="3" fill="#fbcfe8" />
        <circle cx="4" cy="12" r="1.8" fill="#fbcfe8" />
        <circle cx="12" cy="12" r="1.8" fill="#fbcfe8" />
      </g>
      {/* Right Paw reaching further down to grip the letter */}
      <g transform="translate(68, 98)">
        <ellipse cx="8" cy="14" rx="9" ry="12" fill="#FFFFFF" stroke="#fda4af" strokeWidth="3" />
        <circle cx="8" cy="18" r="3" fill="#fbcfe8" />
        <circle cx="4" cy="12" r="1.8" fill="#fbcfe8" />
        <circle cx="12" cy="12" r="1.8" fill="#fbcfe8" />
      </g>
    </g>

    {/* Bunny 2: Baby Pink Bunny hugging right beside & peeking over */}
    <g className="animate-float" style={{ animationDuration: '3.6s', animationDelay: '0.6s' }}>
      {/* Baby ears */}
      <path d="M112 40C113 28 102 26 99 38C96 50 102 65 106 72" fill="#fce7f3" stroke="#f472b6" strokeWidth="2.5" />
      <path d="M109 43C110 33 103 32 101 40C99 48 103 58 105 64" fill="#fbcfe8" />
      
      <path d="M128 44C131 32 122 30 117 41C113 52 118 67 121 73" fill="#fce7f3" stroke="#f472b6" strokeWidth="2.5" />
      <path d="M125 47C127 37 121 35 118 43C115 51 118 61 120 66" fill="#fbcfe8" />

      {/* Baby head */}
      <ellipse cx="116" cy="82" rx="22" ry="19" fill="#fce7f3" stroke="#f472b6" strokeWidth="2.5" />

      {/* Baby eyes twinkling */}
      <circle cx="108" cy="80" r="3" fill="#881337" />
      <circle cx="107" cy="79" r="1" fill="#FFFFFF" />
      <circle cx="124" cy="80" r="3" fill="#881337" />
      <circle cx="123" cy="79" r="1" fill="#FFFFFF" />

      {/* Baby blush */}
      <ellipse cx="104" cy="86" rx="4.5" ry="2.5" fill="#f43f5e" opacity="0.65" />
      <ellipse cx="128" cy="86" rx="4.5" ry="2.5" fill="#f43f5e" opacity="0.65" />
      <polygon points="116,84 114,86 118,86" fill="#f43f5e" />

      {/* Baby hands holding a tiny diploma scroll tied with pink ribbon */}
      <g transform="translate(104, 94)">
        <rect x="0" y="4" width="22" height="7" rx="3.5" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.5" />
        <rect x="8" y="2" width="5" height="11" rx="2" fill="#f43f5e" />
        <ellipse cx="3" cy="7" rx="3" ry="3.5" fill="#fce7f3" stroke="#f472b6" strokeWidth="1.5" />
        <ellipse cx="19" cy="7" rx="3" ry="3.5" fill="#fce7f3" stroke="#f472b6" strokeWidth="1.5" />
      </g>
    </g>
  </svg>
);

// Adorable Kitty clinging and leaning directly over 'Party' on the right
export const CatHuggingTitle: React.FC<{ className?: string; sizeClassName?: string }> = ({
  className = '',
  sizeClassName = 'w-[clamp(4.75rem,17vw,10.75rem)] h-[clamp(4.75rem,17vw,10.75rem)]',
}) => (
  <svg
    viewBox="0 0 170 160"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${sizeClassName} drop-shadow-md transition-transform duration-300 hover:scale-105 ${className}`}
  >
    <g className="animate-float" style={{ animationDuration: '4.2s', animationDelay: '0.3s' }}>
      {/* Cat Left Pointed Ear */}
      <path
        d="M42 50L28 22C24 16 34 14 39 18L60 40"
        fill="#fed7aa"
        stroke="#f97316"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M40 43L33 25L52 38" fill="#fbcfe8" />

      {/* Cat Right Pointed Ear */}
      <path
        d="M98 40L118 18C123 14 133 16 129 22L115 50"
        fill="#fed7aa"
        stroke="#f97316"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M104 38L122 25L116 43" fill="#fbcfe8" />

      {/* Graduation Cap on Kitty's Head (Mini mortarboard with tassel!) */}
      <g transform="translate(56, 12) rotate(-8)">
        <polygon points="24,0 48,12 24,24 0,12" fill="#1e1b4b" stroke="#312e81" strokeWidth="2" />
        <rect x="14" y="14" width="20" height="9" rx="4" fill="#1e1b4b" />
        {/* Yellow tassel dangling down */}
        <path d="M24 12L40 22L43 32" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="43" cy="33" r="3" fill="#f59e0b" />
        <circle cx="24" cy="12" r="2.5" fill="#fbbf24" />
      </g>

      {/* Cat Fluffy Body leaning down onto the title */}
      <ellipse
        cx="78"
        cy="96"
        rx="28"
        ry="30"
        fill="#fff7ed"
        stroke="#f97316"
        strokeWidth="3"
      />

      {/* Cat Tail wagging up playfully */}
      <path
        d="M106 100C120 95 136 105 132 120C128 132 118 126 112 122"
        stroke="#f97316"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M106 100C120 95 136 105 132 120C128 132 118 126 112 122"
        stroke="#fed7aa"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />

      {/* Cat Head */}
      <ellipse
        cx="78"
        cy="68"
        rx="36"
        ry="30"
        fill="#fff7ed"
        stroke="#f97316"
        strokeWidth="3"
      />

      {/* Calico / Ginger Patches on face */}
      <path
        d="M48 52C53 45 66 48 64 62C61 70 51 72 45 63"
        fill="#fed7aa"
        opacity="0.9"
      />

      {/* Cat Eyes: Joyful, happy ^ ^ with little sparkle */}
      <path
        d="M57 65C60 60 67 60 70 65"
        stroke="#7c2d12"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M87 65C90 60 97 60 100 65"
        stroke="#7c2d12"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Rosy blush cheeks */}
      <ellipse cx="52" cy="74" rx="7" ry="4.5" fill="#f472b6" opacity="0.65" />
      <ellipse cx="104" cy="74" rx="7" ry="4.5" fill="#f472b6" opacity="0.65" />

      {/* Cat Nose & Smiling Mouth */}
      <polygon points="78,71 75,74 81,74" fill="#f43f5e" />
      <path
        d="M78 74V78M78 78C75 81 71 81 68 79M78 78C81 81 85 81 88 79"
        stroke="#7c2d12"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Whiskers */}
      <path d="M46 72L30 70M46 79L31 82" stroke="#fb923c" strokeWidth="2" strokeLinecap="round" />
      <path d="M110 72L126 70M110 79L125 82" stroke="#fb923c" strokeWidth="2" strokeLinecap="round" />

      {/* CLINGING CAT PAWS (2 móng tròn bám trực tiếp đè lên chữ 'Party') */}
      {/* Left Paw gripping down */}
      <g transform="translate(56, 96)">
        <ellipse cx="10" cy="15" rx="10" ry="13" fill="#fff7ed" stroke="#f97316" strokeWidth="3" />
        <circle cx="10" cy="19" r="3.5" fill="#fbcfe8" />
        <circle cx="5" cy="13" r="2" fill="#fbcfe8" />
        <circle cx="15" cy="13" r="2" fill="#fbcfe8" />
      </g>
      {/* Right Paw gripping down */}
      <g transform="translate(90, 96)">
        <ellipse cx="10" cy="15" rx="10" ry="13" fill="#fff7ed" stroke="#f97316" strokeWidth="3" />
        <circle cx="10" cy="19" r="3.5" fill="#fbcfe8" />
        <circle cx="5" cy="13" r="2" fill="#fbcfe8" />
        <circle cx="15" cy="13" r="2" fill="#fbcfe8" />
      </g>
    </g>
  </svg>
);
