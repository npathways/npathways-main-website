import React from 'react';
import './JourneyStoryScenes.css';

/* =========================================================================
   NPATHWAYS GLOBAL — "THE JOURNEY OF BECOMING"
   Hand-Drawn Vector Art Scenes for Sections 01 through 10
   Imperfect pencil strokes, notebook doodles, authentic graphite textures
   ========================================================================= */

/* -------------------------------------------------------------------------
   SCENE 01: THE BEGINNING
   School student on left with notebook, globe, grad cap doodles.
   Working professional on right with laptop and hot coffee cup.
   Central handwriting: "What do I want to become?"
   ------------------------------------------------------------------------- */
export const Scene01TheBeginning = () => (
  <div className="doodle-scene-container">
    <svg viewBox="0 0 920 480" className="doodle-scene-svg" filter="url(#pencil-rough)">
      {/* Background Notebook Paper subtle grid lines */}
      <defs>
        <pattern id="notebook-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <line x1="0" y1="24" x2="24" y2="24" stroke="rgba(0,0,0,0.035)" strokeWidth="1" />
          <line x1="24" y1="0" x2="24" y2="24" stroke="rgba(0,0,0,0.035)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="920" height="480" fill="url(#notebook-grid)" rx="20" />

      {/* Center Connecting Horizon line */}
      <path d="M 60 410 Q 460 415 860 410" className="doodle-line-thick" fill="none" />
      <path d="M 60 416 Q 460 422 860 416" className="doodle-line-faint" fill="none" />

      {/* --- LEFT: SCHOOL STUDENT AT DESK --- */}
      <g className="student-workspace" transform="translate(40, 40)">
        {/* Floating Doodles around student */}
        <g className="floating-doodles anim-float-slow">
          {/* Graduation cap doodle */}
          <polygon points="120,60 170,45 220,60 170,75" className="doodle-fill-white" />
          <polygon points="170,75 170,88 200,82 200,68" className="doodle-fill-dark" />
          <line x1="170" y1="60" x2="135" y2="80" className="doodle-line-medium" />
          <circle cx="135" cy="85" r="3" className="doodle-fill-gold" />

          {/* Mini globe doodle */}
          <circle cx="280" cy="90" r="24" className="doodle-fill-white" />
          <ellipse cx="280" cy="90" rx="12" ry="24" className="doodle-line-faint" fill="none" />
          <line x1="256" y1="90" x2="304" y2="90" className="doodle-line-faint" />
          {/* Stand */}
          <path d="M 270 114 Q 280 120 290 114 L 290 126 L 270 126 Z" className="doodle-fill-dark" />

          {/* Floating question marks */}
          <text x="70" y="110" className="doodle-mark font-caveat">?</text>
          <text x="240" y="55" className="doodle-mark font-caveat small">?</text>
        </g>

        {/* Student Desk */}
        <line x1="50" y1="365" x2="380" y2="365" className="doodle-line-thick" />
        <line x1="90" y1="365" x2="90" y2="400" className="doodle-line-thick" />
        <line x1="340" y1="365" x2="340" y2="400" className="doodle-line-thick" />

        {/* Stack of books on desk */}
        <rect x="70" y="340" width="70" height="25" rx="3" className="doodle-fill-white" />
        <rect x="75" y="318" width="62" height="22" rx="3" className="doodle-fill-white" />
        <rect x="80" y="298" width="55" height="20" rx="3" className="doodle-fill-white" />
        <line x1="75" y1="352" x2="130" y2="352" className="doodle-line-faint" />

        {/* Open Notebook on desk */}
        <path d="M 180 365 Q 215 345 250 355 Q 285 345 320 365 Z" className="doodle-fill-white" />
        <line x1="250" y1="355" x2="250" y2="365" className="doodle-line-medium" />
        {/* Pencil lying beside notebook */}
        <line x1="330" y1="362" x2="365" y2="350" stroke="#e0a52b" strokeWidth="4" strokeLinecap="round" />
        <polygon points="365,350 373,346 368,354" fill="#000" />

        {/* Student Character sitting & pondering */}
        <g className="student-character">
          {/* Torso */}
          <path d="M 175 365 Q 190 280 230 270 Q 270 280 285 365 Z" className="doodle-fill-white" />
          {/* Arm resting on desk, chin in hand */}
          <path d="M 205 340 Q 215 295 235 245" className="doodle-line-thick" />
          <circle cx="236" cy="240" r="7" className="doodle-fill-white" />

          {/* Head & Neck */}
          <path d="M 225 225 Q 220 185 245 175 Q 275 170 290 195 Q 295 225 265 240 Z" className="doodle-fill-white" />
          {/* Hair Bun with Pencil stuck in it */}
          <ellipse cx="230" cy="170" rx="24" ry="22" className="doodle-fill-dark" />
          <path d="M 220 180 Q 245 150 280 170 Q 300 200 290 225" className="doodle-fill-dark" />
          <line x1="205" y1="180" x2="250" y2="155" stroke="#e0a52b" strokeWidth="3" strokeLinecap="round" />

          {/* Pensive expressive eyes */}
          <ellipse cx="268" cy="200" rx="4" ry="6" className="doodle-fill-dark" />
          <circle cx="270" cy="198" r="1.5" fill="#fff" />
          {/* Eyebrow curved with contemplation */}
          <path d="M 260 190 Q 270 185 280 192" className="doodle-line-medium" />
          {/* Soft thoughtful smile */}
          <path d="M 265 220 Q 272 222 280 219" className="doodle-line-medium" />
          <ellipse cx="280" cy="210" rx="5" ry="2.5" fill="rgba(224, 165, 43, 0.4)" />
        </g>
      </g>

      {/* --- RIGHT: WORKING PROFESSIONAL AT LAPTOP --- */}
      <g className="professional-workspace" transform="translate(480, 40)">
        {/* Floating Doodles around professional */}
        <g className="floating-doodles anim-float-alt">
          {/* Rising bar chart doodle */}
          <rect x="220" y="70" width="8" height="24" rx="1" className="doodle-fill-dark" />
          <rect x="234" y="58" width="8" height="36" rx="1" className="doodle-fill-dark" />
          <rect x="248" y="44" width="8" height="50" rx="1" className="doodle-fill-gold" />
          <path d="M 218 80 Q 235 60 262 38" className="doodle-line-medium" stroke="#e0a52b" fill="none" />
          <polyline points="256,38 263,37 263,44" stroke="#e0a52b" strokeWidth="2" fill="none" />

          {/* Airplane doodle heading abroad */}
          <path d="M 80 70 L 115 52 L 112 65 L 126 70 L 105 76 L 100 84 L 95 74 Z" className="doodle-fill-white" />
          <path d="M 72 74 Q 65 78 58 82" className="doodle-line-faint" strokeDasharray="3 3" />

          {/* Thought marks */}
          <text x="290" y="110" className="doodle-mark font-caveat">?</text>
        </g>

        {/* Desk */}
        <line x1="40" y1="365" x2="380" y2="365" className="doodle-line-thick" />
        <line x1="80" y1="365" x2="80" y2="400" className="doodle-line-thick" />
        <line x1="340" y1="365" x2="340" y2="400" className="doodle-line-thick" />

        {/* Steaming Coffee Mug */}
        <rect x="75" y="335" width="28" height="30" rx="3" className="doodle-fill-white" />
        <path d="M 103 342 Q 112 342 112 350 Q 112 358 103 358" className="doodle-line-medium" fill="none" />
        {/* Steam rising */}
        <path d="M 84 325 Q 81 315 86 305" className="doodle-line-faint anim-steam-1" fill="none" />
        <path d="M 94 327 Q 98 317 92 307" className="doodle-line-faint anim-steam-2" fill="none" />

        {/* Open Laptop on Desk */}
        <polygon points="125,365 245,365 260,375 110,375" className="doodle-fill-white" />
        <rect x="135" y="275" width="115" height="90" rx="4" className="doodle-fill-white" />
        <rect x="142" y="282" width="101" height="76" rx="2" fill="#fafafa" stroke="#18181b" strokeWidth="1" />
        {/* Screen glow & leaf */}
        <circle cx="192" cy="315" r="8" fill="#e0a52b" />

        {/* Professional Character sitting thoughtfully */}
        <g className="professional-character">
          {/* Torso with shirt collar */}
          <path d="M 235 365 Q 255 285 295 275 Q 335 285 355 365 Z" className="doodle-fill-white" />
          <path d="M 285 275 L 295 305 L 305 275" className="doodle-line-thick" />
          {/* Arm holding chin */}
          <path d="M 265 350 Q 280 305 305 255" className="doodle-line-thick" />
          <circle cx="306" cy="248" r="8" className="doodle-fill-white" />

          {/* Head & Face */}
          <ellipse cx="300" cy="210" rx="22" ry="24" className="doodle-fill-white" />
          {/* Modern styled cropped hair */}
          <path d="M 280 205 Q 275 170 305 168 Q 330 170 325 205 Q 315 185 290 190 Z" className="doodle-fill-dark" />
          {/* Glasses */}
          <circle cx="292" cy="208" r="7" className="doodle-line-medium" fill="none" />
          <circle cx="312" cy="208" r="7" className="doodle-line-medium" fill="none" />
          <line x1="299" y1="208" x2="305" y2="208" className="doodle-line-medium" />
          {/* Wondering gaze */}
          <circle cx="294" cy="208" r="2" fill="#000" />
          <circle cx="314" cy="208" r="2" fill="#000" />
          {/* Smile/reflection */}
          <path d="M 298 224 Q 305 228 312 224" className="doodle-line-medium" />
        </g>
      </g>

      {/* --- CENTER BRIDGE: THE BIG QUESTION --- */}
      <g className="center-question-bridge" transform="translate(460, 230)">
        {/* Soft pencil burst */}
        <ellipse cx="0" cy="0" rx="90" ry="40" fill="rgba(224, 165, 43, 0.08)" stroke="#e0a52b" strokeDasharray="4 4" strokeWidth="1.5" />
        <text x="0" y="-8" textAnchor="middle" className="question-bridge-small font-inter">ONE QUESTION CONNECTS THEM ALL</text>
        <text x="0" y="18" textAnchor="middle" className="question-bridge-main font-caveat">What do I want to become?</text>
      </g>
    </svg>
  </div>
);


/* -------------------------------------------------------------------------
   SCENE 02: THE QUESTIONS GROW
   Student flips notebook, professional ponders at laptop.
   Tangled thought clouds with the exact script dilemmas.
   ------------------------------------------------------------------------- */
export const Scene02TheQuestions = () => (
  <div className="doodle-scene-container">
    <svg viewBox="0 0 920 480" className="doodle-scene-svg" filter="url(#pencil-rough)">
      {/* Ground line */}
      <line x1="40" y1="410" x2="880" y2="410" className="doodle-line-thick" />

      {/* --- LEFT: STUDENT FLIPPING NOTEBOOK --- */}
      <g transform="translate(60, 110)">
        {/* Student Character */}
        <path d="M 60 290 Q 75 210 115 200 Q 155 210 170 290 Z" className="doodle-fill-white" />
        <ellipse cx="115" cy="140" rx="22" ry="24" className="doodle-fill-white" />
        <ellipse cx="98" cy="115" rx="20" ry="18" className="doodle-fill-dark" />
        <path d="M 95 125 Q 120 95 145 120 Q 155 145 145 170" className="doodle-fill-dark" />
        {/* Anxious, wondering eyes */}
        <ellipse cx="122" cy="138" rx="3.5" ry="5.5" className="doodle-fill-dark" />
        <path d="M 115 130 Q 123 126 130 131" className="doodle-line-medium" />
        <path d="M 120 155 Q 126 152 131 155" className="doodle-line-medium" />

        {/* Flipping notebook with animated pages */}
        <g transform="translate(130, 210)">
          <path d="M 0 50 Q 25 25 50 35 Q 75 25 100 50 Z" className="doodle-fill-white" />
          <path d="M 50 35 Q 52 15 70 25" className="doodle-line-medium anim-flutter" fill="none" />
          <line x1="50" y1="35" x2="50" y2="50" className="doodle-line-thick" />
        </g>

        {/* Student's Thought Cloud (Left) */}
        <g className="thought-cluster anim-pulse-gentle" transform="translate(140, -60)">
          <circle cx="20" cy="110" r="5" className="doodle-fill-white" />
          <circle cx="35" cy="90" r="8" className="doodle-fill-white" />
          <circle cx="55" cy="70" r="12" className="doodle-fill-white" />
          <path 
            d="M 60 60 Q 90 20 160 25 Q 230 10 270 50 Q 300 90 270 140 Q 230 170 150 165 Q 80 170 60 120 Z"
            className="doodle-fill-bubble"
          />
          <text x="165" y="60" textAnchor="middle" className="bubble-text font-patrick font-bold">Which stream should I choose?</text>
          <text x="165" y="88" textAnchor="middle" className="bubble-text font-patrick font-bold">Which course is right for me?</text>
          <text x="165" y="116" textAnchor="middle" className="bubble-text font-patrick font-bold">Where should I study?</text>
          <text x="165" y="144" textAnchor="middle" className="bubble-text font-patrick italic text-amber">And what if I make the wrong choice?</text>
        </g>
      </g>

      {/* --- RIGHT: PROFESSIONAL GAZING AT LAPTOP --- */}
      <g transform="translate(540, 110)">
        {/* Professional Character */}
        <path d="M 190 290 Q 205 210 245 200 Q 285 210 300 290 Z" className="doodle-fill-white" />
        <ellipse cx="245" cy="140" rx="22" ry="24" className="doodle-fill-white" />
        <path d="M 225 135 Q 220 105 250 105 Q 275 105 270 135 Z" className="doodle-fill-dark" />
        {/* Glasses & ponder */}
        <circle cx="238" cy="138" r="6" className="doodle-line-medium" fill="none" />
        <circle cx="256" cy="138" r="6" className="doodle-line-medium" fill="none" />
        <line x1="244" y1="138" x2="250" y2="138" className="doodle-line-medium" />
        <path d="M 242 155 Q 248 152 254 154" className="doodle-line-medium" />

        {/* Laptop */}
        <polygon points="120,290 210,290 220,298 110,298" className="doodle-fill-white" />
        <rect x="130" y="220" width="85" height="70" rx="3" className="doodle-fill-white" />

        {/* Professional's Thought Cloud (Right) */}
        <g className="thought-cluster anim-pulse-gentle" transform="translate(-160, -60)">
          <circle cx="270" cy="110" r="5" className="doodle-fill-white" />
          <circle cx="255" cy="90" r="8" className="doodle-fill-white" />
          <circle cx="235" cy="70" r="12" className="doodle-fill-white" />
          <path 
            d="M 60 50 Q 100 15 180 20 Q 240 10 270 60 Q 290 105 260 145 Q 210 175 130 165 Q 50 160 50 110 Z"
            className="doodle-fill-bubble"
          />
          <text x="160" y="60" textAnchor="middle" className="bubble-text font-patrick font-bold">Should I pursue a master's degree?</text>
          <text x="160" y="88" textAnchor="middle" className="bubble-text font-patrick font-bold">Can I build a career abroad?</text>
          <text x="160" y="116" textAnchor="middle" className="bubble-text font-patrick font-bold">Is it time for a change?</text>
          <text x="160" y="144" textAnchor="middle" className="bubble-text font-patrick italic text-amber">And where do I even begin?</text>
        </g>
      </g>
    </svg>
  </div>
);


/* -------------------------------------------------------------------------
   SCENE 03: SOMEONE WHO LISTENS
   Student and professional meet the NPathways mentor at a round wooden table.
   Mentor listens attentively, notes and connecting glowing lines appear.
   ------------------------------------------------------------------------- */
export const Scene03SomeoneWhoListens = () => (
  <div className="doodle-scene-container">
    <svg viewBox="0 0 920 480" className="doodle-scene-svg" filter="url(#pencil-rough)">
      {/* Wooden Meeting Table */}
      <ellipse cx="460" cy="380" rx="320" ry="60" className="doodle-fill-white" />
      <ellipse cx="460" cy="386" rx="320" ry="60" className="doodle-line-faint" fill="none" />

      {/* Notepad & Tea cups on table */}
      <rect x="425" y="345" width="70" height="45" rx="3" className="doodle-fill-white" />
      <line x1="435" y1="358" x2="485" y2="358" className="doodle-line-faint" />
      <line x1="435" y1="368" x2="475" y2="368" className="doodle-line-faint" />
      <circle cx="360" cy="360" r="9" className="doodle-fill-gold" />
      <circle cx="560" cy="360" r="9" className="doodle-fill-gold" />

      {/* --- CENTER: THE NPATHWAYS MENTOR --- */}
      <g className="mentor-figure" transform="translate(390, 130)">
        {/* Mentor Torso with relaxed blazer */}
        <path d="M 30 220 Q 50 140 75 135 Q 100 140 120 220 Z" className="doodle-fill-white" />
        <path d="M 65 140 L 75 175 L 85 140" className="doodle-line-thick" />
        
        {/* Open, receptive hands resting on table */}
        <path d="M 45 190 Q 60 215 70 215" className="doodle-line-thick" />
        <circle cx="70" cy="216" r="6" className="doodle-fill-white" />
        <path d="M 105 190 Q 90 215 80 215" className="doodle-line-thick" />
        <circle cx="80" cy="216" r="6" className="doodle-fill-white" />

        {/* Head & Warm, smiling, listening face */}
        <ellipse cx="75" cy="85" rx="22" ry="24" className="doodle-fill-white" />
        {/* Tidy hair */}
        <path d="M 53 80 Q 50 50 78 48 Q 102 50 97 80 Z" className="doodle-fill-dark" />
        {/* Warm glasses */}
        <circle cx="68" cy="82" r="6.5" className="doodle-line-medium" fill="none" />
        <circle cx="86" cy="82" r="6.5" className="doodle-line-medium" fill="none" />
        <line x1="74" y1="82" x2="80" y2="82" className="doodle-line-medium" />
        {/* Attentive kind eyes */}
        <circle cx="68" cy="82" r="2" fill="#000" />
        <circle cx="86" cy="82" r="2" fill="#000" />
        {/* Gentle listening smile */}
        <path d="M 70 98 Q 77 105 84 98" className="doodle-line-thick" />

        {/* Glowing Idea / Empathy Aura above mentor */}
        <g className="empathy-sparkles" transform="translate(75, 20)">
          <line x1="0" y1="-15" x2="0" y2="-5" stroke="#e0a52b" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="-15" y1="0" x2="-5" y2="0" stroke="#e0a52b" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="15" y1="0" x2="5" y2="0" stroke="#e0a52b" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="-10" y1="-10" x2="-4" y2="-4" stroke="#e0a52b" strokeWidth="2" strokeLinecap="round" />
          <line x1="10" y1="-10" x2="4" y2="-4" stroke="#e0a52b" strokeWidth="2" strokeLinecap="round" />
        </g>
      </g>

      {/* --- LEFT: STUDENT LEANING IN TO SHARE --- */}
      <g transform="translate(180, 160)">
        <path d="M 20 200 Q 40 130 80 130 Q 110 135 120 200 Z" className="doodle-fill-white" />
        <ellipse cx="80" cy="80" rx="20" ry="22" className="doodle-fill-white" />
        <ellipse cx="65" cy="60" rx="18" ry="16" className="doodle-fill-dark" />
        <path d="M 60 70 Q 80 45 105 70 Q 115 95 100 115" className="doodle-fill-dark" />
        <circle cx="86" cy="80" r="2.5" fill="#000" />
        <path d="M 82 95 Q 88 100 94 96" className="doodle-line-medium" />
        {/* Arm reaching toward table */}
        <path d="M 85 160 Q 110 185 140 180" className="doodle-line-thick" />
      </g>

      {/* --- RIGHT: PROFESSIONAL NODDING ALONG --- */}
      <g transform="translate(620, 160)">
        <path d="M 20 200 Q 30 135 60 130 Q 100 130 120 200 Z" className="doodle-fill-white" />
        <ellipse cx="60" cy="80" rx="20" ry="22" className="doodle-fill-white" />
        <path d="M 42 75 Q 40 45 68 45 Q 85 45 82 75 Z" className="doodle-fill-dark" />
        <circle cx="54" cy="80" r="2" fill="#000" />
        <path d="M 48 95 Q 54 99 60 95" className="doodle-line-medium" />
        {/* Arm resting on table */}
        <path d="M 55 160 Q 30 185 0 180" className="doodle-line-thick" />
      </g>

      {/* Connecting Dotted Golden Line of Understanding */}
      <path 
        d="M 280 230 Q 380 180 465 190 Q 550 180 640 230" 
        stroke="#e0a52b" 
        strokeWidth="2.5" 
        strokeDasharray="6 4" 
        fill="none" 
      />
      <text x="460" y="295" textAnchor="middle" className="conversation-tag font-caveat">
        "Not a ready-made answer. A conversation."
      </text>
    </svg>
  </div>
);


/* -------------------------------------------------------------------------
   SCENE 04: OUR PHILOSOPHY (IKIGAI, KIKU, KAIZEN)
   Three distinct doodle illustrations:
   1. Ikigai (4 overlapping purpose circles with gold core)
   2. Kiku (Thoughtful listening conversation with soundwaves)
   3. Kaizen (Step-by-step upward growth staircase)
   ------------------------------------------------------------------------- */
export const Scene04Philosophy = () => (
  <div className="doodle-scene-container">
    <svg viewBox="0 0 920 460" className="doodle-scene-svg" filter="url(#pencil-rough)">
      {/* Section dividers */}
      <line x1="310" y1="40" x2="310" y2="420" className="doodle-line-faint" strokeDasharray="5 5" />
      <line x1="610" y1="40" x2="610" y2="420" className="doodle-line-faint" strokeDasharray="5 5" />

      {/* --- PILLAR 1: IKIGAI --- */}
      <g className="philosophy-pillar" transform="translate(30, 20)">
        {/* 4 Overlapping Venn Circles */}
        <g transform="translate(125, 140)">
          <circle cx="0" cy="-35" r="42" className="doodle-line-medium" fill="rgba(224,165,43,0.06)" />
          <circle cx="-35" cy="0" r="42" className="doodle-line-medium" fill="rgba(224,165,43,0.06)" />
          <circle cx="35" cy="0" r="42" className="doodle-line-medium" fill="rgba(224,165,43,0.06)" />
          <circle cx="0" cy="35" r="42" className="doodle-line-medium" fill="rgba(224,165,43,0.06)" />
          {/* Glowing Center */}
          <circle cx="0" cy="0" r="14" fill="#e0a52b" stroke="#18181b" strokeWidth="2" />

          {/* Micro annotations */}
          <text x="0" y="-46" textAnchor="middle" className="micro-venn-label">What You Love</text>
          <text x="-48" y="4" textAnchor="middle" className="micro-venn-label">Strengths</text>
          <text x="48" y="4" textAnchor="middle" className="micro-venn-label">What Sustains</text>
          <text x="0" y="55" textAnchor="middle" className="micro-venn-label">World Needs</text>
        </g>

        <text x="125" y="270" textAnchor="middle" className="pillar-heading font-black">Ikigai</text>
        <text x="125" y="295" textAnchor="middle" className="pillar-subheading">Discover Your Purpose</text>
        <text x="125" y="325" textAnchor="middle" className="pillar-desc-line">Exploring the intersection of</text>
        <text x="125" y="345" textAnchor="middle" className="pillar-desc-line">passion, skill and opportunity.</text>
      </g>

      {/* --- PILLAR 2: KIKU --- */}
      <g className="philosophy-pillar" transform="translate(330, 20)">
        {/* Listening Ear & Dialogue Waveform */}
        <g transform="translate(130, 140)">
          <circle cx="0" cy="0" r="60" className="doodle-fill-white" />
          {/* Hand-drawn ear */}
          <path d="M -8 -25 Q -30 -25 -30 0 Q -30 25 -10 32 Q 5 38 0 50 Q -5 56 -14 50" className="doodle-line-thick" fill="none" />
          <path d="M -18 0 Q -8 10 -18 20" className="doodle-line-medium" fill="none" />
          
          {/* Sound wave ripples */}
          <path d="M 12 -18 Q 28 0 12 18" stroke="#e0a52b" strokeWidth="3" fill="none" strokeLinecap="round" className="anim-wave-1" />
          <path d="M 24 -28 Q 48 0 24 28" stroke="#e0a52b" strokeWidth="2.5" fill="none" strokeLinecap="round" className="anim-wave-2" />
        </g>

        <text x="130" y="270" textAnchor="middle" className="pillar-heading font-black">Kiku (聞く)</text>
        <text x="130" y="295" textAnchor="middle" className="pillar-subheading">We Listen, Truly</text>
        <text x="130" y="325" textAnchor="middle" className="pillar-desc-line">Deep, unhurried listening before</text>
        <text x="130" y="345" textAnchor="middle" className="pillar-desc-line">suggesting a single direction.</text>
      </g>

      {/* --- PILLAR 3: KAIZEN --- */}
      <g className="philosophy-pillar" transform="translate(630, 20)">
        {/* Stepped Staircase with Upward Growth Arrow */}
        <g transform="translate(130, 140)">
          <circle cx="0" cy="0" r="60" className="doodle-fill-white" />
          {/* 3 Step Bars */}
          <rect x="-35" y="10" width="16" height="25" rx="2" className="doodle-fill-dark" />
          <rect x="-12" y="-6" width="16" height="41" rx="2" className="doodle-fill-dark" />
          <rect x="11" y="-22" width="16" height="57" rx="2" className="doodle-fill-dark" />
          {/* Upward curved arrow */}
          <path d="M -38 25 Q 0 -15 32 -40" stroke="#e0a52b" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <polyline points="22,-40 34,-41 33,-29" stroke="#e0a52b" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        <text x="130" y="270" textAnchor="middle" className="pillar-heading font-black">Kaizen (改善)</text>
        <text x="130" y="295" textAnchor="middle" className="pillar-subheading">Continuous Growth</text>
        <text x="130" y="325" textAnchor="middle" className="pillar-desc-line">Turning daunting dreams into</text>
        <text x="130" y="345" textAnchor="middle" className="pillar-desc-line">achievable weekly milestones.</text>
      </g>
    </svg>
  </div>
);


/* -------------------------------------------------------------------------
   SCENE 05: BUILDING YOUR PATHWAY
   A hand-drawn staircase unfolds as the student and professional walk up it.
   Each step reveals one of the 6 pathway solutions.
   ------------------------------------------------------------------------- */
export const Scene05BuildingPathway = () => (
  <div className="doodle-scene-container">
    <svg viewBox="0 0 920 480" className="doodle-scene-svg" filter="url(#pencil-rough)">
      {/* 6-Step Ascending Staircase */}
      <path
        d="M 60 410 
           L 180 410 L 180 350 
           L 300 350 L 300 290 
           L 420 290 L 420 230 
           L 540 230 L 540 170 
           L 660 170 L 660 110 
           L 780 110 L 780 70 
           L 880 70 L 880 410 Z"
        className="doodle-fill-stairs"
      />
      {/* Stair outline */}
      <path
        d="M 50 410 
           L 180 410 L 180 350 
           L 300 350 L 300 290 
           L 420 290 L 420 230 
           L 540 230 L 540 170 
           L 660 170 L 660 110 
           L 780 110 L 780 70 
           L 880 70"
        className="doodle-line-thick"
        fill="none"
      />

      {/* Crosshatch shading under stairs */}
      <line x1="180" y1="350" x2="180" y2="410" className="doodle-line-faint" />
      <line x1="300" y1="290" x2="300" y2="410" className="doodle-line-faint" />
      <line x1="420" y1="230" x2="420" y2="410" className="doodle-line-faint" />
      <line x1="540" y1="170" x2="540" y2="410" className="doodle-line-faint" />
      <line x1="660" y1="110" x2="660" y2="410" className="doodle-line-faint" />

      {/* STEP 1: Discover Direction */}
      <g transform="translate(85, 335)">
        <circle cx="20" cy="20" r="12" fill="#e0a52b" />
        <text x="20" y="24" textAnchor="middle" fill="#fff" fontWeight="800" fontSize="11">1</text>
        <text x="40" y="16" className="step-callout-title font-bold">Discover your direction</text>
        <text x="40" y="28" className="step-callout-sub">Academic & Career Discovery</text>
      </g>

      {/* STEP 2: Explore Possibilities */}
      <g transform="translate(205, 275)">
        <circle cx="20" cy="20" r="12" fill="#e0a52b" />
        <text x="20" y="24" textAnchor="middle" fill="#fff" fontWeight="800" fontSize="11">2</text>
        <text x="40" y="16" className="step-callout-title font-bold">Explore possibilities</text>
        <text x="40" y="28" className="step-callout-sub">Universities & Course Fit</text>
      </g>

      {/* STEP 3: Build Skills */}
      <g transform="translate(325, 215)">
        <circle cx="20" cy="20" r="12" fill="#e0a52b" />
        <text x="20" y="24" textAnchor="middle" fill="#fff" fontWeight="800" fontSize="11">3</text>
        <text x="40" y="16" className="step-callout-title font-bold">Build the right skills</text>
        <text x="40" y="28" className="step-callout-sub">Competitive Exams & Projects</text>
      </g>

      {/* STEP 4: Prepare Applications */}
      <g transform="translate(445, 155)">
        <circle cx="20" cy="20" r="12" fill="#e0a52b" />
        <text x="20" y="24" textAnchor="middle" fill="#fff" fontWeight="800" fontSize="11">4</text>
        <text x="40" y="16" className="step-callout-title font-bold">Prepare applications</text>
        <text x="40" y="28" className="step-callout-sub">SOP, Resumes & References</text>
      </g>

      {/* STEP 5: Plan Finances */}
      <g transform="translate(565, 95)">
        <circle cx="20" cy="20" r="12" fill="#e0a52b" />
        <text x="20" y="24" textAnchor="middle" fill="#fff" fontWeight="800" fontSize="11">5</text>
        <text x="40" y="16" className="step-callout-title font-bold">Plan your finances</text>
        <text x="40" y="28" className="step-callout-sub">Scholarships & Education Loans</text>
      </g>

      {/* STEP 6: Take Next Step / Takeoff */}
      <g transform="translate(685, 35)">
        <circle cx="20" cy="20" r="12" fill="#18181b" />
        <text x="20" y="24" textAnchor="middle" fill="#e0a52b" fontWeight="800" fontSize="11">6</text>
        <text x="40" y="16" className="step-callout-title font-bold">Take your next step</text>
        <text x="40" y="28" className="step-callout-sub">Visa Clearance & Departure</text>
      </g>

      {/* Student & Professional climbing together */}
      <g className="student-walking" transform="translate(240, 240)">
        <path d="M 10 40 Q 20 15 35 15 Q 50 18 55 40 Z" className="doodle-fill-white" />
        <ellipse cx="40" cy="5" rx="10" ry="12" className="doodle-fill-white" />
        <circle cx="32" cy="-2" r="7" className="doodle-fill-dark" />
        {/* Backpack */}
        <rect x="12" y="18" width="14" height="20" rx="4" className="doodle-fill-white" />
        <line x1="26" y1="40" x2="22" y2="60" className="doodle-line-thick" />
        <line x1="38" y1="40" x2="42" y2="60" className="doodle-line-thick" />
      </g>

      <g className="professional-walking" transform="translate(480, 120)">
        <path d="M 10 45 Q 22 15 40 15 Q 58 18 65 45 Z" className="doodle-fill-white" />
        <ellipse cx="45" cy="4" rx="11" ry="13" className="doodle-fill-white" />
        <path d="M 36 2 Q 32 -10 46 -10 Q 56 -10 54 2 Z" className="doodle-fill-dark" />
        {/* Briefcase */}
        <rect x="58" y="28" width="16" height="12" rx="2" className="doodle-fill-white" />
        <line x1="30" y1="45" x2="26" y2="65" className="doodle-line-thick" />
        <line x1="48" y1="45" x2="52" y2="65" className="doodle-line-thick" />
      </g>
    </svg>
  </div>
);


/* -------------------------------------------------------------------------
   SCENE 06: THE 10-STEP ROADMAP
   Winding hand-drawn pathway with checkpoints 1 through 10.
   ------------------------------------------------------------------------- */
export const Scene06RoadmapMilestones = () => (
  <div className="doodle-scene-container">
    <svg viewBox="0 0 920 480" className="doodle-scene-svg" filter="url(#pencil-rough)">
      {/* S-curved winding roadmap path */}
      <path
        d="M 60 100 
           Q 260 80 440 120 
           Q 640 160 820 120 
           Q 880 200 800 250 
           Q 600 300 420 270 
           Q 220 240 120 320 
           Q 40 400 160 430 
           Q 460 450 860 420"
        stroke="#18181b"
        strokeWidth="18"
        strokeLinecap="round"
        fill="none"
      />
      {/* Dashed center road marking */}
      <path
        d="M 60 100 
           Q 260 80 440 120 
           Q 640 160 820 120 
           Q 880 200 800 250 
           Q 600 300 420 270 
           Q 220 240 120 320 
           Q 40 400 160 430 
           Q 460 450 860 420"
        stroke="#fafaf9"
        strokeWidth="2.5"
        strokeDasharray="8 8"
        fill="none"
      />

      {/* 10 MILESTONE CHECKPOINT PINS */}
      {[
        { id: 1, name: "Clarity Compass", x: 90, y: 70 },
        { id: 2, name: "Goal Mapping", x: 280, y: 65 },
        { id: 3, name: "Best-Fit Matching", x: 490, y: 95 },
        { id: 4, name: "Skill Gap Analysis", x: 740, y: 90 },
        { id: 5, name: "Story Applications", x: 750, y: 220 },
        { id: 6, name: "Financial Planning", x: 520, y: 250 },
        { id: 7, name: "Exam & Interview", x: 280, y: 225 },
        { id: 8, name: "Pre-Departure", x: 140, y: 340 },
        { id: 9, name: "Settling In", x: 420, y: 395 },
        { id: 10, name: "Ongoing Mentorship", x: 760, y: 380 }
      ].map((m) => (
        <g key={m.id} className="milestone-pin-marker" transform={`translate(${m.x}, ${m.y})`}>
          <circle cx="0" cy="0" r="14" fill="#ffffff" stroke="#18181b" strokeWidth="2.5" />
          <circle cx="0" cy="0" r="10" fill="#e0a52b" />
          <text x="0" y="4" textAnchor="middle" fill="#18181b" fontWeight="900" fontSize="10">{m.id}</text>
          {/* Label banner */}
          <rect x="18" y="-12" width="130" height="24" rx="12" fill="#ffffff" stroke="#18181b" strokeWidth="1.5" />
          <text x="83" y="4" textAnchor="middle" className="pin-text font-bold">{m.name}</text>
        </g>
      ))}
    </svg>
  </div>
);


/* -------------------------------------------------------------------------
   SCENE 07: THE PEOPLE BEHIND THE DREAM
   Student at home dining table with father and mother.
   Examining financial plan with warm smiles, tea cups, framed photo, small hearts.
   ------------------------------------------------------------------------- */
export const Scene07FamilyBehindDream = () => (
  <div className="doodle-scene-container">
    <svg viewBox="0 0 920 480" className="doodle-scene-svg" filter="url(#pencil-rough)">
      {/* Warm Domestic Background: Dining Room Window & Lamp */}
      <g className="room-background" transform="translate(460, 40)">
        {/* Hanging Warm Pendant Lamp */}
        <line x1="0" y1="0" x2="0" y2="70" className="doodle-line-medium" />
        <path d="M -30 70 L 30 70 L 40 90 L -40 90 Z" className="doodle-fill-white" />
        {/* Warm light cone */}
        <polygon points="-40,90 40,90 280,360 -280,360" fill="rgba(224, 165, 43, 0.05)" />

        {/* Small floating love hearts */}
        <path d="M -90 120 Q -98 108 -88 102 Q -80 102 -78 110 Q -76 102 -68 102 Q -58 108 -66 120 L -78 132 Z" fill="#e0a52b" />
        <path d="M 120 130 Q 114 120 122 115 Q 128 115 130 121 Q 132 115 138 115 Q 146 120 140 130 L 130 140 Z" fill="#e0a52b" />
      </g>

      {/* Dining Table */}
      <ellipse cx="460" cy="380" rx="340" ry="55" className="doodle-fill-white" />
      <ellipse cx="460" cy="386" rx="340" ry="55" className="doodle-line-faint" fill="none" />

      {/* Financial Plan Document on Table */}
      <g transform="translate(415, 335)">
        <rect x="0" y="0" width="90" height="60" rx="3" className="doodle-fill-white" />
        <line x1="12" y1="14" x2="78" y2="14" className="doodle-line-medium" />
        <line x1="12" y1="24" x2="60" y2="24" className="doodle-line-faint" />
        <line x1="12" y1="34" x2="70" y2="34" className="doodle-line-faint" />
        <circle cx="70" cy="45" r="8" fill="#dcfce7" stroke="#15803d" strokeWidth="1.5" />
        <polyline points="66,45 69,48 75,42" stroke="#15803d" strokeWidth="1.8" fill="none" />
      </g>

      {/* --- LEFT: PROUD & REASSURED FATHER --- */}
      <g transform="translate(180, 140)">
        <path d="M 20 220 Q 40 140 85 135 Q 130 140 150 220 Z" className="doodle-fill-white" />
        <ellipse cx="85" cy="80" rx="24" ry="26" className="doodle-fill-white" />
        {/* Side-parted hair */}
        <path d="M 60 75 Q 60 48 90 48 Q 110 50 108 75 Z" className="doodle-fill-dark" />
        {/* Smiling proud eyes */}
        <circle cx="75" cy="78" r="2" fill="#000" />
        <circle cx="95" cy="78" r="2" fill="#000" />
        <path d="M 80 96 Q 88 104 96 96" className="doodle-line-medium" />
        {/* Arm holding financial sheet */}
        <path d="M 95 180 Q 150 195 235 195" className="doodle-line-thick" />
      </g>

      {/* --- RIGHT: CARING & SUPPORTIVE MOTHER --- */}
      <g transform="translate(600, 140)">
        <path d="M 20 220 Q 40 140 85 135 Q 130 140 150 220 Z" className="doodle-fill-white" />
        <ellipse cx="85" cy="80" rx="22" ry="24" className="doodle-fill-white" />
        {/* Neatly tied hair */}
        <path d="M 63 80 Q 60 50 90 48 Q 112 50 107 80 Z" className="doodle-fill-dark" />
        <circle cx="60" cy="80" r="8" className="doodle-fill-dark" />
        {/* Loving warm eyes */}
        <path d="M 75 76 Q 80 72 85 76" className="doodle-line-medium" fill="none" />
        <path d="M 93 76 Q 98 72 103 76" className="doodle-line-medium" fill="none" />
        <path d="M 82 96 Q 90 102 98 96" className="doodle-line-medium" />
        {/* Hand touching student's shoulder in support */}
        <path d="M 70 180 Q -10 195 -80 190" className="doodle-line-thick" />
      </g>

      {/* --- CENTER: STUDENT BEAMING WITH CONFIDENCE --- */}
      <g transform="translate(390, 180)">
        <path d="M 20 180 Q 45 105 70 105 Q 95 105 120 180 Z" className="doodle-fill-white" />
        <ellipse cx="70" cy="55" rx="18" ry="20" className="doodle-fill-white" />
        <ellipse cx="55" cy="40" rx="16" ry="14" className="doodle-fill-dark" />
        <path d="M 55 45 Q 75 25 95 45 Q 102 65 90 85" className="doodle-fill-dark" />
        {/* Bright relieved smile */}
        <circle cx="65" cy="54" r="2" fill="#000" />
        <circle cx="80" cy="54" r="2" fill="#000" />
        <path d="M 66 70 Q 73 78 80 70" className="doodle-line-thick" />
      </g>
    </svg>
  </div>
);


/* -------------------------------------------------------------------------
   SCENE 08: THE MOMENT IT BECOMES REAL
   Student with official offer letter stamped Admitted! ✓
   Professional with university acceptance email on laptop.
   Suitcase packed with travel tags, campus clocktower on horizon.
   ------------------------------------------------------------------------- */
export const Scene08MomentItBecomesReal = () => (
  <div className="doodle-scene-container">
    <svg viewBox="0 0 920 480" className="doodle-scene-svg" filter="url(#pencil-rough)">
      {/* Distant Campus Building on Horizon */}
      <g className="distant-campus" transform="translate(360, 40)">
        <rect x="50" y="60" width="100" height="40" rx="2" className="doodle-fill-white" />
        <polygon points="50,60 100,40 150,60" className="doodle-fill-white" />
        <rect x="90" y="20" width="20" height="20" rx="1" className="doodle-fill-white" />
        <polygon points="88,20 100,8 112,20" className="doodle-fill-white" />
        <circle cx="100" cy="30" r="4" fill="#e0a52b" />
        {/* Columns */}
        <line x1="65" y1="65" x2="65" y2="98" className="doodle-line-medium" />
        <line x1="85" y1="65" x2="85" y2="98" className="doodle-line-medium" />
        <line x1="115" y1="65" x2="115" y2="98" className="doodle-line-medium" />
        <line x1="135" y1="65" x2="135" y2="98" className="doodle-line-medium" />
      </g>

      {/* Pathway to Campus */}
      <path d="M 460 140 Q 450 240 460 410" className="doodle-line-faint" strokeDasharray="5 5" />

      {/* --- LEFT: STUDENT HOLDING ADMISSION LETTER --- */}
      <g transform="translate(140, 120)">
        {/* Celebratory sparkles */}
        <line x1="120" y1="40" x2="120" y2="25" stroke="#e0a52b" strokeWidth="2.5" />
        <line x1="100" y1="50" x2="90" y2="40" stroke="#e0a52b" strokeWidth="2.5" />
        <line x1="140" y1="50" x2="150" y2="40" stroke="#e0a52b" strokeWidth="2.5" />

        {/* Student body with raised arm */}
        <path d="M 40 290 Q 60 190 105 185 Q 145 190 160 290 Z" className="doodle-fill-white" />
        <path d="M 75 195 Q 90 150 120 135" className="doodle-line-thick" />

        {/* The Official Offer Letter */}
        <g transform="translate(105, 75)">
          <rect x="0" y="0" width="75" height="95" rx="3" className="doodle-fill-white" />
          <rect x="8" y="24" width="59" height="22" rx="2" fill="rgba(224,165,43,0.15)" stroke="#18181b" strokeWidth="1.2" />
          <text x="37" y="39" textAnchor="middle" className="admit-stamp font-black">Admitted!</text>
          <circle cx="37" cy="64" r="10" fill="none" stroke="#18181b" strokeWidth="1.5" />
          <polyline points="32,64 36,68 43,59" stroke="#18181b" strokeWidth="2" fill="none" />
        </g>

        {/* Head & Joyful Face */}
        <ellipse cx="85" cy="130" rx="22" ry="24" className="doodle-fill-white" />
        <path d="M 60 130 Q 55 95 85 95 Q 112 95 108 130 Z" className="doodle-fill-dark" />
        {/* Beaming curved happy eyes */}
        <path d="M 74 128 Q 79 122 84 128" className="doodle-line-thick" fill="none" />
        <path d="M 92 128 Q 97 122 102 128" className="doodle-line-thick" fill="none" />
        <path d="M 80 142 Q 88 152 96 142 Z" className="doodle-fill-dark" />
      </g>

      {/* --- RIGHT: PROFESSIONAL WITH ACCEPTANCE EMAIL & SUITCASE --- */}
      <g transform="translate(600, 120)">
        {/* Professional Body */}
        <path d="M 40 290 Q 60 190 105 185 Q 145 190 160 290 Z" className="doodle-fill-white" />
        <ellipse cx="105" cy="130" rx="22" ry="24" className="doodle-fill-white" />
        <path d="M 85 125 Q 80 95 110 95 Q 130 95 128 125 Z" className="doodle-fill-dark" />
        {/* Confident smile */}
        <circle cx="98" cy="128" r="2" fill="#000" />
        <circle cx="116" cy="128" r="2" fill="#000" />
        <path d="M 100 144 Q 107 150 114 144" className="doodle-line-thick" />

        {/* Packed Suitcase beside them */}
        <g transform="translate(170, 210)">
          <rect x="0" y="20" width="60" height="70" rx="8" className="doodle-fill-white" />
          <line x1="30" y1="20" x2="30" y2="90" className="doodle-line-medium" />
          {/* Handle */}
          <path d="M 22 20 L 22 5 L 38 5 L 38 20" className="doodle-line-thick" fill="none" />
          {/* Luggage tag */}
          <polygon points="42,35 55,42 50,55 37,48" fill="#e0a52b" stroke="#18181b" strokeWidth="1.2" />
          {/* Wheels */}
          <circle cx="12" cy="94" r="5" className="doodle-fill-dark" />
          <circle cx="48" cy="94" r="5" className="doodle-fill-dark" />
        </g>
      </g>
    </svg>
  </div>
);


/* -------------------------------------------------------------------------
   SCENE 09: BEYOND THE DESTINATION
   Student on university campus under tree making friends.
   Professional in modern seminar room/workspace.
   Friendly mini mentor doodle nearby as lifelong guide.
   ------------------------------------------------------------------------- */
export const Scene09BeyondDestination = () => (
  <div className="doodle-scene-container">
    <svg viewBox="0 0 920 480" className="doodle-scene-svg" filter="url(#pencil-rough)">
      {/* Ground line */}
      <line x1="40" y1="410" x2="880" y2="410" className="doodle-line-thick" />

      {/* --- LEFT: STUDENT ON CAMPUS WITH FRIENDS --- */}
      <g transform="translate(80, 140)">
        {/* Shady Oak Tree */}
        <path d="M 40 270 Q 55 180 50 100 Q 80 40 160 50 Q 230 40 250 100 Q 250 180 260 270" className="doodle-fill-white" />
        <ellipse cx="150" cy="80" rx="80" ry="50" fill="rgba(224,165,43,0.08)" stroke="#18181b" strokeWidth="2" />

        {/* Student & International Friend sitting on lawn */}
        {/* Friend 1 */}
        <circle cx="110" cy="210" r="14" className="doodle-fill-white" />
        <path d="M 90 270 Q 100 230 130 230 Q 140 270 140 270" className="doodle-fill-white" />
        {/* Student */}
        <circle cx="160" cy="205" r="14" className="doodle-fill-white" />
        <ellipse cx="155" cy="195" rx="12" ry="10" className="doodle-fill-dark" />
        <path d="M 140 270 Q 150 225 180 225 Q 190 270 190 270" className="doodle-fill-white" />
        {/* Open textbooks on lawn */}
        <polygon points="120,265 150,260 170,268 140,273" className="doodle-fill-white" />

        <text x="150" y="320" textAnchor="middle" className="campus-badge font-caveat">
          "Settling in, thriving, finding your place."
        </text>
      </g>

      {/* --- RIGHT: PROFESSIONAL IN GLOBAL WORKSPACE --- */}
      <g transform="translate(520, 140)">
        {/* Modern Studio Desk & Big Window */}
        <rect x="60" y="40" width="260" height="150" rx="6" className="doodle-fill-white" />
        <line x1="190" y1="40" x2="190" y2="190" className="doodle-line-faint" />
        <line x1="60" y1="115" x2="320" y2="115" className="doodle-line-faint" />

        {/* Desk */}
        <line x1="40" y1="270" x2="340" y2="270" className="doodle-line-thick" />
        <rect x="100" y="210" width="80" height="60" rx="3" className="doodle-fill-white" />

        {/* Professional sitting comfortably */}
        <circle cx="230" cy="180" r="16" className="doodle-fill-white" />
        <path d="M 215 170 Q 212 150 235 150 Q 248 150 245 170 Z" className="doodle-fill-dark" />
        <path d="M 205 270 Q 215 205 250 205 Q 275 205 285 270" className="doodle-fill-white" />

        <text x="200" y="320" textAnchor="middle" className="campus-badge font-caveat">
          "Leading teams, building a global career."
        </text>
      </g>

      {/* --- CENTER: MINI NPATHWAYS MENTOR AVATAR STILL IN THEIR CORNER --- */}
      <g className="mini-mentor-guide anim-float-slow" transform="translate(435, 260)">
        <circle cx="25" cy="25" r="28" fill="#ffffff" stroke="#e0a52b" strokeWidth="2.5" />
        <ellipse cx="25" cy="20" rx="10" ry="11" className="doodle-fill-white" />
        <circle cx="22" cy="19" r="1.5" fill="#000" />
        <circle cx="28" cy="19" r="1.5" fill="#000" />
        <path d="M 22 26 Q 25 29 28 26" className="doodle-line-medium" />
        {/* NPathways Leaf on avatar */}
        <path d="M 32 10 Q 38 6 36 14 Z" fill="#e0a52b" />
        <text x="25" y="68" textAnchor="middle" className="mini-guide-text font-inter font-bold">Always in your corner</text>
      </g>
    </svg>
  </div>
);


/* -------------------------------------------------------------------------
   SCENE 10: YOUR STORY STARTS HERE
   Both student and professional return, confident and smiling.
   Central open notebook folds shut and transforms into NPathways leaf logo.
   ------------------------------------------------------------------------- */
export const Scene10YourStoryStartsHere = ({ onStartJourney }) => (
  <div className="doodle-scene-container">
    <svg viewBox="0 0 920 480" className="doodle-scene-svg" filter="url(#pencil-rough)">
      {/* Radiating Sparkle Sunburst in Center */}
      <g className="radiating-sunburst" transform="translate(460, 220)">
        {[-75, -45, -15, 15, 45, 75, 105, 135, 165, 195, 225, 255].map((angle, i) => (
          <line
            key={i}
            x1="0"
            y1="0"
            x2="140"
            y2="0"
            stroke="rgba(224, 165, 43, 0.25)"
            strokeWidth="2"
            strokeDasharray="4 4"
            transform={`rotate(${angle})`}
          />
        ))}
      </g>

      {/* --- LEFT: CONFIDENT SCHOOL STUDENT --- */}
      <g transform="translate(140, 130)">
        <path d="M 50 280 Q 70 170 120 165 Q 170 170 180 280 Z" className="doodle-fill-white" />
        <ellipse cx="120" cy="115" rx="24" ry="26" className="doodle-fill-white" />
        <ellipse cx="98" cy="90" rx="22" ry="20" className="doodle-fill-dark" />
        <path d="M 95 100 Q 120 75 145 100 Q 155 125 145 145" className="doodle-fill-dark" />
        {/* Bright beaming confident eyes */}
        <circle cx="112" cy="112" r="3" fill="#000" />
        <circle cx="130" cy="112" r="3" fill="#000" />
        <circle cx="113" cy="110" r="1" fill="#fff" />
        <circle cx="131" cy="110" r="1" fill="#fff" />
        <path d="M 114 130 Q 122 140 130 130" className="doodle-line-thick" />
      </g>

      {/* --- RIGHT: CONFIDENT WORKING PROFESSIONAL --- */}
      <g transform="translate(600, 130)">
        <path d="M 40 280 Q 60 170 110 165 Q 160 170 170 280 Z" className="doodle-fill-white" />
        <ellipse cx="110" cy="115" rx="24" ry="26" className="doodle-fill-white" />
        <path d="M 90 110 Q 85 80 115 80 Q 140 80 135 110 Z" className="doodle-fill-dark" />
        {/* Glasses & confident grin */}
        <circle cx="102" cy="112" r="7" className="doodle-line-medium" fill="none" />
        <circle cx="122" cy="112" r="7" className="doodle-line-medium" fill="none" />
        <line x1="109" y1="112" x2="115" y2="112" className="doodle-line-medium" />
        <circle cx="102" cy="112" r="2" fill="#000" />
        <circle cx="122" cy="112" r="2" fill="#000" />
        <path d="M 104 130 Q 112 140 120 130" className="doodle-line-thick" />
      </g>

      {/* --- CENTER: NOTEBOOK CLOSING INTO NPATHWAYS EMBLEM --- */}
      <g className="notebook-emblem-center" transform="translate(460, 180)">
        {/* Glowing Aura */}
        <circle cx="0" cy="20" r="90" fill="rgba(224, 165, 43, 0.12)" stroke="#e0a52b" strokeWidth="2" strokeDasharray="6 4" />

        {/* Notebook Spine transformed into Leaf */}
        <path
          d="M -35 45 
             C -55 15, -45 -25, 0 -45 
             C 45 -25, 55 15, 35 45 
             C 15 65, -15 65, -35 45 Z"
          fill="#e0a52b"
          stroke="#18181b"
          strokeWidth="3.5"
          className="anim-pulse-subtle"
        />
        {/* Leaf Spine Vein */}
        <path d="M 0 52 Q 5 10 0 -38" stroke="#ffffff" strokeWidth="3" fill="none" strokeLinecap="round" />

        {/* Brand Text */}
        <text x="0" y="85" textAnchor="middle" className="brand-logo-text font-cinzel">NPathways</text>
        <text x="0" y="105" textAnchor="middle" className="brand-logo-sub font-inter">GLOBAL</text>
        <text x="0" y="130" textAnchor="middle" className="brand-logo-motto font-serif italic">Beyond Boundaries. Into Purpose.</text>
      </g>

      {/* Hand-Drawn CTA Button inside drawing */}
      <g 
        className="doodle-cta-button cursor-pointer" 
        transform="translate(360, 370)"
        onClick={onStartJourney}
      >
        <rect x="0" y="0" width="200" height="48" rx="24" fill="#18181b" stroke="#18181b" strokeWidth="2" />
        <rect x="3" y="3" width="194" height="42" rx="21" fill="#e0a52b" stroke="#18181b" strokeWidth="1.5" />
        <text x="100" y="29" textAnchor="middle" fill="#18181b" fontWeight="800" fontSize="15" letterSpacing="0.3">
          Start Your Journey →
        </text>
      </g>
    </svg>
  </div>
);

