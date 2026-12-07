import React from 'react';
import './IllustrationScenes.css';

/* =========================================================================
   SCENE 6: 6. Building the Pathway Together
   Staircase progressing upwards with 5 milestones:
   - Step 1: Signpost labeled "Plan"
   - Step 2: Magnifying glass labeled "Explore options"
   - Step 3: Open book labeled "Prepare (exams, skills)"
   - Step 4: Application document labeled "Apply (universities)"
   - Step 5: Stack of coins labeled "Finance (scholarships, loans)"
   - Top landing: Airplane taking off labeled "Admit & Go!"
   ========================================================================= */
export const Scene6PathwayStairs = () => {
  return (
    <div className="sketch-scene-card">
      <svg viewBox="0 0 540 320" className="sketch-scene-svg" filter="url(#pencil-rough)">
        {/* Panel Frame Border */}
        <rect x="8" y="8" width="524" height="304" rx="14" className="sketch-frame-border" />
        <text x="24" y="36" className="sketch-panel-title">6. Building the Pathway Together</text>

        {/* Floating sparkles above pathway */}
        <g className="sketch-sparkles">
          <line x1="390" y1="75" x2="390" y2="85" className="sketch-sparkle-ray" />
          <line x1="382" y1="80" x2="398" y2="80" className="sketch-sparkle-ray" />
          <line x1="405" y1="95" x2="400" y2="105" className="sketch-sparkle-ray" />
        </g>

        {/* Hand-Drawn Staircase */}
        {/* Step 1 base to Step 5 top landing */}
        <path
          d="M 50 280 
             L 130 280 L 130 240 
             L 205 240 L 205 200 
             L 280 200 L 280 160 
             L 355 160 L 355 125 
             L 430 125 L 430 90 
             L 515 90 L 515 280 Z"
          className="sketch-stairs-bg"
        />
        {/* Staircase outline with graphite weight */}
        <path
          d="M 40 280 
             L 130 280 L 130 240 
             L 205 240 L 205 200 
             L 280 200 L 280 160 
             L 355 160 L 355 125 
             L 430 125 L 430 90 
             L 515 90"
          className="sketch-line-thick"
          fill="none"
        />
        {/* Vertical shading / cross-hatching underneath stairs */}
        <line x1="130" y1="240" x2="130" y2="280" className="sketch-line-medium" />
        <line x1="205" y1="200" x2="205" y2="280" className="sketch-line-medium" />
        <line x1="280" y1="160" x2="280" y2="280" className="sketch-line-faint" />
        <line x1="355" y1="125" x2="355" y2="280" className="sketch-line-faint" />
        <line x1="430" y1="90" x2="430" y2="280" className="sketch-line-faint" />

        {/* 1. PLAN SIGNPOST */}
        <g className="stair-step-item" transform="translate(45, 175)">
          {/* Post */}
          <line x1="25" y1="105" x2="25" y2="25" className="sketch-line-thick" />
          {/* Signboard arrow pointing right */}
          <path d="M 10 30 L 40 30 L 52 40 L 40 50 L 10 50 Z" className="sketch-fill-white" />
          <text x="28" y="44" textAnchor="middle" className="step-text-title">Plan</text>
        </g>

        {/* 2. EXPLORE OPTIONS (Magnifying glass) */}
        <g className="stair-step-item" transform="translate(142, 172)">
          {/* Magnifying Glass */}
          <circle cx="28" cy="22" r="10" className="sketch-fill-white" />
          <circle cx="28" cy="22" r="7" className="sketch-line-faint" fill="rgba(224,165,43,0.12)" />
          <line x1="35" y1="29" x2="45" y2="39" className="sketch-line-thick" />
          {/* Sparkles around magnifying glass */}
          <line x1="28" y1="6" x2="28" y2="2" className="sketch-sparkle-ray" />
          <line x1="42" y1="18" x2="46" y2="16" className="sketch-sparkle-ray" />
          
          <text x="30" y="56" textAnchor="middle" className="step-text-title font-bold">Explore</text>
          <text x="30" y="66" textAnchor="middle" className="step-text-sub">options</text>
        </g>

        {/* 3. PREPARE (Open Book) */}
        <g className="stair-step-item" transform="translate(216, 132)">
          {/* Open Book */}
          <path d="M 12 28 Q 28 20 44 24 Q 60 20 76 28 L 76 42 Q 60 34 44 38 Q 28 34 12 42 Z" className="sketch-fill-white" />
          <line x1="44" y1="24" x2="44" y2="38" className="sketch-line-medium" />
          {/* Tiny page lines */}
          <line x1="18" y1="31" x2="38" y2="28" className="sketch-line-faint" />
          <line x1="18" y1="36" x2="38" y2="33" className="sketch-line-faint" />
          <line x1="50" y1="28" x2="70" y2="31" className="sketch-line-faint" />
          <line x1="50" y1="33" x2="70" y2="36" className="sketch-line-faint" />

          <text x="44" y="56" textAnchor="middle" className="step-text-title font-bold">Prepare</text>
          <text x="44" y="66" textAnchor="middle" className="step-text-sub">(exams, skills)</text>
        </g>

        {/* 4. APPLY (Application Document) */}
        <g className="stair-step-item" transform="translate(295, 96)">
          {/* Paper with dog-eared corner */}
          <path d="M 18 16 L 36 16 L 44 24 L 44 48 L 18 48 Z" className="sketch-fill-white" />
          <path d="M 36 16 L 36 24 L 44 24" className="sketch-line-medium" fill="none" />
          {/* Text lines */}
          <line x1="23" y1="26" x2="32" y2="26" className="sketch-line-faint" />
          <line x1="23" y1="32" x2="39" y2="32" className="sketch-line-faint" />
          <line x1="23" y1="38" x2="37" y2="38" className="sketch-line-faint" />

          <text x="31" y="60" textAnchor="middle" className="step-text-title font-bold">Apply</text>
          <text x="31" y="70" textAnchor="middle" className="step-text-sub">(universities)</text>
        </g>

        {/* 5. FINANCE (Coin Stacks) */}
        <g className="stair-step-item" transform="translate(372, 60)">
          {/* Stack 1 */}
          <ellipse cx="22" cy="38" rx="8" ry="3" className="sketch-fill-gold" />
          <ellipse cx="22" cy="33" rx="8" ry="3" className="sketch-fill-gold" />
          <ellipse cx="22" cy="28" rx="8" ry="3" className="sketch-fill-gold" />
          
          {/* Stack 2 higher */}
          <ellipse cx="36" cy="38" rx="8" ry="3" className="sketch-fill-gold" />
          <ellipse cx="36" cy="33" rx="8" ry="3" className="sketch-fill-gold" />
          <ellipse cx="36" cy="28" rx="8" ry="3" className="sketch-fill-gold" />
          <ellipse cx="36" cy="23" rx="8" ry="3" className="sketch-fill-gold" />

          <text x="29" y="52" textAnchor="middle" className="step-text-title font-bold">Finance</text>
          <text x="29" y="61" textAnchor="middle" className="step-text-sub">(scholarships,</text>
          <text x="29" y="69" textAnchor="middle" className="step-text-sub">loans)</text>
        </g>

        {/* 6. ADMIT & GO! (Flying Plane on Top Landing) */}
        <g className="stair-step-item anim-float-smooth" transform="translate(450, 30)">
          {/* Hand-sketched Airplane taking off */}
          <path 
            d="M 10 32 L 38 16 L 36 28 L 50 32 L 28 38 L 22 46 L 18 36 Z" 
            className="sketch-fill-white"
          />
          {/* Jet contrail wind dashes */}
          <path d="M 4 36 Q -2 40 -8 44" className="sketch-line-faint" strokeDasharray="3 3" />
          <path d="M 6 30 Q 0 32 -6 34" className="sketch-line-faint" strokeDasharray="3 3" />

          <text x="28" y="58" textAnchor="middle" className="step-text-admit font-black">Admit</text>
          <text x="28" y="70" textAnchor="middle" className="step-text-admit font-black">& Go!</text>
        </g>
      </svg>
    </div>
  );
};


