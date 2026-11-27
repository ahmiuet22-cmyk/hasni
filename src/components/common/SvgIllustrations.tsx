import React from 'react';

// Soft Dreamy Teddy Bear Illustration
export const TeddyBear: React.FC<{ className?: string; size?: number; hasCrown?: boolean }> = ({
  className = '',
  size = 120,
  hasCrown = true,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`transition-transform duration-300 ${className}`}
  >
    <defs>
      <radialGradient id="teddyBody" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#EFE3D3" />
        <stop offset="70%" stopColor="#DFCEBA" />
        <stop offset="100%" stopColor="#CDB7A0" />
      </radialGradient>
      <radialGradient id="teddyInnerEar" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFE8EB" />
        <stop offset="100%" stopColor="#E6C8CE" />
      </radialGradient>
      <linearGradient id="blueRibbon" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#79B3EC" />
        <stop offset="100%" stopColor="#3A7DCD" />
      </linearGradient>
      <linearGradient id="goldCrown" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFE59E" />
        <stop offset="50%" stopColor="#DFB15B" />
        <stop offset="100%" stopColor="#B88628" />
      </linearGradient>
      <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>

    {/* Cloud / Pillow under Teddy */}
    <ellipse cx="100" cy="180" rx="65" ry="14" fill="#E1EDF9" opacity="0.75" />
    <ellipse cx="75" cy="177" rx="35" ry="12" fill="#FFFFFF" opacity="0.9" />
    <ellipse cx="125" cy="177" rx="35" ry="12" fill="#FFFFFF" opacity="0.9" />

    {/* Ears */}
    <circle cx="60" cy="55" r="22" fill="url(#teddyBody)" stroke="#C4AD94" strokeWidth="2" />
    <circle cx="60" cy="55" r="13" fill="url(#teddyInnerEar)" />

    <circle cx="140" cy="55" r="22" fill="url(#teddyBody)" stroke="#C4AD94" strokeWidth="2" />
    <circle cx="140" cy="55" r="13" fill="url(#teddyInnerEar)" />

    {/* Crown */}
    {hasCrown && (
      <g filter="url(#softGlow)" transform="translate(76, 20) scale(0.65)">
        <path
          d="M37 28 L15 10 L25 40 L49 40 L59 10 L47 28 L37 10 Z"
          fill="url(#goldCrown)"
          stroke="#B88628"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="37" cy="8" r="3.5" fill="#FFE59E" stroke="#B88628" strokeWidth="1" />
        <circle cx="13" cy="8" r="2.5" fill="#FFE59E" stroke="#B88628" strokeWidth="1" />
        <circle cx="61" cy="8" r="2.5" fill="#FFE59E" stroke="#B88628" strokeWidth="1" />
        {/* Crown Jewel */}
        <circle cx="37" cy="30" r="2" fill="#79B3EC" />
      </g>
    )}

    {/* Body */}
    <ellipse cx="100" cy="130" rx="46" ry="42" fill="url(#teddyBody)" stroke="#C4AD94" strokeWidth="2" />
    {/* Tummy patch */}
    <ellipse cx="100" cy="134" rx="28" ry="24" fill="#FAF6EE" opacity="0.8" />
    {/* Cute Heart on Tummy */}
    <path
      d="M100 132 C97 127 88 128 88 135 C88 141 100 148 100 148 C100 148 112 141 112 135 C112 128 103 127 100 132 Z"
      fill="#A3CCF3"
      opacity="0.8"
    />

    {/* Arms */}
    <ellipse cx="62" cy="120" rx="14" ry="22" fill="url(#teddyBody)" transform="rotate(22, 62, 120)" stroke="#C4AD94" strokeWidth="1.5" />
    <ellipse cx="138" cy="120" rx="14" ry="22" fill="url(#teddyBody)" transform="rotate(-22, 138, 120)" stroke="#C4AD94" strokeWidth="1.5" />

    {/* Feet / Paws */}
    <ellipse cx="70" cy="162" rx="19" ry="14" fill="url(#teddyBody)" stroke="#C4AD94" strokeWidth="1.5" />
    <circle cx="70" cy="161" r="9" fill="url(#teddyInnerEar)" />
    <circle cx="64" cy="153" r="2.5" fill="url(#teddyInnerEar)" />
    <circle cx="70" cy="151" r="2.5" fill="url(#teddyInnerEar)" />
    <circle cx="76" cy="153" r="2.5" fill="url(#teddyInnerEar)" />

    <ellipse cx="130" cy="162" rx="19" ry="14" fill="url(#teddyBody)" stroke="#C4AD94" strokeWidth="1.5" />
    <circle cx="130" cy="161" r="9" fill="url(#teddyInnerEar)" />
    <circle cx="124" cy="153" r="2.5" fill="url(#teddyInnerEar)" />
    <circle cx="130" cy="151" r="2.5" fill="url(#teddyInnerEar)" />
    <circle cx="136" cy="153" r="2.5" fill="url(#teddyInnerEar)" />

    {/* Head */}
    <circle cx="100" cy="80" r="42" fill="url(#teddyBody)" stroke="#C4AD94" strokeWidth="2" />

    {/* Snout */}
    <ellipse cx="100" cy="90" rx="20" ry="15" fill="#FAF6EE" stroke="#D8C3AC" strokeWidth="1" />
    <path
      d="M93 84 C93 80 107 80 107 84 C107 88 102 91 100 91 C98 91 93 88 93 84 Z"
      fill="#4A3B32"
    />
    <path d="M100 91 L100 97" stroke="#4A3B32" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M94 96 Q100 100 106 96" stroke="#4A3B32" strokeWidth="1.5" strokeLinecap="round" fill="none" />

    {/* Eyes */}
    <circle cx="82" cy="74" r="4" fill="#362923" />
    <circle cx="84" cy="72" r="1.3" fill="#FFFFFF" />
    <circle cx="118" cy="74" r="4" fill="#362923" />
    <circle cx="120" cy="72" r="1.3" fill="#FFFFFF" />

    {/* Blush */}
    <ellipse cx="73" cy="84" rx="7" ry="4" fill="#F8B6C3" opacity="0.5" />
    <ellipse cx="127" cy="84" rx="7" ry="4" fill="#F8B6C3" opacity="0.5" />

    {/* Baby Blue Bow Tie */}
    <g transform="translate(100, 107)">
      <path d="M0 -3 L-16 -10 L-16 4 Z" fill="url(#blueRibbon)" />
      <path d="M0 -3 L16 -10 L16 4 Z" fill="url(#blueRibbon)" />
      <circle cx="0" cy="-3" r="4" fill="#DFB15B" stroke="#B88628" strokeWidth="1" />
      <path d="M-3 0 L-6 12 L-1 10 Z" fill="url(#blueRibbon)" />
      <path d="M3 0 L6 12 L1 10 Z" fill="url(#blueRibbon)" />
    </g>
  </svg>
);

