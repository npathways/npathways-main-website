import React from 'react';

/**
 * Open Doodles & Hand-Inked Vector Artwork Library
 * Based on Open Doodles & Open Peeps by Pablo Stanley (CC0 Open-Source Artwork)
 * Provides authentic, high-caliber hand-drawn doodles for NPathways
 */

export const DoodlePaperPlane = ({ className = '', size = 80 }) => (
  <svg 
    viewBox="0 0 120 100" 
    width={size} 
    height={(size * 100) / 120} 
    className={`doodle-asset ${className}`} 
    fill="none" 
    stroke="#18181b" 
    strokeWidth="2.6" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    filter="url(#pencil-rough)"
    style={{ display: 'block', overflow: 'visible' }}
  >
    {/* Looped flight trajectory trail */}
    <path 
      d="M 10 90 C 25 35 75 30 85 65 C 92 88 74 95 60 82 C 48 70 65 30 105 20" 
      stroke="#18181b" 
      strokeWidth="2" 
      strokeDasharray="5 5" 
    />
    {/* Plane Body */}
    <g transform="translate(45, 10) rotate(15)">
      <polygon points="50,10 0,25 25,38" fill="#ffffff" stroke="#18181b" strokeWidth="2.6" />
      <polygon points="50,10 25,38 20,48" fill="#ffffff" stroke="#18181b" strokeWidth="2.2" />
      <line x1="50" y1="10" x2="25" y2="38" stroke="#18181b" strokeWidth="2.4" />
      <line x1="25" y1="38" x2="15" y2="35" stroke="#18181b" strokeWidth="2.2" />
    </g>
  </svg>
);

export const DoodleDreamMoon = ({ className = '', size = 70 }) => (
  <svg 
    viewBox="0 0 100 100" 
    width={size} 
    height={size} 
    className={`doodle-asset ${className}`} 
    fill="none" 
    stroke="#18181b" 
    strokeWidth="2.6" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    filter="url(#pencil-rough)"
    style={{ display: 'block', overflow: 'visible' }}
  >
    <path 
      d="M 75 15 
         C 45 20 28 45 30 75 
         C 32 88 40 96 48 100 
         C 20 92 8 65 14 36 
         C 18 18 35 5 52 0 
         C 62 -2 70 6 75 15 Z" 
      fill="#ffffff" 
      transform="translate(15, 0)" 
    />
    {/* Sleepy eye */}
    <path d="M 52 42 Q 58 48 64 42" stroke="#18181b" strokeWidth="2.4" />
    {/* Little star beside */}
    <path d="M 22 25 Q 26 25 26 20 Q 26 25 30 25 Q 26 25 26 30 Q 26 25 22 25 Z" fill="#18181b" stroke="none" />
  </svg>
);

export const DoodleGradCap = ({ className = '', size = 70 }) => (
  <svg 
    viewBox="0 0 100 80" 
    width={size} 
    height={(size * 80) / 100} 
    className={`doodle-asset ${className}`} 
    fill="none" 
    stroke="#18181b" 
    strokeWidth="2.6" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    filter="url(#pencil-rough)"
    style={{ display: 'block', overflow: 'visible' }}
  >
    <polygon points="50,12 95,30 50,48 5,30" fill="#ffffff" />
    <path d="M 24,40 L 24,56 C 24,66 76,66 76,56 L 76,40" fill="#ffffff" />
    {/* Tassel */}
    <path d="M 50,30 L 88,48 L 88,62" strokeWidth="2.2" />
    <circle cx="88" cy="65" r="3.5" fill="#18181b" stroke="none" />
  </svg>
);

export const DoodleIdeaBulb = ({ className = '', size = 65 }) => (
  <svg 
    viewBox="0 0 80 90" 
    width={size} 
    height={(size * 90) / 80} 
    className={`doodle-asset ${className}`} 
    fill="none" 
    stroke="#18181b" 
    strokeWidth="2.6" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    filter="url(#pencil-rough)"
    style={{ display: 'block', overflow: 'visible' }}
  >
    {/* Glass bulb */}
    <path 
      d="M 25 60 
         C 14 52 10 38 16 24 
         C 24 8 56 8 64 24 
         C 70 38 66 52 55 60 
         L 55 68 L 25 68 Z" 
      fill="#ffffff" 
    />
    {/* Screw base */}
    <line x1="28" y1="74" x2="52" y2="74" />
    <line x1="32" y1="80" x2="48" y2="80" />
    {/* Filament scribble */}
    <path d="M 34 45 L 37 32 L 43 32 L 46 45" strokeWidth="2.2" />
    {/* Ray sparks */}
    <line x1="40" y1="2" x2="40" y2="-6" strokeWidth="2.4" />
    <line x1="12" y1="16" x2="5" y2="10" strokeWidth="2.4" />
    <line x1="68" y1="16" x2="75" y2="10" strokeWidth="2.4" />
  </svg>
);