/* =========================================================================
   SCENE 7: 7. A Big Milestone!
   - Girl beaming with joy holding up acceptance letter "Admitted! ✓"
   - Clapping parents beside her with proud smiles
   - Floating heart, celebration sparkles
   ========================================================================= */
export const Scene7Milestone = () => {
  return (
    <div className="sketch-scene-card">
      <svg viewBox="0 0 540 320" className="sketch-scene-svg" filter="url(#pencil-rough)">
        {/* Panel Frame Border */}
        <rect x="8" y="8" width="524" height="304" rx="14" className="sketch-frame-border" />
        <text x="24" y="36" className="sketch-panel-title">7. A Big Milestone!</text>

        {/* Celebration sparkles & heart */}
        <g className="celebration-accents">
          {/* Radiating sparkles around girl */}
          <line x1="88" y1="78" x2="84" y2="68" className="sketch-sparkle-ray anim-sparkle-1" />
          <line x1="140" y1="65" x2="142" y2="55" className="sketch-sparkle-ray anim-sparkle-2" />
          <line x1="165" y1="90" x2="175" y2="82" className="sketch-sparkle-ray anim-sparkle-3" />
          {/* Floating Heart */}
          <path 
            d="M 180 75 Q 174 65 182 60 Q 188 60 190 66 Q 192 60 198 60 Q 206 65 200 75 L 190 85 Z" 
            fill="#e0a52b" 
            className="sketch-line-thin anim-pulse-subtle"
          />
        </g>

        {/* GIRL WITH ADMIT LETTER (Left / Center) */}
        <g className="sketch-character girl-admitted">
          {/* Body / Torso */}
          <path d="M 40 300 Q 60 215 105 210 Q 140 215 160 300 Z" className="sketch-fill-white" />
          
          {/* Left Arm raised holding the letter */}
          <path d="M 68 220 Q 80 180 115 170" className="sketch-line-thick" />
          {/* Hand holding paper */}
          <circle cx="118" cy="170" r="8" className="sketch-fill-white" />

          {/* THE ADMISSION LETTER */}
          <g className="admission-letter anim-float-subtle" transform="translate(100, 125)">
            <rect x="0" y="0" width="75" height="95" rx="3" className="sketch-fill-white" />
            {/* Header banner */}
            <line x1="8" y1="12" x2="67" y2="12" className="sketch-line-faint" />
            {/* "Admitted!" text inside framed box */}
            <rect x="8" y="24" width="59" height="22" rx="2" className="sketch-line-medium" fill="rgba(224,165,43,0.15)" />
            <text x="37" y="39" textAnchor="middle" className="admit-stamp font-black">Admitted!</text>
            {/* Verified Checkmark in circle */}
            <circle cx="37" cy="62" r="10" className="sketch-line-medium" fill="none" />
            <path d="M 32 62 L 36 66 L 43 57" className="sketch-line-thick" stroke="#000" fill="none" />
            {/* Sign line bottom */}
            <line x1="12" y1="82" x2="45" y2="82" className="sketch-line-faint" />
          </g>

          {/* Girl Head & Beaming Face */}
          {/* Hair flowing back in celebration */}
          <path d="M 40 205 Q 15 220 18 260 Q 40 240 50 210" className="sketch-fill-dark" />
          <path d="M 70 160 Q 55 125 85 110 Q 115 100 135 125 Q 145 155 115 175 Z" className="sketch-fill-white" />
          {/* Hair Front Bangs */}
          <path d="M 65 140 Q 80 110 115 115 Q 130 125 135 145 Q 120 130 90 135 Z" className="sketch-fill-dark" />
          {/* Ponytail / hair strand */}
          <path d="M 60 155 Q 40 170 35 195 Q 55 185 65 168" className="sketch-fill-dark" />

          {/* Beaming Happy Face */}
          {/* Big happy curved eyes */}
          <path d="M 92 142 Q 98 135 104 142" className="sketch-line-thick" fill="none" />
          <path d="M 116 142 Q 122 135 128 142" className="sketch-line-thick" fill="none" />
          {/* Cheerful open smile */}
          <path d="M 100 155 Q 110 168 120 155 Z" className="sketch-fill-dark" />
          {/* Cheerful blush */}
          <ellipse cx="94" cy="152" rx="4" ry="2" fill="rgba(224, 165, 43, 0.4)" />
          <ellipse cx="126" cy="152" rx="4" ry="2" fill="rgba(224, 165, 43, 0.4)" />
        </g>

        {/* PROUD PARENTS (Right) */}
        {/* Mother (center-right) */}
        <g className="sketch-character mother" transform="translate(160, 20)">
          {/* Body */}
          <path d="M 175 280 Q 185 210 215 205 Q 240 210 250 280 Z" className="sketch-fill-white" />
          {/* Head */}
          <ellipse cx="215" cy="165" rx="18" ry="20" className="sketch-fill-white" />
          {/* Hair (tidy short cut) */}
          <path d="M 197 165 Q 195 140 220 140 Q 235 140 233 165 Q 225 148 205 152 Z" className="sketch-fill-dark" />
          {/* Closed smiling eyes */}
          <path d="M 207 163 Q 212 159 217 163" className="sketch-line-medium" fill="none" />
          <path d="M 223 163 Q 228 159 232 163" className="sketch-line-medium" fill="none" />
          {/* Smile */}
          <path d="M 214 174 Q 220 178 226 174" className="sketch-line-medium" fill="none" />
          {/* Clapping Hands */}
          <path d="M 195 220 Q 205 205 215 208" className="sketch-line-thick" />
          <circle cx="215" cy="208" r="6" className="sketch-fill-white" />
          <circle cx="219" cy="206" r="6" className="sketch-fill-white" />
          {/* Clapping sparks */}
          <line x1="210" y1="198" x2="207" y2="194" className="sketch-sparkle-ray" />
          <line x1="225" y1="198" x2="228" y2="194" className="sketch-sparkle-ray" />
        </g>

        {/* Father (far-right) */}
        <g className="sketch-character father" transform="translate(225, 10)">
          {/* Body / Shoulders */}
          <path d="M 225 290 Q 240 200 275 195 Q 310 200 325 290 Z" className="sketch-fill-white" />
          {/* Head */}
          <ellipse cx="275" cy="155" rx="20" ry="22" className="sketch-fill-white" />
          {/* Hair (side-parted) */}
          <path d="M 255 150 Q 255 130 280 128 Q 295 130 295 150 Q 285 136 265 140 Z" className="sketch-fill-dark" />
          {/* Happy eyes */}
          <path d="M 266 153 Q 271 148 276 153" className="sketch-line-medium" fill="none" />
          <path d="M 284 153 Q 289 148 294 153" className="sketch-line-medium" fill="none" />
          {/* Smile with teeth / proud grin */}
          <path d="M 272 165 Q 280 173 288 165" className="sketch-line-medium" fill="none" />
          {/* Clapping hands pressed together in gratitude/pride */}
          <path d="M 255 215 Q 270 200 280 205" className="sketch-line-thick" />
          <ellipse cx="282" cy="204" rx="7" ry="9" className="sketch-fill-white" />
        </g>
      </svg>
    </div>
  );
};