// Whimsical Floating Balloon
export const WhimsicalBalloon: React.FC<{
  color?: 'blue' | 'gold' | 'cream' | 'white';
  size?: number;
  className?: string;
}> = ({ color = 'blue', size = 60, className = '' }) => {
  const colorMap = {
    blue: { fill: 'url(#balloonBlue)', string: '#79B3EC' },
    gold: { fill: 'url(#balloonGold)', string: '#DFB15B' },
    cream: { fill: 'url(#balloonCream)', string: '#CDB7A0' },
    white: { fill: 'url(#balloonWhite)', string: '#A3CCF3' },
  };

  return (
    <svg
      width={size}
      height={size * 1.5}
      viewBox="0 0 100 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <radialGradient id="balloonBlue" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8" />
          <stop offset="30%" stopColor="#A3CCF3" />
          <stop offset="85%" stopColor="#5498E4" />
          <stop offset="100%" stopColor="#3A7DCD" />
        </radialGradient>
        <radialGradient id="balloonGold" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFFDF9" stopOpacity="0.8" />
          <stop offset="35%" stopColor="#FBE8B3" />
          <stop offset="80%" stopColor="#DFB15B" />
          <stop offset="100%" stopColor="#B88628" />
        </radialGradient>
        <radialGradient id="balloonCream" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#FAF6EE" />
          <stop offset="100%" stopColor="#E2D4BE" />
        </radialGradient>
        <radialGradient id="balloonWhite" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#F0F6FC" />
          <stop offset="100%" stopColor="#D5E6F7" />
        </radialGradient>
      </defs>

      {/* Balloon String */}
      <path
        d="M50 82 Q45 105 54 125 T48 148"
        stroke={colorMap[color].string}
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
        opacity="0.75"
      />

      {/* Balloon Knot */}
      <polygon points="46,80 54,80 51,84 49,84" fill={colorMap[color].string} />

      {/* Balloon Body */}
      <ellipse cx="50" cy="46" rx="36" ry="40" fill={colorMap[color].fill} />

      {/* Balloon Highlight */}
      <ellipse cx="36" cy="30" rx="10" ry="16" transform="rotate(-25, 36, 30)" fill="#FFFFFF" opacity="0.45" />
      <circle cx="30" cy="18" r="3" fill="#FFFFFF" opacity="0.6" />
    </svg>
  );
};