export const DoodleOpenBook = ({ className = '', size = 75 }) => (
  <svg 
    viewBox="0 0 100 70" 
    width={size} 
    height={(size * 70) / 100} 
    className={`doodle-asset ${className}`} 
    fill="none" 
    stroke="#18181b" 
    strokeWidth="2.6" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    filter="url(#pencil-rough)"
    style={{ display: 'block', overflow: 'visible' }}
  >
    {/* Left Page */}
    <path d="M 8 18 Q 30 8 50 18 L 50 56 Q 30 46 8 56 Z" fill="#ffffff" />
    {/* Right Page */}
    <path d="M 50 18 Q 70 8 92 18 L 92 56 Q 70 46 50 56 Z" fill="#ffffff" />
    <line x1="50" y1="18" x2="50" y2="56" strokeWidth="2.6" />
    {/* Page lines */}
    <line x1="18" y1="28" x2="40" y2="24" stroke="rgba(24,24,27,0.3)" strokeWidth="1.8" />
    <line x1="18" y1="36" x2="40" y2="32" stroke="rgba(24,24,27,0.3)" strokeWidth="1.8" />
    <line x1="60" y1="24" x2="82" y2="28" stroke="rgba(24,24,27,0.3)" strokeWidth="1.8" />
    <line x1="60" y1="32" x2="82" y2="36" stroke="rgba(24,24,27,0.3)" strokeWidth="1.8" />
  </svg>
);

export const DoodleGlobe = ({ className = '', size = 65 }) => (
  <svg 
    viewBox="0 0 80 80" 
    width={size} 
    height={size} 
    className={`doodle-asset ${className}`} 
    fill="none" 
    stroke="#18181b" 
    strokeWidth="2.5" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    filter="url(#pencil-rough)"
    style={{ display: 'block', overflow: 'visible' }}
  >
    <circle cx="40" cy="40" r="32" fill="#ffffff" />
    <ellipse cx="40" cy="40" rx="14" ry="32" strokeWidth="1.8" strokeDasharray="4 4" />
    <line x1="8" y1="40" x2="72" y2="40" strokeWidth="2.2" />
    {/* Sketched continent curve */}
    <path d="M 22 22 Q 38 18 48 26" strokeWidth="1.8" />
    <path d="M 20 54 Q 38 60 56 50" strokeWidth="1.8" />
  </svg>
);

export const DoodleCompassRose = ({ className = '', size = 70 }) => (
  <svg 
    viewBox="0 0 90 90" 
    width={size} 
    height={size} 
    className={`doodle-asset ${className}`} 
    fill="none" 
    stroke="#18181b" 
    strokeWidth="2.4" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    filter="url(#pencil-rough)"
    style={{ display: 'block', overflow: 'visible' }}
  >
    <circle cx="45" cy="45" r="36" fill="#ffffff" strokeWidth="2.5" />
    <circle cx="45" cy="45" r="30" strokeWidth="1.5" strokeDasharray="4 4" />
    {/* Cardinal Star */}
    <polygon points="45,15 48,42 45,40 42,42" fill="#18181b" stroke="#18181b" />
    <polygon points="45,75 48,48 45,50 42,48" fill="#ffffff" stroke="#18181b" />
    <polygon points="75,45 48,48 50,45 48,42" fill="#18181b" stroke="#18181b" />
    <polygon points="15,45 42,48 40,45 42,42" fill="#ffffff" stroke="#18181b" />
    <circle cx="45" cy="45" r="3.5" fill="#18181b" stroke="none" />
  </svg>
);

export const DoodleCoffee = ({ className = '', size = 55 }) => (
  <svg 
    viewBox="0 0 70 70" 
    width={size} 
    height={size} 
    className={`doodle-asset ${className}`} 
    fill="none" 
    stroke="#18181b" 
    strokeWidth="2.5" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    filter="url(#pencil-rough)"
    style={{ display: 'block', overflow: 'visible' }}
  >
    {/* Cup */}
    <path d="M 16 26 L 20 58 Q 36 64 52 58 L 56 26 Z" fill="#ffffff" />
    {/* Handle */}
    <path d="M 54 32 C 68 32 68 50 51 50" strokeWidth="2.4" />
    {/* Steam wisps */}
    <path d="M 28 18 Q 32 10 28 4" strokeWidth="2" />
    <path d="M 44 18 Q 48 10 44 4" strokeWidth="2" />
  </svg>
);

export const DoodleQuestion = ({ className = '', size = 48, opacity = 1 }) => (
  <span 
    className={`doodle-font-mark ${className}`}
    style={{ 
      fontFamily: "'Caveat', cursive, sans-serif", 
      fontSize: `${size}px`, 
      lineHeight: 1, 
      fontWeight: 700,
      color: '#18181b',
      opacity,
      userSelect: 'none',
      display: 'inline-block'
    }}
  >
    ?
  </span>
);

export const DoodleStar = ({ className = '', size = 20, fill = '#18181b' }) => (
  <svg 
    viewBox="0 0 30 30" 
    width={size} 
    height={size} 
    className={`doodle-asset ${className}`} 
    fill={fill}
    style={{ display: 'block', overflow: 'visible' }}
  >
    <path d="M 15 0 Q 15 15 0 15 Q 15 15 15 30 Q 15 15 30 15 Q 15 15 15 0 Z" />
  </svg>
);
