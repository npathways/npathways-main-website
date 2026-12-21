import React from 'react';
import './IllustrationScenes.css';

/* =========================================================================
   SCENE 1: 1. A Normal Day...
   Girl at desk with stack of books, chin in hand, looking up anxiously.
   Floating thought bubbles with doubts.
   ========================================================================= */
export const Scene1NormalDay = () => {
  return (
    <div className="sketch-scene-card">
      <svg viewBox="0 0 540 320" className="sketch-scene-svg" filter="url(#pencil-rough)">
        {/* Panel Frame Border */}
        <rect x="8" y="8" width="524" height="304" rx="14" className="sketch-frame-border" />
        <text x="24" y="36" className="sketch-panel-title">1. A Normal Day...</text>

        {/* Desk Surface */}
        <line x1="20" y1="260" x2="520" y2="260" className="sketch-line-thick" />
        <line x1="20" y1="268" x2="520" y2="268" className="sketch-line-faint" />

        {/* Stack of Books on Left */}
        <g className="sketch-group">
          {/* Book 1 bottom */}
          <rect x="30" y="235" width="80" height="25" rx="3" className="sketch-fill-white" />
          <line x1="38" y1="242" x2="100" y2="242" className="sketch-line-faint" />
          {/* Book 2 middle */}
          <rect x="34" y="210" width="74" height="25" rx="3" className="sketch-fill-white" />
          <line x1="42" y1="218" x2="98" y2="218" className="sketch-line-faint" />
          {/* Book 3 top */}
          <rect x="38" y="190" width="68" height="20" rx="3" className="sketch-fill-white" />
        </g>

        {/* Open Book in Front of Girl */}
        <g className="sketch-group">
          <path d="M 120 260 Q 155 240 190 250 Q 225 240 260 260 Z" className="sketch-fill-white" />
          <line x1="190" y1="250" x2="190" y2="260" className="sketch-line-medium" />
          {/* Page text lines */}
          <line x1="135" y1="252" x2="175" y2="248" className="sketch-line-faint" />
          <line x1="135" y1="256" x2="175" y2="252" className="sketch-line-faint" />
          <line x1="205" y1="248" x2="245" y2="252" className="sketch-line-faint" />
          <line x1="205" y1="252" x2="245" y2="256" className="sketch-line-faint" />
        </g>

        {/* Girl Character sitting at desk */}
        <g className="sketch-character girl-normal-day">
          {/* Torso & arms */}
          <path d="M 170 260 Q 185 200 215 195 Q 240 200 255 260 Z" className="sketch-fill-white" />
          {/* Left arm resting on desk, hand on chin */}
          <path d="M 185 240 Q 195 210 210 175" className="sketch-line-thick" />
          <path d="M 210 175 Q 218 165 212 155" className="sketch-line-medium" />
          
          {/* Head & Neck */}
          <path d="M 205 160 Q 200 130 220 120 Q 245 115 255 135 Q 260 160 235 170 Z" className="sketch-fill-white" />
          {/* Hair Bun & Strands */}
          <ellipse cx="205" cy="115" rx="22" ry="20" className="sketch-fill-dark" />
          <path d="M 200 120 Q 220 95 250 115 Q 265 140 255 160" className="sketch-fill-dark" />
          {/* Hair bun tie */}
          <ellipse cx="195" cy="110" rx="6" ry="8" className="sketch-fill-gold" />
          
          {/* Eyes looking up/right with doubt */}
          <ellipse cx="238" cy="138" rx="4" ry="6" className="sketch-fill-dark" />
          <circle cx="240" cy="136" r="1.5" fill="#fff" />
          {/* Eyebrow angled in worry */}
          <path d="M 230 128 Q 240 124 248 130" className="sketch-line-medium" />
          {/* Small mouth */}
          <path d="M 235 152 Q 242 150 246 153" className="sketch-line-medium" />
          {/* Cheek blush */}
          <ellipse cx="248" cy="144" rx="4" ry="2" fill="rgba(224, 165, 43, 0.3)" />
        </g>

        {/* Drifting Thought Bubbles on Right with questions */}
        <g className="thought-bubble-cluster">
          {/* Tiny bubbles leading up */}
          <circle cx="270" cy="105" r="4" className="sketch-fill-white anim-float-1" />
          <circle cx="282" cy="85" r="7" className="sketch-fill-white anim-float-2" />
          <circle cx="300" cy="65" r="11" className="sketch-fill-white anim-float-3" />

          {/* Large Main Cloud with Hand-drawn Dialogue */}
          <path
            d="M 330 45 Q 360 25 400 30 Q 450 25 490 50 Q 520 80 505 130 Q 520 180 470 205 Q 420 220 370 210 Q 320 215 315 170 Q 300 120 330 45 Z"
            className="sketch-fill-bubble anim-pulse-subtle"
          />

          {/* Question text lines inside cloud */}
          <text x="350" y="75" className="sketch-dialogue-q font-bold">Which stream?</text>
          <text x="345" y="110" className="sketch-dialogue-q font-bold">What career?</text>
          <text x="350" y="145" className="sketch-dialogue-q font-bold">Study abroad?</text>
          <text x="330" y="180" className="sketch-dialogue-q-italic">Am I making the right choice?</text>
        </g>
      </svg>
    </div>
  );
};