/* =========================================================================
   SCENE 8: 8. A New Beginning...
   - Back view of girl carrying backpack walking on curving road
   - Approaching majestic university building with clock tower & columns
   - Soft rolling hills, hand-drawn trees, fluffy clouds in sky
   ========================================================================= */
export const Scene8NewBeginning = () => {
  return (
    <div className="sketch-scene-card">
      <svg viewBox="0 0 540 320" className="sketch-scene-svg" filter="url(#pencil-rough)">
        {/* Panel Frame Border */}
        <rect x="8" y="8" width="524" height="304" rx="14" className="sketch-frame-border" />
        <text x="24" y="36" className="sketch-panel-title">8. A New Beginning...</text>

        {/* Sky with Hand-drawn Fluffy Clouds */}
        <g className="sketch-clouds">
          <path d="M 75 75 Q 90 60 110 65 Q 130 55 145 70 Q 155 85 140 90 L 80 90 Z" className="sketch-fill-white" />
          <path d="M 390 65 Q 405 50 425 55 Q 445 48 460 62 Q 470 78 450 82 L 395 82 Z" className="sketch-fill-white" />
        </g>

        {/* Distant Trees & Greenery */}
        <g className="sketch-trees">
          {/* Left trees */}
          <ellipse cx="70" cy="185" rx="20" ry="25" className="sketch-fill-white" />
          <ellipse cx="90" cy="180" rx="24" ry="28" className="sketch-fill-white" />
          <line x1="70" y1="210" x2="70" y2="230" className="sketch-line-thick" />
          <line x1="90" y1="208" x2="90" y2="230" className="sketch-line-thick" />
          {/* Right trees */}
          <ellipse cx="445" cy="180" rx="25" ry="30" className="sketch-fill-white" />
          <ellipse cx="475" cy="185" rx="22" ry="26" className="sketch-fill-white" />
          <line x1="445" y1="210" x2="445" y2="235" className="sketch-line-thick" />
          <line x1="475" y1="211" x2="475" y2="235" className="sketch-line-thick" />
        </g>

        {/* Grand University Campus Building (Center Horizon) */}
        <g className="university-campus" transform="translate(195, 80)">
          {/* Main Hall Facade */}
          <rect x="25" y="60" width="100" height="50" rx="2" className="sketch-fill-white" />
          
          {/* Central Pediment (Triangle gable) */}
          <polygon points="25,60 75,35 125,60" className="sketch-fill-white" />
          {/* Clock Tower / Cupola */}
          <rect x="63" y="15" width="24" height="20" rx="1" className="sketch-fill-white" />
          <polygon points="61,15 75,2 89,15" className="sketch-fill-white" />
          {/* Flag flying on top */}
          <line x1="75" y1="2" x2="75" y2="-8" className="sketch-line-medium" />
          <path d="M 75 -8 L 86 -4 L 75 0 Z" fill="#e0a52b" className="sketch-line-thin" />
          {/* Clock on cupola */}
          <circle cx="75" cy="24" r="5" className="sketch-line-medium" fill="#fff" />
          <line x1="75" y1="24" x2="75" y2="21" className="sketch-line-thick" />
          <line x1="75" y1="24" x2="78" y2="24" className="sketch-line-thick" />

          {/* Classical Columns */}
          <line x1="40" y1="65" x2="40" y2="105" className="sketch-line-thick" />
          <line x1="55" y1="65" x2="55" y2="105" className="sketch-line-thick" />
          <line x1="95" y1="65" x2="95" y2="105" className="sketch-line-thick" />
          <line x1="110" y1="65" x2="110" y2="105" className="sketch-line-thick" />
          {/* Main Arched Entrance */}
          <path d="M 68 110 L 68 85 Q 75 80 82 85 L 82 110 Z" className="sketch-fill-dark" />
          {/* Windows */}
          <rect x="42" y="72" width="10" height="12" rx="1" className="sketch-fill-white" />
          <rect x="98" y="72" width="10" height="12" rx="1" className="sketch-fill-white" />
        </g>

        {/* Curving Winding Pathway Leading to Campus */}
        <path
          d="M 270 190 Q 260 215 285 240 Q 315 270 290 310"
          className="sketch-pathway-edge"
        />
        <path
          d="M 280 190 Q 285 220 345 250 Q 380 275 365 310"
          className="sketch-pathway-edge"
        />
        {/* Subtle path pebbles / texture */}
        <circle cx="295" cy="230" r="1.5" className="sketch-fill-dark" />
        <circle cx="310" cy="255" r="2" className="sketch-fill-dark" />
        <circle cx="330" cy="285" r="1.5" className="sketch-fill-dark" />

        {/* STUDENT WALKING WITH BACKPACK (Left Foreground) */}
        <g className="student-walking" transform="translate(145, 175)">
          {/* Torso seen from 3/4 back */}
          <path d="M 30 75 Q 40 40 58 40 Q 75 42 80 75 Z" className="sketch-fill-white" />
          {/* Backpack on back */}
          <rect x="35" y="46" width="22" height="30" rx="6" className="sketch-fill-white" />
          <line x1="42" y1="46" x2="42" y2="76" className="sketch-line-medium" />
          {/* Backpack straps over shoulders */}
          <path d="M 46 44 Q 52 55 52 75" className="sketch-line-thick" fill="none" />
          <path d="M 36 44 Q 42 55 42 75" className="sketch-line-thick" fill="none" />

          {/* Head & Ponytail/Bun from Behind */}
          <ellipse cx="62" cy="25" rx="15" ry="16" className="sketch-fill-white" />
          {/* Hair tied in bun or ponytail swinging sideways */}
          <path d="M 50 25 Q 45 10 65 10 Q 78 12 75 25 Q 70 36 55 35 Z" className="sketch-fill-dark" />
          {/* Ponytail bouncing left */}
          <path d="M 48 22 Q 30 25 25 35 Q 35 42 46 32" className="sketch-fill-dark" />
          {/* Profile hint of cheek looking ahead */}
          <path d="M 74 24 Q 77 28 75 32" className="sketch-line-medium" fill="none" />
          {/* Ear */}
          <ellipse cx="68" cy="27" rx="3" ry="4" className="sketch-fill-white" />

          {/* Walking Legs */}
          {/* Back leg stepping forward */}
          <path d="M 46 75 L 42 115 L 48 116" className="sketch-line-thick" fill="none" />
          <path d="M 64 75 L 68 115 L 75 116" className="sketch-line-thick" fill="none" />
        </g>
      </svg>
    </div>
  );
};


