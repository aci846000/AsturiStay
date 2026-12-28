import React from 'react';

/**
 * Playful-minimalist architectural room illustrations in Charcoal (#14181A),
 * Warm Cream (#E6DED8), and flat editorial accents.
 */
export function RoomIllustration({
  type = 'pavilion',
  accent = '#F4B942',
  slideIndex = 0,
  variant = 'onCream', // 'onCream' | 'onDark'
  className = 'w-full h-36',
}) {
  const strokeMain = variant === 'onDark' ? '#E6DED8' : '#14181A';
  const fillSoft = variant === 'onDark' ? '#2B3033' : '#D8CEC6';
  const fillCard = variant === 'onDark' ? '#14181A' : '#E6DED8';

  // Slide 1: Desk / Workspace angle
  if (slideIndex === 1) {
    return (
      <svg viewBox="0 0 240 160" fill="none" className={className} aria-hidden="true">
        {/* Window Arch */}
        <path
          d="M65 110V52C65 32.67 80.67 17 100 17H140C159.33 17 175 32.67 175 52V110"
          fill={fillSoft}
          stroke={strokeMain}
          strokeWidth="2.5"
        />
        <circle cx="138" cy="48" r="14" fill={accent} />
        {/* Desk */}
        <rect x="36" y="110" width="168" height="8" rx="4" fill={strokeMain} />
        <line x1="54" y1="118" x2="54" y2="146" stroke={strokeMain} strokeWidth="3" strokeLinecap="round" />
        <line x1="186" y1="118" x2="186" y2="146" stroke={strokeMain} strokeWidth="3" strokeLinecap="round" />
        {/* Laptop & Lamp */}
        <path d="M88 110L95 86H134L128 110H88Z" fill={fillCard} stroke={strokeMain} strokeWidth="2.5" />
        <path d="M156 110V78L170 68" stroke={strokeMain} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="172" cy="68" r="7" fill={accent} stroke={strokeMain} strokeWidth="2" />
        {/* Plant */}
        <rect x="52" y="92" width="16" height="18" rx="3" fill={accent} stroke={strokeMain} strokeWidth="2" />
        <path d="M60 92C60 80 50 76 48 84C54 84 58 88 60 92Z" fill="#6BCB9B" stroke={strokeMain} strokeWidth="1.8" />
        <path d="M60 92C60 78 70 74 72 82C66 83 62 87 60 92Z" fill="#6BCB9B" stroke={strokeMain} strokeWidth="1.8" />
      </svg>
    );
  }

  // Slide 2: Bathroom / Pantry / Balcony angle
  if (slideIndex === 2) {
    return (
      <svg viewBox="0 0 240 160" fill="none" className={className} aria-hidden="true">
        {/* Mirror */}
        <rect x="78" y="20" width="84" height="62" rx="31" fill={fillSoft} stroke={strokeMain} strokeWidth="2.5" />
        <line x1="100" y1="36" x2="118" y2="54" stroke={accent} strokeWidth="3" strokeLinecap="round" />
        <line x1="112" y1="34" x2="124" y2="46" stroke={accent} strokeWidth="3" strokeLinecap="round" />
        {/* Vanity Counter */}
        <rect x="44" y="98" width="152" height="44" rx="12" fill={fillCard} stroke={strokeMain} strokeWidth="2.5" />
        <rect x="92" y="88" width="56" height="12" rx="6" fill={accent} stroke={strokeMain} strokeWidth="2" />
        <path d="M120 88V74C120 70 126 70 126 74" stroke={strokeMain} strokeWidth="2.5" strokeLinecap="round" />
        {/* Towel / Shelf */}
        <rect x="56" y="110" width="32" height="20" rx="5" fill={fillSoft} stroke={strokeMain} strokeWidth="2" />
        <circle cx="170" cy="120" r="9" fill={accent} />
      </svg>
    );
  }

  // Hero Welcome Illustration
  if (type === 'hero') {
    return (
      <svg viewBox="0 0 320 220" fill="none" className={className} aria-hidden="true">
        {/* Background architectural arch */}
        <path
          d="M52 192V96C52 46.29 92.29 6 142 6H178C227.71 6 268 46.29 268 96V192"
          fill="#D8CEC6"
        />
        {/* Sun / Accent orb */}
        <circle cx="212" cy="64" r="24" fill="#F4B942" />
        {/* Minimalist Window */}
        <rect x="86" y="42" width="76" height="84" rx="38" fill="#E6DED8" stroke="#14181A" strokeWidth="3" />
        <line x1="124" y1="42" x2="124" y2="126" stroke="#14181A" strokeWidth="2.5" />
        <line x1="86" y1="84" x2="162" y2="84" stroke="#14181A" strokeWidth="2.5" />

        {/* Bed Platform */}
        <rect x="44" y="150" width="232" height="28" rx="10" fill="#14181A" />
        <rect x="56" y="132" width="160" height="22" rx="8" fill="#E6DED8" stroke="#14181A" strokeWidth="2.5" />
        {/* Pillows */}
        <rect x="66" y="118" width="44" height="18" rx="7" fill="#F06449" stroke="#14181A" strokeWidth="2.5" />
        <rect x="116" y="122" width="38" height="14" rx="6" fill="#6BCB9B" stroke="#14181A" strokeWidth="2.5" />

        {/* Side Table & Lamp */}
        <rect x="226" y="122" width="40" height="28" rx="8" fill="#E6DED8" stroke="#14181A" strokeWidth="2.5" />
        <path d="M246 122V104" stroke="#14181A" strokeWidth="2.5" />
        <path d="M234 104H258L252 88H240L234 104Z" fill="#5DA9E9" stroke="#14181A" strokeWidth="2.5" />

        {/* Rug */}
        <rect x="84" y="186" width="152" height="10" rx="5" fill="#14181A" opacity="0.18" />
      </svg>
    );
  }

  // House / Kontrakan
  if (type === 'house') {
    return (
      <svg viewBox="0 0 240 160" fill="none" className={className} aria-hidden="true">
        <path d="M36 78L120 22L204 78" stroke={strokeMain} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="52" y="76" width="136" height="66" rx="10" fill={fillCard} stroke={strokeMain} strokeWidth="2.5" />
        {/* Door */}
        <rect x="74" y="96" width="34" height="46" rx="17" fill={accent} stroke={strokeMain} strokeWidth="2.5" />
        <circle cx="99" cy="120" r="2.5" fill={strokeMain} />
        {/* Window */}
        <rect x="126" y="92" width="44" height="32" rx="8" fill={fillSoft} stroke={strokeMain} strokeWidth="2.5" />
        <line x1="148" y1="92" x2="148" y2="124" stroke={strokeMain} strokeWidth="2" />
        {/* Sun */}
        <circle cx="188" cy="36" r="12" fill={accent} />
      </svg>
    );
  }

  // Loft / Studio
  if (type === 'loft' || type === 'studio') {
    return (
      <svg viewBox="0 0 240 160" fill="none" className={className} aria-hidden="true">
        {/* Mezzanine floor */}
        <rect x="34" y="22" width="172" height="120" rx="16" fill={fillSoft} stroke={strokeMain} strokeWidth="2.5" />
        <line x1="34" y1="76" x2="156" y2="76" stroke={strokeMain} strokeWidth="3" />
        {/* Ladder */}
        <line x1="164" y1="76" x2="150" y2="142" stroke={strokeMain} strokeWidth="2.5" strokeLinecap="round" />
        <line x1="182" y1="76" x2="168" y2="142" stroke={strokeMain} strokeWidth="2.5" strokeLinecap="round" />
        <line x1="160" y1="94" x2="178" y2="94" stroke={strokeMain} strokeWidth="2" />
        <line x1="156" y1="112" x2="174" y2="112" stroke={strokeMain} strokeWidth="2" />
        <line x1="152" y1="130" x2="170" y2="130" stroke={strokeMain} strokeWidth="2" />
        {/* Upper bed */}
        <rect x="48" y="54" width="84" height="22" rx="6" fill={fillCard} stroke={strokeMain} strokeWidth="2" />
        <rect x="54" y="44" width="24" height="12" rx="4" fill={accent} stroke={strokeMain} strokeWidth="2" />
        {/* Lower sofa */}
        <rect x="52" y="114" width="76" height="20" rx="7" fill={accent} stroke={strokeMain} strokeWidth="2" />
        <circle cx="182" cy="48" r="11" fill={accent} />
      </svg>
    );
  }

  // Default Pavilion / Courtyard / Minimal Room
  return (
    <svg viewBox="0 0 240 160" fill="none" className={className} aria-hidden="true">
      {/* Arch Window */}
      <path
        d="M126 112V54C126 36.33 140.33 22 158 22C175.67 22 190 36.33 190 54V112"
        fill={fillSoft}
        stroke={strokeMain}
        strokeWidth="2.5"
      />
      <circle cx="158" cy="54" r="13" fill={accent} />
      {/* Wall Frame */}
      <rect x="44" y="34" width="52" height="40" rx="8" fill={fillCard} stroke={strokeMain} strokeWidth="2.5" />
      <circle cx="70" cy="54" r="10" fill={accent} />
      {/* Bed */}
      <rect x="34" y="112" width="172" height="22" rx="8" fill={strokeMain} />
      <rect x="44" y="96" width="124" height="18" rx="6" fill={fillCard} stroke={strokeMain} strokeWidth="2.5" />
      <rect x="52" y="84" width="38" height="14" rx="5" fill={accent} stroke={strokeMain} strokeWidth="2" />
    </svg>
  );
}