/* =========================================================================
   SCENE 2: 2. The Questions Grow...
   Boy sitting at desk, laptop open, hot coffee mug steaming, looking puzzled.
   Thought cloud: Should I do a Master's? Change my career? Study abroad?
   ========================================================================= */
export const Scene2QuestionsGrow = () => {
  return (
    <div className="sketch-scene-card">
      <svg viewBox="0 0 540 320" className="sketch-scene-svg" filter="url(#pencil-rough)">
        {/* Panel Frame Border */}
        <rect x="8" y="8" width="524" height="304" rx="14" className="sketch-frame-border" />
        <text x="24" y="36" className="sketch-panel-title">2. The Questions Grow...</text>

        {/* Desk Surface */}
        <line x1="20" y1="260" x2="520" y2="260" className="sketch-line-thick" />
        <line x1="20" y1="268" x2="520" y2="268" className="sketch-line-faint" />

        {/* Boy Character at desk */}
        <g className="sketch-character boy-character">
          {/* Torso */}
          <path d="M 140 260 Q 155 210 185 205 Q 215 210 230 260 Z" className="sketch-fill-white" />
          
          {/* Arm leaning on desk with fist holding head */}
          <path d="M 160 250 Q 170 215 190 190" className="sketch-line-thick" />
          <circle cx="192" cy="182" r="7" className="sketch-fill-white" />

          {/* Head & Neck */}
          <path d="M 180 170 Q 170 135 195 125 Q 220 120 230 145 Q 235 175 210 185 Z" className="sketch-fill-white" />
          
          {/* Tousled boy hair */}
          <path 
            d="M 175 140 Q 165 110 195 105 Q 215 95 235 110 Q 245 125 240 145 Q 230 135 215 135 Q 195 130 175 140 Z" 
            className="sketch-fill-dark" 
          />

          {/* Eyes looking down-right in deep thought */}
          <ellipse cx="205" cy="145" rx="3.5" ry="5" className="sketch-fill-dark" />
          <circle cx="206" cy="143" r="1.2" fill="#fff" />
          {/* Eyebrow knit in worry */}
          <path d="M 198 135 Q 206 132 214 136" className="sketch-line-medium" />
          <path d="M 204 158 Q 210 156 215 158" className="sketch-line-medium" />
        </g>

        {/* Laptop on desk */}
        <g className="sketch-laptop">
          {/* Screen base and back */}
          <path d="M 225 260 L 265 210 L 305 210 L 285 260 Z" className="sketch-fill-white" />
          <line x1="220" y1="260" x2="295" y2="260" className="sketch-line-thick" />
        </g>

        {/* Steaming Coffee / Tea Mug */}
        <g className="sketch-coffee-mug">
          <rect x="295" y="235" width="22" height="25" rx="3" className="sketch-fill-white" />
          <path d="M 317 240 Q 325 247 317 254" className="sketch-line-medium" />
          {/* Animated steam wisps */}
          <path d="M 302 228 Q 306 218 300 208" className="sketch-steam-wisp anim-steam-1" />
          <path d="M 310 226 Q 314 214 308 204" className="sketch-steam-wisp anim-steam-2" />
        </g>

        {/* Puzzled thought bubbles */}
        <g className="thought-bubble-cluster">
          <circle cx="270" cy="120" r="4" className="sketch-fill-white anim-float-1" />
          <circle cx="288" cy="100" r="7" className="sketch-fill-white anim-float-2" />

          {/* Large Cloud with Hand-drawn Text */}
          <path
            d="M 320 65 Q 350 40 400 45 Q 460 35 500 70 Q 530 115 505 160 Q 480 205 420 210 Q 360 215 320 180 Q 295 130 320 65 Z"
            className="sketch-fill-bubble anim-pulse-subtle"
          />

          <text x="345" y="95" className="sketch-dialogue-q font-bold">Should I</text>
          <text x="330" y="125" className="sketch-dialogue-q font-bold">do a Master's?</text>
          <text x="325" y="160" className="sketch-dialogue-q font-bold">Change my career?</text>
          <text x="345" y="195" className="sketch-dialogue-q">Study abroad?</text>
        </g>
      </svg>
    </div>
  );
};