/* =========================================================================
   SCENE 9: 9. Beyond Admission
   - Happy student at laptop
   - Checklist pad on right with checked items:
     [x] Settle in
     [x] Ongoing mentorship
     [x] Career guidance
     [x] Keep growing
   ========================================================================= */
export const Scene9BeyondAdmission = () => {
  return (
    <div className="sketch-scene-card">
      <svg viewBox="0 0 540 320" className="sketch-scene-svg" filter="url(#pencil-rough)">
        {/* Panel Frame Border */}
        <rect x="8" y="8" width="524" height="304" rx="14" className="sketch-frame-border" />
        <text x="24" y="36" className="sketch-panel-title">9. Beyond Admission</text>

        {/* Desk Surface */}
        <line x1="20" y1="280" x2="310" y2="280" className="sketch-line-thick" />

        {/* Student at laptop on Left */}
        <g className="student-laptop" transform="translate(10, 20)">
          {/* Sparkles around head (clarity / achievement) */}
          <line x1="95" y1="80" x2="88" y2="70" className="sketch-sparkle-ray" />
          <line x1="120" y1="65" x2="120" y2="52" className="sketch-sparkle-ray" />
          <line x1="145" y1="80" x2="152" y2="70" className="sketch-sparkle-ray" />

          {/* Student Torso */}
          <path d="M 85 260 Q 95 200 130 195 Q 165 200 175 260 Z" className="sketch-fill-white" />
          {/* Arms typing on laptop */}
          <path d="M 105 220 Q 125 240 160 235" className="sketch-line-thick" />
          <path d="M 155 220 Q 165 240 185 235" className="sketch-line-thick" />

          {/* Head & Confident Face */}
          <ellipse cx="130" cy="145" rx="18" ry="20" className="sketch-fill-white" />
          {/* Hair (modern styled cut) */}
          <path d="M 112 145 Q 110 115 130 115 Q 150 115 148 145 Q 140 125 120 130 Z" className="sketch-fill-dark" />
          {/* Ear */}
          <ellipse cx="112" cy="146" rx="3" ry="5" className="sketch-fill-white" />
          
          {/* Eyes looking at screen with focus and smile */}
          <ellipse cx="138" cy="144" rx="3.5" ry="4.5" className="sketch-fill-dark" />
          <circle cx="140" cy="142" r="1.2" fill="#fff" />
          {/* Eyebrow curved up confidently */}
          <path d="M 132 135 Q 138 132 144 135" className="sketch-line-medium" />
          {/* Confident gentle smile */}
          <path d="M 132 156 Q 138 162 145 156" className="sketch-line-medium" fill="none" />

          {/* Laptop Side View */}
          <g transform="translate(160, 185)">
            {/* Screen angled back */}
            <path d="M 15 50 L 35 10 L 65 10 L 45 50 Z" className="sketch-fill-white" />
            {/* Keyboard base */}
            <polygon points="12,50 48,50 68,60 0,60" className="sketch-fill-white" />
            {/* Apple / Leaf glow on laptop lid */}
            <circle cx="48" cy="28" r="4" fill="#e0a52b" />
          </g>
        </g>

        {/* CHECKLIST PAD (Right Side) */}
        <g className="checklist-pad" transform="translate(290, 48)">
          {/* Pad back shadow / angle */}
          <rect x="25" y="15" width="205" height="225" rx="8" className="sketch-frame-border" fill="#fff" />

          {/* 4 Checklist Items with Gold / Black Hand-drawn Checks */}
          {/* Item 1: Settle in */}
          <g className="checklist-item" transform="translate(42, 45)">
            <rect x="0" y="0" width="20" height="20" rx="3" className="sketch-line-thick" fill="none" />
            <path d="M 3 10 L 8 16 L 19 3" stroke="#e0a52b" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <text x="32" y="16" className="checklist-text font-bold">Settle in</text>
          </g>

          {/* Item 2: Ongoing mentorship */}
          <g className="checklist-item" transform="translate(42, 95)">
            <rect x="0" y="0" width="20" height="20" rx="3" className="sketch-line-thick" fill="none" />
            <path d="M 3 10 L 8 16 L 19 3" stroke="#e0a52b" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <text x="32" y="16" className="checklist-text font-bold">Ongoing mentorship</text>
          </g>

          {/* Item 3: Career guidance */}
          <g className="checklist-item" transform="translate(42, 145)">
            <rect x="0" y="0" width="20" height="20" rx="3" className="sketch-line-thick" fill="none" />
            <path d="M 3 10 L 8 16 L 19 3" stroke="#e0a52b" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <text x="32" y="16" className="checklist-text font-bold">Career guidance</text>
          </g>

          {/* Item 4: Keep growing */}
          <g className="checklist-item" transform="translate(42, 195)">
            <rect x="0" y="0" width="20" height="20" rx="3" className="sketch-line-thick" fill="none" />
            <path d="M 3 10 L 8 16 L 19 3" stroke="#e0a52b" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <text x="32" y="16" className="checklist-text font-bold">Keep growing</text>
          </g>
        </g>
      </svg>
    </div>
  );
};