// Dreamy Fluffy Cloud
export const FluffyCloud: React.FC<{ className?: string; size?: number; opacity?: number }> = ({
  className = '',
  size = 140,
  opacity = 0.9,
}) => (
  <svg
    width={size}
    height={size * 0.55}
    viewBox="0 0 160 88"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={{ opacity }}
  >
    <defs>
      <linearGradient id="cloudGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="70%" stopColor="#F0F6FC" />
        <stop offset="100%" stopColor="#Dceaf8" />
      </linearGradient>
    </defs>
    <path
      d="M32 68 C18 68 8 58 8 45 C8 33 17 24 28 23 C31 10 44 2 58 2 C72 2 83 9 88 20 C93 15 101 12 110 12 C125 12 138 23 140 37 C148 40 154 48 154 57 C154 68 144 76 132 76 L32 76 Z"
      fill="url(#cloudGrad)"
      stroke="rgba(255,255,255,0.8)"
      strokeWidth="1.5"
    />
  </svg>
);

// Sparkle / Twinkle Star
export const StarSparkle: React.FC<{ className?: string; size?: number; color?: string }> = ({
  className = '',
  size = 20,
  color = '#DFB15B',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z"
      fill={color}
    />
  </svg>
);

// Crescent Moon with Little Star
export const CrescentMoon: React.FC<{ className?: string; size?: number }> = ({
  className = '',
  size = 64,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <defs>
      <linearGradient id="moonGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFF4D0" />
        <stop offset="50%" stopColor="#FBE8B3" />
        <stop offset="100%" stopColor="#DFB15B" />
      </linearGradient>
    </defs>
    <path
      d="M45 10 C26 10 12 25 12 44 C12 63 27 78 46 78 C57 78 66 73 72 65 C54 64 40 49 40 31 C40 22 44 14 51 9 C49 9 47 10 45 10 Z"
      fill="url(#moonGrad)"
      stroke="#DFB15B"
      strokeWidth="1"
    />
    {/* Sweet Sleeping Face details */}
    <path d="M28 42 Q32 46 36 42" stroke="#B88628" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    <circle cx="28" cy="48" r="2.5" fill="#F8B6C3" opacity="0.6" />
    {/* Little star hanging */}
    <circle cx="60" cy="24" r="2" fill="#FFE8B3" />
    <circle cx="68" cy="38" r="3" fill="#FFE8B3" />
  </svg>
);

// Birthday Cake 1st with Candle & Flame
export const BirthdayCake1st: React.FC<{ className?: string; size?: number }> = ({
  className = '',
  size = 180,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <defs>
      <linearGradient id="candleFlm" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0%" stopColor="#FF7A00" />
        <stop offset="60%" stopColor="#FFD200" />
        <stop offset="100%" stopColor="#FFFFFF" />
      </linearGradient>
      <radialGradient id="cakePlate" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FAF6EE" />
        <stop offset="85%" stopColor="#E5DAC6" />
        <stop offset="100%" stopColor="#CBBBA1" />
      </radialGradient>
      <linearGradient id="cakeFrosting" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#E1EDF9" />
      </linearGradient>
      <linearGradient id="cakeBase" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#79B3EC" />
        <stop offset="100%" stopColor="#5498E4" />
      </linearGradient>
    </defs>

    {/* Cake Stand / Plate */}
    <ellipse cx="100" cy="175" rx="75" ry="12" fill="url(#cakePlate)" stroke="#DFB15B" strokeWidth="1.5" />
    <ellipse cx="100" cy="178" rx="40" ry="6" fill="#CBBBA1" opacity="0.6" />

    {/* Bottom Tier */}
    <rect x="42" y="115" width="116" height="48" rx="6" fill="url(#cakeBase)" />
    {/* Cake stripes or dots */}
    <circle cx="62" cy="140" r="4" fill="#FBE8B3" />
    <circle cx="82" cy="135" r="3" fill="#FFFFFF" />
    <circle cx="102" cy="142" r="4.5" fill="#FBE8B3" />
    <circle cx="122" cy="136" r="3" fill="#FFFFFF" />
    <circle cx="142" cy="141" r="4" fill="#FBE8B3" />

    {/* Bottom Drips / Cream */}
    <path
      d="M42 118 Q50 130 58 118 Q66 128 74 118 Q82 132 90 118 Q98 126 106 118 Q114 130 122 118 Q130 127 138 118 Q146 131 158 118 L158 112 L42 112 Z"
      fill="url(#cakeFrosting)"
    />

    {/* Top Tier */}
    <rect x="62" y="72" width="76" height="42" rx="5" fill="#FAF6EE" stroke="#E1EDF9" strokeWidth="1" />
    {/* Blue delicate frosting ribbon */}
    <path
      d="M62 76 Q68 85 74 76 Q80 87 88 76 Q96 85 104 76 Q112 87 120 76 Q128 85 138 76 L138 70 L62 70 Z"
      fill="#A3CCF3"
    />

    {/* Number "1" Candle */}
    <g transform="translate(100, 48)">
      {/* Candle Body */}
      <path
        d="M-4 18 L2 18 L2 -6 L-4 -2 Z"
        fill="#DFB15B"
        stroke="#B88628"
        strokeWidth="0.8"
      />
      {/* Wick */}
      <line x1="-1" y1="-6" x2="-1" y2="-12" stroke="#4A3B32" strokeWidth="1.5" strokeLinecap="round" />
      {/* Flame */}
      <ellipse cx="-1" cy="-18" rx="4.5" ry="9" fill="url(#candleFlm)" />
      <circle cx="-1" cy="-16" r="2" fill="#FFFFFF" opacity="0.9" />
    </g>

    {/* Sparkles around cake */}
    <circle cx="36" cy="100" r="2.5" fill="#DFB15B" />
    <circle cx="164" cy="95" r="2" fill="#DFB15B" />
    <circle cx="48" cy="65" r="1.5" fill="#79B3EC" />
    <circle cx="152" cy="68" r="2.5" fill="#79B3EC" />
  </svg>
);

// Placeholder image graphic (for baby photo uploads)
export const BabyPhotoPlaceholder: React.FC<{
  title?: string;
  subtitle?: string;
  className?: string;
  aspect?: 'square' | 'portrait' | 'landscape';
  onClick?: () => void;
}> = ({
  title = "Baby's Photograph",
  subtitle = "Click or tap to upload photo",
  className = "",
  aspect = "portrait",
  onClick,
}) => {
  const aspectClass =
    aspect === 'square'
      ? 'aspect-square'
      : aspect === 'landscape'
      ? 'aspect-[4/3]'
      : 'aspect-[3/4]';

  return (
    <div
      onClick={onClick}
      role="button"
      tabIndex={0}
      className={`relative group overflow-hidden rounded-3xl bg-gradient-to-b from-[#142646] via-[#0E1C33] to-[#0A1424] border-2 border-dashed border-pastel-gold/40 hover:border-pastel-gold flex flex-col items-center justify-center p-6 text-center transition-all duration-300 hover:shadow-gold-glow cursor-pointer ${aspectClass} ${className}`}
    >
      {/* Decorative corners */}
      <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-pastel-gold/60 rounded-tl-sm pointer-events-none" />
      <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-pastel-gold/60 rounded-tr-sm pointer-events-none" />
      <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-pastel-gold/60 rounded-bl-sm pointer-events-none" />
      <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-pastel-gold/60 rounded-br-sm pointer-events-none" />

      {/* Floating subtle icons inside placeholder */}
      <div className="mb-4 relative">
        <div className="w-20 h-20 rounded-full bg-slate-800 shadow-md flex items-center justify-center text-pastel-gold group-hover:scale-110 group-hover:text-amber-400 transition-all duration-300 border border-pastel-gold/30">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
        </div>
        <div className="absolute -bottom-1 -right-1 bg-pastel-gold text-slate-950 p-1.5 rounded-full shadow-sm font-bold">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
        </div>
      </div>

      <h4 className="font-serif text-lg md:text-xl font-semibold text-white mb-1 group-hover:text-pastel-gold transition-colors">
        {title}
      </h4>
      <p className="text-xs md:text-sm text-slate-300 max-w-[200px] leading-relaxed">
        {subtitle}
      </p>

      <span className="mt-4 px-3 py-1.5 rounded-full bg-gradient-to-r from-pastel-gold to-amber-600 text-slate-950 font-bold text-xs shadow-sm hover:scale-105 transition-all">
        Upload Photo
      </span>
    </div>
  );
};