/* =========================================================================
   SCENE 3: 3. A New Direction...
   Girl discovers NPathways Global on laptop, sparkle rays radiate from screen.
   Arrow: "A mentor who listens? Let's try this!"
   ========================================================================= */
export const Scene3NewDirection = () => {
  return (
    <div className="sketch-scene-card">
      <svg viewBox="0 0 540 320" className="sketch-scene-svg" filter="url(#pencil-rough)">
        {/* Panel Frame Border */}
        <rect x="8" y="8" width="524" height="304" rx="14" className="sketch-frame-border" />
        <text x="24" y="36" className="sketch-panel-title">3. A New Direction...</text>

        {/* Desk Surface */}
        <line x1="20" y1="260" x2="520" y2="260" className="sketch-line-thick" />

        {/* Girl looking at screen with delight */}
        <g className="sketch-character girl-delight">
          {/* Torso */}
          <path d="M 60 260 Q 75 210 105 205 Q 135 210 150 260 Z" className="sketch-fill-white" />
          
          {/* Head & ponytail */}
          <path d="M 100 170 Q 95 135 120 125 Q 145 120 155 145 Q 160 175 135 185 Z" className="sketch-fill-white" />
          <ellipse cx="80" cy="140" rx="18" ry="16" className="sketch-fill-dark" />
          <path d="M 90 145 Q 110 110 145 125 Q 160 150 155 170" className="sketch-fill-dark" />
          
          {/* Happy, intrigued eyes */}
          <ellipse cx="138" cy="142" rx="4" ry="6" className="sketch-fill-dark" />
          <circle cx="140" cy="140" r="1.5" fill="#fff" />
          <path d="M 132 134 Q 140 130 148 135" className="sketch-line-medium" />
          
          {/* Gentle excited smile */}
          <path d="M 135 158 Q 142 165 150 158" className="sketch-line-thick" />
          <ellipse cx="148" cy="150" rx="4" ry="2" fill="rgba(224, 165, 43, 0.4)" />
        </g>

        {/* Laptop with NPathways Global on screen */}
        <g className="sketch-laptop-open">
          {/* Laptop Base */}
          <polygon points="190,260 310,260 325,270 175,270" className="sketch-fill-white" />
          <line x1="225" y1="264" x2="275" y2="264" className="sketch-line-medium" />
          
          {/* Laptop Screen angled up */}
          <rect x="200" y="140" width="120" height="110" rx="6" className="sketch-fill-white glow-laptop" />
          <rect x="208" y="148" width="104" height="94" rx="4" className="sketch-screen-inner" />

          {/* Leaf emblem on screen */}
          <path d="M 285 168 Q 295 162 292 175 Q 285 182 280 175 Z" fill="#e0a52b" />
          <line x1="281" y1="174" x2="288" y2="168" stroke="#000" strokeWidth="1" />

          {/* Brand name on screen */}
          <text x="214" y="180" className="sketch-screen-brand font-black">NPathways</text>
          <text x="238" y="196" className="sketch-screen-sub">Global</text>
          
          {/* Simulated content bars */}
          <line x1="216" y1="210" x2="270" y2="210" className="sketch-line-faint" />
          <line x1="216" y1="220" x2="290" y2="220" className="sketch-line-faint" />
          <line x1="216" y1="230" x2="250" y2="230" className="sketch-line-faint" />
        </g>

        {/* Sparkle rays from laptop */}
        <g className="sparkle-rays">
          <line x1="240" y1="125" x2="235" y2="110" className="sketch-sparkle" />
          <line x1="260" y1="120" x2="260" y2="105" className="sketch-sparkle" />
          <line x1="280" y1="125" x2="285" y2="110" className="sketch-sparkle" />
        </g>

        {/* Dialogue Annotation with Hand-drawn Arrow */}
        <g className="sketch-handwritten-note">
          <text x="350" y="85" className="sketch-note-heading">A mentor</text>
          <text x="340" y="105" className="sketch-note-heading">who listens?</text>
          
          <text x="360" y="145" className="sketch-note-big font-black">Let's</text>
          <text x="355" y="170" className="sketch-note-big font-black">try this!</text>

          {/* Hand-drawn curved arrow pointing to laptop */}
          <path d="M 345 185 Q 315 205 310 205" className="sketch-arrow-line" markerEnd="url(#arrow)" />
          <polyline points="314,198 308,206 318,208" className="sketch-arrow-head" />
        </g>
      </svg>
    </div>
  );
};