/* =========================================================================
   SCENE 10: 10. Your Turn
   - Pinned/taped postcard card with tape strips on corners
   - NPathways leaf logo
   - "NPathways Global"
   - "Beyond Boundaries. Into Purpose."
   - Hand-sketched CTA card: "Start Your Journey →" with radiating burst rays
   - Interactive click handler supported via onStartJourney prop
   ========================================================================= */
export const Scene10YourTurn = ({ onStartJourney }) => {
  return (
    <div className="sketch-scene-card">
      <svg viewBox="0 0 540 320" className="sketch-scene-svg" filter="url(#pencil-rough)">
        {/* Panel Frame Border */}
        <rect x="8" y="8" width="524" height="304" rx="14" className="sketch-frame-border" />
        <text x="24" y="36" className="sketch-panel-title">10. Your Turn</text>

        {/* THE POSTCARD / MEMO BOARD (Taped in Center) */}
        <g className="taped-postcard" transform="translate(50, 48)">
          {/* Main Card Border with double hand-sketched line */}
          <rect x="15" y="15" width="410" height="225" rx="10" className="sketch-postcard-bg" />
          <rect x="19" y="19" width="402" height="217" rx="8" className="sketch-line-faint" fill="none" />

          {/* Masking tape on top-right corner */}
          <polygon points="415,0 435,20 415,35 395,15" className="sketch-tape" />
          {/* Masking tape on bottom-left corner */}
          <polygon points="10,215 30,235 15,250 -5,230" className="sketch-tape" />

          {/* NPathways Logo & Brand Name */}
          <g className="brand-header" transform="translate(90, 32)">
            {/* Elegant Hand-drawn NPathways Leaf */}
            <path
              d="M 28 40 C 20 28, 25 15, 38 10 C 45 18, 48 28, 42 38 C 36 42, 30 42, 28 40 Z"
              fill="#e0a52b"
              stroke="#000"
              strokeWidth="2"
            />
            {/* Leaf center spine vein */}
            <path d="M 29 39 Q 34 26 38 12" stroke="#fff" strokeWidth="1.8" fill="none" />
            
            <text x="56" y="30" className="brand-name-title font-black">NPathways</text>
            <text x="75" y="52" className="brand-name-sub">Global</text>
          </g>

          {/* Subtitle / Tagline */}
          <text x="220" y="125" textAnchor="middle" className="tagline-primary font-serif">
            Beyond Boundaries.
          </text>
          <text x="220" y="150" textAnchor="middle" className="tagline-secondary font-serif">
            Into Purpose.
          </text>

          {/* Radiating Accent Bursts around Button */}
          <line x1="88" y1="175" x2="78" y2="170" className="sketch-sparkle-ray" />
          <line x1="86" y1="188" x2="74" y2="188" className="sketch-sparkle-ray" />
          <line x1="90" y1="200" x2="80" y2="205" className="sketch-sparkle-ray" />

          <line x1="352" y1="175" x2="362" y2="170" className="sketch-sparkle-ray" />
          <line x1="354" y1="188" x2="366" y2="188" className="sketch-sparkle-ray" />
          <line x1="350" y1="200" x2="360" y2="205" className="sketch-sparkle-ray" />

          {/* Hand-Drawn CTA Pill Button */}
          <g 
            className="sketch-cta-button cursor-pointer" 
            transform="translate(100, 168)"
            onClick={onStartJourney}
          >
            {/* Button Outer Sketch Box */}
            <rect 
              x="0" 
              y="0" 
              width="240" 
              height="44" 
              rx="22" 
              className="sketch-cta-rect"
            />
            {/* Button Inner Gold Glow Accent */}
            <rect 
              x="3" 
              y="3" 
              width="234" 
              height="38" 
              rx="19" 
              className="sketch-cta-inner"
            />
            {/* Button Label with Arrow */}
            <text x="110" y="28" textAnchor="middle" className="sketch-cta-label font-bold">
              Start Your Journey
            </text>
            {/* Right Arrow */}
            <path 
              d="M 195 23 L 210 23 M 205 18 L 210 23 L 205 28" 
              stroke="#000" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              fill="none" 
            />
          </g>
        </g>
      </svg>
    </div>
  );
};

