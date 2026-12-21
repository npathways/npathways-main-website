import React from 'react';

/**
 * Global SVG filter providing authentic graphite pencil / hand-drawn paper roughness
 */
export const PencilFilter = () => (
  <svg style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', pointerEvents: 'none', opacity: 0 }} aria-hidden="true">
    <defs>
      <filter id="pencil-rough" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="4" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="sketch-paper">
        <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" result="paper" />
        <feColorMatrix type="matrix" values="0 0 0 0 0.98  0 0 0 0 0.98  0 0 0 0 0.96  0 0 0 0.05 0" />
      </filter>
    </defs>
  </svg>
);