/* =========================================================================
   SCENE 4: 4. The Conversation
   Mentor on laptop with glasses & bob hair talking warmly.
   Illuminated lightbulb between them.
   Speech: "Let's understand you, your strengths and what you want to build for your future."
   ========================================================================= */
export const Scene4Conversation = () => {
  return (
    <div className="sketch-scene-card">
      <svg viewBox="0 0 540 320" className="sketch-scene-svg" filter="url(#pencil-rough)">
        {/* Panel Frame Border */}
        <rect x="8" y="8" width="524" height="304" rx="14" className="sketch-frame-border" />
        <text x="24" y="36" className="sketch-panel-title">4. The Conversation</text>

        {/* Laptop with Mentor on screen on Left */}
        <g className="mentor-laptop-group">
          {/* Base */}
          <line x1="20" y1="260" x2="240" y2="260" className="sketch-line-thick" />
          <rect x="40" y="125" width="150" height="130" rx="8" className="sketch-fill-white" />
          <rect x="48" y="133" width="134" height="114" rx="4" className="sketch-screen-inner" />

          {/* Mentor drawing on screen */}
          {/* Hair */}
          <path d="M 85 185 Q 80 150 115 142 Q 150 150 145 185 Q 135 190 95 190 Z" className="sketch-fill-dark" />
          {/* Face */}
          <ellipse cx="115" cy="175" rx="18" ry="20" className="sketch-fill-white" />
          {/* Glasses */}
          <circle cx="106" cy="172" r="7" className="sketch-line-medium" fill="none" />
          <circle cx="124" cy="172" r="7" className="sketch-line-medium" fill="none" />
          <line x1="113" y1="172" x2="117" y2="172" className="sketch-line-medium" />
          {/* Friendly smile */}
          <path d="M 110 186 Q 115 190 120 186" className="sketch-line-thick" />
          {/* Mentor Body & Blazer */}
          <path d="M 90 205 Q 115 195 140 205 L 145 240 L 85 240 Z" className="sketch-fill-white" />
          <path d="M 110 205 L 115 220 L 120 205" className="sketch-line-thick" />
        </g>

        {/* Big Illuminated Lightbulb in the center above */}
        <g className="sketch-lightbulb">
          {/* Rays */}
          <line x1="270" y1="75" x2="270" y2="60" className="sketch-sparkle" />
          <line x1="250" y1="85" x2="240" y2="75" className="sketch-sparkle" />
          <line x1="290" y1="85" x2="300" y2="75" className="sketch-sparkle" />
          {/* Bulb Glass */}
          <path d="M 258 105 A 14 14 0 1 1 282 105 L 278 116 L 262 116 Z" fill="#fde68a" stroke="#000" strokeWidth="2" />
          {/* Filament */}
          <path d="M 266 104 Q 270 98 274 104" stroke="#e0a52b" strokeWidth="1.5" fill="none" />
          {/* Base */}
          <rect x="264" y="117" width="12" height="6" rx="1" fill="#cbd5e1" stroke="#000" strokeWidth="1.5" />
        </g>

        {/* Speech Bubble from Mentor */}
        <g className="mentor-dialogue-bubble">
          <path
            d="M 210 120 Q 230 110 280 112 Q 330 110 350 120 Q 370 140 360 170 Q 345 195 290 198 Q 240 198 220 185 Q 200 160 210 120 Z"
            className="sketch-fill-white"
          />
          {/* Speech bubble tail pointing towards mentor */}
          <polygon points="220,165 190,175 225,178" className="sketch-fill-white" />
          <polyline points="220,165 190,175 225,178" className="sketch-line-thick" />

          <text x="230" y="138" className="sketch-dialogue-small font-bold">Let's understand</text>
          <text x="222" y="156" className="sketch-dialogue-small font-bold">you, your strengths</text>
          <text x="220" y="174" className="sketch-dialogue-small font-bold">and what you want</text>
          <text x="220" y="190" className="sketch-dialogue-small font-bold">to build for your future.</text>
        </g>

        {/* Student on Right Listening Attentively */}
        <g className="sketch-character student-listening">
          <path d="M 400 260 Q 420 200 450 195 Q 480 200 500 260 Z" className="sketch-fill-white" />
          {/* Head */}
          <ellipse cx="445" cy="165" rx="18" ry="20" className="sketch-fill-white" />
          {/* Hair Bun */}
          <path d="M 425 155 Q 435 125 465 135 Q 475 160 460 175 Z" className="sketch-fill-dark" />
          <ellipse cx="468" cy="135" rx="8" ry="8" className="sketch-fill-dark" />
          {/* Eye focused on mentor */}
          <ellipse cx="434" cy="162" rx="3.5" ry="5" className="sketch-fill-dark" />
          <circle cx="433" cy="160" r="1.2" fill="#fff" />
          {/* Reassured calm smile */}
          <path d="M 432 178 Q 438 183 444 178" className="sketch-line-thick" />
        </g>
      </svg>
    </div>
  );
};


