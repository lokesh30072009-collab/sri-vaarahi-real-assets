import React from 'react';

export function SriVaarahiEmblem({
  size = 48,
  monochrome = false,
}: {
  size?: number;
  monochrome?: boolean;
}) {
  const ring = monochrome ? '#FFFFFF' : '#C99738';
  const triangle = monochrome ? '#FFFFFF' : '#B91C1C';
  const inner = monochrome ? '#B91C1C' : '#FFFFFF';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="29" stroke={ring} strokeWidth="2.5" />
      <circle cx="32" cy="32" r="24" stroke={ring} strokeWidth="1" strokeOpacity="0.45" />
      {/* Inverted Crimson Triangle */}
      <path d="M16 20H48L32 49L16 20Z" fill={triangle} />
      {/* Geometric Inner House / Triangle */}
      <path d="M25 26L32 19L39 26V36H25V26Z" fill={inner} />
      <rect x="30" y="30" width="4" height="6" fill={triangle} />
    </svg>
  );
}

export function BrandLogo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <SriVaarahiEmblem size={42} monochrome={light} />
      <span className="flex flex-col leading-none">
        <span
          className={`text-[10px] font-bold uppercase tracking-[0.26em] ${
            light ? 'text-white/90' : 'text-[#C99738]'
          }`}
        >
          SRI
        </span>
        <span
          className={`font-serif text-lg font-bold tracking-wide ${
            light ? 'text-white' : 'text-[#B91C1C]'
          }`}
        >
          VAARAHI
        </span>
        <span className="mt-0.5 flex items-center gap-1.5">
          <span className={`h-px w-3 ${light ? 'bg-white/60' : 'bg-gray-400'}`} />
          <span
            className={`text-[8px] font-semibold uppercase tracking-[0.24em] ${
              light ? 'text-white/80' : 'text-gray-600'
            }`}
          >
            REAL ASSETS
          </span>
          <span className={`h-px w-3 ${light ? 'bg-white/60' : 'bg-gray-400'}`} />
        </span>
      </span>
    </span>
  );
}

export function HeroGateIllustration({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="skyFade" x1="720" y1="0" x2="720" y2="520" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="32%" stopColor="#F3F4F6" />
          <stop offset="100%" stopColor="#1F2937" />
        </linearGradient>
        <linearGradient id="archGold" x1="400" y1="120" x2="1040" y2="340" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B91C1C" />
          <stop offset="50%" stopColor="#C99738" />
          <stop offset="100%" stopColor="#991B1B" />
        </linearGradient>
      </defs>
      <rect width="1440" height="520" fill="url(#skyFade)" />
      {/* Distant landscaped skyline & hills */}
      <path d="M0 320C280 250 560 270 840 310C1080 345 1280 275 1440 295V520H0V320Z" fill="#374151" fillOpacity="0.4" />
      <path d="M0 370C360 320 720 390 1080 340C1260 315 1360 330 1440 350V520H0V370Z" fill="#111827" />

      {/* Grand Curved Entrance Canopy */}
      <path
        d="M260 390C410 190 1030 190 1180 390"
        stroke="url(#archGold)"
        strokeWidth="22"
        strokeLinecap="round"
      />
      <path
        d="M320 390C450 230 990 230 1120 390"
        stroke="#FFFFFF"
        strokeOpacity="0.35"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Gate Pillars */}
      <rect x="245" y="345" width="44" height="125" rx="4" fill="#1F2937" stroke="#C99738" strokeWidth="2" />
      <rect x="1151" y="345" width="44" height="125" rx="4" fill="#1F2937" stroke="#C99738" strokeWidth="2" />

      {/* Boulevard Perspective Road */}
      <path d="M560 520L660 375H780L880 520H560Z" fill="#1F2937" />
      <path d="M720 385V510" stroke="#C99738" strokeWidth="3" strokeDasharray="12 10" />

      {/* Landscaped Trees */}
      <circle cx="380" cy="395" r="38" fill="#15803D" fillOpacity="0.7" />
      <circle cx="435" cy="405" r="28" fill="#166534" fillOpacity="0.85" />
      <circle cx="1060" cy="395" r="38" fill="#15803D" fillOpacity="0.7" />
      <circle cx="1005" cy="405" r="28" fill="#166534" fillOpacity="0.85" />
    </svg>
  );
}