/* =========================================================================
   SCENE 5: 5. Our Approach
   Three distinct emblems:
   1. Ikigai: 3 overlapping circles -> Discover your purpose
   2. Kiku: Ear symbol with sound waves -> We listen, truly.
   3. Kaizen: Bar graph with upward arrow -> Grow step by step.
   ========================================================================= */
export const Scene5Approach = () => {
  return (
    <div className="sketch-scene-card">
      <svg viewBox="0 0 540 320" className="sketch-scene-svg" filter="url(#pencil-rough)">
        {/* Panel Frame Border */}
        <rect x="8" y="8" width="524" height="304" rx="14" className="sketch-frame-border" />
        <text x="24" y="36" className="sketch-panel-title">5. Our Approach</text>

        {/* Dividers between the 3 pillars */}
        <line x1="185" y1="60" x2="185" y2="280" className="sketch-line-divider" />
        <line x1="355" y1="60" x2="355" y2="280" className="sketch-line-divider" />

        {/* 1. IKIGAI PILLAR */}
        <g className="approach-pillar-1">
          {/* 3 Overlapping Circles */}
          <circle cx="85" cy="120" r="24" className="sketch-line-thick" fill="rgba(224, 165, 43, 0.08)" />
          <circle cx="115" cy="120" r="24" className="sketch-line-thick" fill="rgba(224, 165, 43, 0.08)" />
          <circle cx="100" cy="142" r="24" className="sketch-line-thick" fill="rgba(224, 165, 43, 0.08)" />
          {/* Center Intersection dot */}
          <circle cx="100" cy="128" r="5" fill="#e0a52b" />

          <text x="100" y="210" textAnchor="middle" className="pillar-title font-black">Ikigai</text>
          <text x="100" y="235" textAnchor="middle" className="pillar-desc">Discover</text>
          <text x="100" y="252" textAnchor="middle" className="pillar-desc">your purpose</text>
        </g>

        {/* 2. KIKU PILLAR */}
        <g className="approach-pillar-2">
          {/* Ear Symbol */}
          <path 
            d="M 270 115 Q 250 115 250 135 Q 250 155 265 160 Q 275 165 272 175 Q 268 180 262 175" 
            className="sketch-line-thick" 
            fill="none" 
          />
          <path d="M 260 135 Q 266 142 260 150" className="sketch-line-medium" fill="none" />
          
          {/* Listening soundwave arcs */}
          <path d="M 285 125 Q 295 140 285 155" className="sketch-line-medium anim-wave-1" fill="none" />
          <path d="M 295 118 Q 310 140 295 162" className="sketch-line-medium anim-wave-2" fill="none" />

          <text x="270" y="210" textAnchor="middle" className="pillar-title font-black">Kiku</text>
          <text x="270" y="235" textAnchor="middle" className="pillar-desc">We listen,</text>
          <text x="270" y="252" textAnchor="middle" className="pillar-desc">truly.</text>
        </g>

        {/* 3. KAIZEN PILLAR */}
        <g className="approach-pillar-3">
          {/* Circle base with rising bars & arrow */}
          <circle cx="445" cy="135" r="32" className="sketch-line-thick" fill="none" />
          {/* 3 rising bar columns */}
          <rect x="428" y="135" width="8" height="20" rx="1" fill="#000" />
          <rect x="440" y="125" width="8" height="30" rx="1" fill="#000" />
          <rect x="452" y="115" width="8" height="40" rx="1" fill="#000" />
          
          {/* Upward curved growth arrow */}
          <path d="M 425 150 Q 450 130 465 105" className="sketch-line-thick" fill="none" stroke="#e0a52b" />
          <polyline points="458,105 466,104 466,114" stroke="#e0a52b" strokeWidth="2.5" fill="none" />

          <text x="445" y="210" textAnchor="middle" className="pillar-title font-black">Kaizen</text>
          <text x="445" y="235" textAnchor="middle" className="pillar-desc">Grow</text>
          <text x="445" y="252" textAnchor="middle" className="pillar-desc">step by step.</text>
        </g>
      </svg>
    </div>
  );
};