export function ArchitecturalArtwork({
  variant,
  className = '',
}: {
  variant: 'apartments' | 'villas' | 'plots' | 'ananta' | 'greenfields' | 'dhatri' | 'anvaya';
  className?: string;
}) {
  const configs: Record<
    typeof variant,
    { bg1: string; bg2: string; accent: string; highlight: string }
  > = {
    apartments: { bg1: '#0F172A', bg2: '#1E293B', accent: '#C99738', highlight: '#B91C1C' },
    villas: { bg1: '#1C1917', bg2: '#44403C', accent: '#E5C171', highlight: '#B91C1C' },
    plots: { bg1: '#064E3B', bg2: '#047857', accent: '#C99738', highlight: '#FDE68A' },
    ananta: { bg1: '#18181B', bg2: '#27272A', accent: '#C99738', highlight: '#B91C1C' },
    greenfields: { bg1: '#064E3B', bg2: '#14532D', accent: '#C99738', highlight: '#86EFAC' },
    dhatri: { bg1: '#1E1B4B', bg2: '#312E81', accent: '#E5C171', highlight: '#B91C1C' },
    anvaya: { bg1: '#292524', bg2: '#44403C', accent: '#C99738', highlight: '#FCA5A5' },
  };

  const c = configs[variant];

  return (
    <svg
      viewBox="0 0 800 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`art-${variant}`} x1="0" y1="0" x2="800" y2="520" gradientUnits="userSpaceOnUse">
          <stop stopColor={c.bg1} />
          <stop offset="1" stopColor={c.bg2} />
        </linearGradient>
      </defs>
      <rect width="800" height="520" fill={`url(#art-${variant})`} />
      <circle cx="630" cy="120" r="140" stroke={c.accent} strokeOpacity="0.2" strokeWidth="2" />
      <circle cx="630" cy="120" r="56" fill={c.accent} fillOpacity="0.85" />

      {variant === 'apartments' && (
        <g>
          <rect x="210" y="130" width="130" height="310" rx="6" fill="#334155" stroke={c.accent} strokeWidth="2" />
          <rect x="370" y="90" width="150" height="350" rx="6" fill="#1E293B" stroke={c.accent} strokeWidth="2" />
          <rect x="545" y="170" width="110" height="270" rx="6" fill="#334155" stroke={c.accent} strokeWidth="2" />
          <path d="M120 440H680" stroke={c.accent} strokeWidth="4" />
        </g>
      )}

      {(variant === 'villas' || variant === 'anvaya') && (
        <g>
          <rect x="180" y="250" width="440" height="170" rx="6" fill="#292524" stroke={c.accent} strokeWidth="2.5" />
          <rect x="230" y="180" width="240" height="80" rx="4" fill="#1C1917" stroke={c.accent} strokeWidth="2" />
          <rect x="260" y="290" width="120" height="90" fill="#FEF3C7" fillOpacity="0.8" />
          <rect x="430" y="290" width="140" height="130" fill={c.highlight} fillOpacity="0.85" />
        </g>
      )}

      {(variant === 'plots' || variant === 'ananta' || variant === 'greenfields' || variant === 'dhatri') && (
        <g>
          <path d="M0 350C200 290 420 330 800 280V520H0V350Z" fill="#065F46" fillOpacity="0.55" />
          <path d="M140 460L330 330H470L660 460H140Z" fill="#111827" stroke={c.accent} strokeWidth="2" />
          <path d="M400 335V455" stroke={c.accent} strokeWidth="3" strokeDasharray="10 8" />
          <circle cx="230" cy="360" r="24" fill="#10B981" fillOpacity="0.7" />
          <circle cx="570" cy="360" r="24" fill="#10B981" fillOpacity="0.7" />
        </g>
      )}
    </svg>
  );
}
