import React, { useState, useEffect } from 'react';
import npathwaysLogo from '../../assets/logo.png';
import { sfx } from '../../utils/soundEffects';
import './LandingCoverHero.css';

const LandingCoverHero = ({ onExplore }) => {
  const [soundActive, setSoundActive] = useState(true);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [hoveredChar, setHoveredChar] = useState(null); // 'student' | 'counsellor' | 'explore' | null
  const [studentQuoteIdx, setStudentQuoteIdx] = useState(0);
  const [counsellorQuoteIdx, setCounsellorQuoteIdx] = useState(0);

  const studentQuotes = [
    'Where do I start? 🎒',
    'Which university fits me? 🎓',
    'Can I turn this passion into a career? 💡',
    'What if I make the wrong choice? 🧭'
  ];

  const counsellorQuotes = [
    "Let's find your purpose 🌿",
    'Every question has a pathway 🧭',
    'We build your roadmap together 🗺️',
    'Beyond boundaries, into clarity ✨'
  ];

  // Mouse & Touch Tracking with Smooth Inertial Lerp Physics
  useEffect(() => {
    let animId;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (e) => {
      // Normalize to -1.0 to +1.0 from viewport center
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
    };

    const handleTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        const touch = e.touches[0];
        const nx = (touch.clientX / window.innerWidth - 0.5) * 2;
        const ny = (touch.clientY / window.innerHeight - 0.5) * 2;
        targetX = Math.max(-1, Math.min(1, nx));
        targetY = Math.max(-1, Math.min(1, ny));
      }
    };

    const loop = () => {
      // Smooth linear interpolation for buttery cursor inertia
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      setMouse({ x: currentX, y: currentY });
      animId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    animId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  const handleStudentClick = () => {
    setStudentQuoteIdx((prev) => (prev + 1) % studentQuotes.length);
    setHoveredChar('student');
    sfx.playSparkle();
  };

  const handleCounsellorClick = () => {
    setCounsellorQuoteIdx((prev) => (prev + 1) % counsellorQuotes.length);
    setHoveredChar('counsellor');
    sfx.playSparkle();
  };

  const handleExploreClick = () => {
    sfx.playWhoosh();
    if (onExplore) {
      onExplore();
    }
  };

  const handleToggleSound = () => {
    const next = !soundActive;
    setSoundActive(next);
    sfx.setMuted(!next);
    if (next) sfx.playSparkle();
  };

  // Determine what dialogue to show
  const showStudentBubble = hoveredChar === 'student' || hoveredChar === 'explore';
  const showCounsellorBubble = hoveredChar === 'counsellor' || hoveredChar === 'explore';

  const currentStudentText = hoveredChar === 'explore' 
    ? "I'm ready! Let's go 🎒" 
    : studentQuotes[studentQuoteIdx];

  const currentCounsellorText = hoveredChar === 'explore' 
    ? "Your pathway begins now ✨" 
    : counsellorQuotes[counsellorQuoteIdx];

  return (
    <section className="who-is-guilty-landing-cover">
      {/* Top Brand Logo */}
      <div className="landing-top-brand" title="NPathways Global — Beyond Boundaries. Into Purpose.">
        <img
          src={npathwaysLogo}
          alt="NPathways Global - Beyond Boundaries. Into Purpose."
          className="landing-brand-logo-img"
        />
      </div>

      <div className="landing-cover-container">
        {/* CENTER TOP ILLUSTRATION (Clean, Correct Color & Anatomy Vector Art) */}
        <div 
          className="landing-illustration-wrap"
          onMouseLeave={() => setHoveredChar(null)}
        >
          <svg viewBox="0 0 720 475" className="landing-duo-svg" filter="url(#pencil-rough)">
            {/* Ambient Background Depth Lines with Inverted Parallax */}
            <g
              className="char-ambient-bg"
              style={{
                transform: `translate3d(${mouse.x * -7}px, ${mouse.y * -5}px, 0)`,
                transition: 'transform 0.08s linear'
              }}
            >
              <path d="M 40 140 C 160 50 300 80 400 170 C 480 250 540 370 680 430" fill="none" stroke="rgba(0, 0, 0, 0.04)" strokeWidth="1.8" />
              <path d="M 60 450 C 140 310 270 260 370 300 C 470 340 580 280 650 180" fill="none" stroke="rgba(0, 0, 0, 0.03)" strokeWidth="1.6" />
              <circle cx="360" cy="240" r="215" fill="none" stroke="rgba(0, 0, 0, 0.025)" strokeWidth="1.2" />
            </g>

            {/* ========================================================
                CHARACTER 1: THE STUDENT (Left)
                ======================================================== */}
            <g 
              className="char-student-interactive-wrapper"
              onMouseEnter={() => setHoveredChar('student')}
              onClick={handleStudentClick}
              role="button"
              tabIndex={0}
              aria-label="The Student"
            >
              {/* Torso & Shoulders (White Hoodie) */}
              <g className="char-student-torso">
                <path
                  d="M 50 460 
                     C 54 395 76 345 132 320 
                     L 278 320 
                     C 334 345 356 395 360 460 Z"
                  fill="#ffffff"
                  stroke="#18181b"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />

                {/* Left Sleeve / Shoulder Crease */}
                <path d="M 86 360 C 72 385 64 425 60 460" fill="none" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" />

                {/* Backpack Left Strap */}
                <path d="M 106 328 C 104 365 118 420 134 460" fill="none" stroke="#18181b" strokeWidth="3.2" strokeLinecap="round" />
                <path d="M 124 332 C 122 368 132 420 144 460" fill="none" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />

                {/* Backpack Right Strap */}
                <path d="M 298 332 C 300 370 306 420 316 460" fill="none" stroke="#18181b" strokeWidth="3.2" strokeLinecap="round" />
                <path d="M 314 342 C 318 380 324 425 330 460" fill="none" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />

                {/* Neck */}
                <path d="M 176 320 L 176 270" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
                <path d="M 234 320 L 234 266" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
                <path d="M 184 278 Q 205 288 226 278" fill="none" stroke="#18181b" strokeWidth="2.4" strokeLinecap="round" />

                {/* Hoodie Collar (Neck Opening) */}
                <path
                  d="M 112 322 
                     C 96 340 106 362 142 358 
                     C 172 354 190 342 205 336 
                     C 220 342 238 354 268 358 
                     C 304 362 314 340 298 322 Z"
                  fill="#ffffff"
                  stroke="#18181b"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
                <path d="M 148 329 Q 205 372 262 329" fill="none" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" />

                {/* Center Hoodie Seam Line */}
                <line x1="205" y1="356" x2="205" y2="460" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" />

                {/* Hoodie Drawstrings with Dynamic Inertial Sway */}
                <g 
                  className="char-drawstrings"
                  style={{
                    transform: `rotate(${mouse.x * 9}deg)`,
                    transformOrigin: '205px 352px',
                    transition: 'transform 0.08s ease-out'
                  }}
                >
                  <line x1="186" y1="348" x2="186" y2="430" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" />
                  <line x1="224" y1="348" x2="224" y2="430" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" />
                </g>
              </g>

              {/* Head & Hair (Dynamic Parallax Head Tilt & Eye Tracking) */}
              <g 
                className="char-student-head"
                style={{
                  transform: `translate3d(${mouse.x * 7}px, ${mouse.y * 4.5}px, 0) rotate(${mouse.x * 2.4}deg)`,
                  transformOrigin: '205px 285px',
                  transition: 'transform 0.06s linear'
                }}
              >
                {/* Curiosity Sparkles */}
                <g className="char-sparkles">
                  <line x1="262" y1="130" x2="276" y2="114" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
                  <line x1="274" y1="148" x2="294" y2="140" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
                  <line x1="278" y1="168" x2="298" y2="168" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
                </g>

                {/* Face & Forehead Skin (Crisp White Base) */}
                <path
                  d="M 154 220 
                     Q 158 275 184 288 
                     Q 205 296 228 288 
                     Q 250 265 252 220 
                     C 252 180 230 170 205 170 
                     C 180 170 154 180 154 220 Z"
                  fill="#ffffff"
                  stroke="#18181b"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />

                {/* Student Wavy Hair (Unified Solid Black Silhouette with Natural Hairline) */}
                <path
                  d="M 152 222 
                     C 126 220 112 185 124 160 
                     C 114 135 135 105 162 108 
                     C 174 78 214 70 240 88 
                     C 266 74 298 98 294 132 
                     C 306 160 295 195 280 212 
                     C 266 224 252 216 250 200 
                     C 235 180 212 182 196 186 
                     C 178 190 165 194 152 222 Z"
                  fill="#18181b"
                  stroke="#18181b"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />

                {/* Subtle Hair Highlight Curls for Depth */}
                <path d="M 160 140 Q 182 124 212 136" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" />
                <path d="M 212 108 Q 238 98 262 118" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" />
                <path d="M 242 148 Q 262 154 276 178" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.8" strokeLinecap="round" />

                {/* Left Ear */}
                <path d="M 154 228 C 138 232 140 256 152 258" fill="#ffffff" stroke="#18181b" strokeWidth="3" strokeLinejoin="round" />
                <path d="M 146 238 Q 148 248 152 246" fill="none" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />

                {/* Eyebrows */}
                <path d="M 178 202 Q 188 196 198 200" fill="none" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
                <path d="M 224 194 Q 235 190 246 196" fill="none" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />

                {/* Eyes with Living Blink & Gaze Tracking */}
                <g className="student-eye-group">
                  {/* Left Eye Cornea & Pupil */}
                  <ellipse cx="192" cy="214" rx="6" ry="6" fill="#ffffff" stroke="#18181b" strokeWidth="1.2" />
                  <ellipse 
                    cx={192 + mouse.x * 3.8} 
                    cy={214 + mouse.y * 2.8} 
                    rx="3.6" 
                    ry="4.4" 
                    fill="#18181b" 
                  />
                  <circle 
                    cx={192 + mouse.x * 3.8 + 1.2} 
                    cy={214 + mouse.y * 2.8 - 1.2} 
                    r="1.2" 
                    fill="#ffffff" 
                  />

                  {/* Right Eye Cornea & Pupil */}
                  <ellipse cx="236" cy="210" rx="6" ry="6" fill="#ffffff" stroke="#18181b" strokeWidth="1.2" />
                  <ellipse 
                    cx={236 + mouse.x * 3.8} 
                    cy={210 + mouse.y * 2.8} 
                    rx="3.6" 
                    ry="4.4" 
                    fill="#18181b" 
                  />
                  <circle 
                    cx={236 + mouse.x * 3.8 + 1.2} 
                    cy={210 + mouse.y * 2.8 - 1.2} 
                    r="1.2" 
                    fill="#ffffff" 
                  />
                </g>

                {/* Nose & Smile */}
                <path d="M 218 206 L 226 226 L 220 230" fill="none" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M 206 244 Q 218 252 228 244" fill="none" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
              </g>

              {/* Hand-Drawn Thought Bubble on Hover / Tap */}
              {showStudentBubble && (
                <g className="char-dialogue-bubble student-thought-bubble">
                  {/* Thought Trail Circles */}
                  <circle cx="232" cy="88" r="3.5" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
                  <circle cx="218" cy="74" r="5.5" fill="#ffffff" stroke="#18181b" strokeWidth="2.2" />
                  {/* Main Bubble Pill */}
                  <rect 
                    x="30" 
                    y="14" 
                    width="260" 
                    height="46" 
                    rx="23" 
                    fill="#ffffff" 
                    stroke="#18181b" 
                    strokeWidth="2.6" 
                    className="bubble-bg-rect"
                  />
                  <text 
                    x="160" 
                    y="42" 
                    textAnchor="middle" 
                    fontFamily="'Inter', sans-serif" 
                    fontWeight="700" 
                    fontSize="13" 
                    fill="#18181b"
                  >
                    {currentStudentText}
                  </text>
                </g>
              )}
            </g>

            {/* ========================================================
                CHARACTER 2: THE COUNSELLOR (Right)
                ======================================================== */}
            <g 
              className="char-counsellor-interactive-wrapper"
              onMouseEnter={() => setHoveredChar('counsellor')}
              onClick={handleCounsellorClick}
              role="button"
              tabIndex={0}
              aria-label="The Counsellor"
            >
              {/* Layer 1: Unified Flowing Back Hair (Continuous Solid Black Silhouette) */}
              <g 
                className="char-counsellor-back-hair"
                style={{
                  transform: `translate3d(${mouse.x * 5.5}px, ${mouse.y * 3.8}px, 0) rotate(${mouse.x * -1.9}deg)`,
                  transformOrigin: '515px 290px',
                  transition: 'transform 0.06s linear'
                }}
              >
                {/* ONE Continuous Hair Silhouette wrapping top crown and flowing down both shoulders */}
                <path
                  d="M 450 200 
                     C 438 140 480 110 530 110 
                     C 560 110 585 130 580 180 
                     C 610 200 628 235 615 270 
                     C 638 300 642 340 622 375 
                     C 645 410 635 445 610 460 
                     L 420 460 
                     C 395 445 385 410 408 375 
                     C 388 340 392 300 415 270 
                     C 402 235 420 200 450 200 Z"
                  fill="#18181b"
                  stroke="#18181b"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />

                {/* Top Bun (Solid Black with White Hair Tie) */}
                <circle cx="585" cy="118" r="30" fill="#18181b" stroke="#18181b" strokeWidth="2" />
                <path d="M 562 134 Q 576 122 590 134" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
                <path d="M 572 106 Q 588 102 602 114" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" />

                {/* Hair Strand Flow Accents on Waves */}
                <path d="M 416 320 C 430 350 426 390 422 418" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M 604 320 C 590 350 594 390 598 418" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.8" strokeLinecap="round" />
              </g>

              {/* Layer 2: Torso & Collared Blouse (White — Sits cleanly IN FRONT of Back Hair) */}
              <g className="char-counsellor-torso">
                {/* Blouse Body */}
                <path
                  d="M 382 460 
                     C 388 395 418 335 468 312 
                     L 562 312 
                     C 612 335 642 395 648 460 Z"
                  fill="#ffffff"
                  stroke="#18181b"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />

                {/* Blouse Seam Creases */}
                <path d="M 434 390 L 442 460" stroke="#18181b" strokeWidth="2.4" strokeLinecap="round" />
                <path d="M 596 390 L 588 460" stroke="#18181b" strokeWidth="2.4" strokeLinecap="round" />

                {/* Natural Proportioned Neck */}
                <path d="M 494 308 L 494 272" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
                <path d="M 536 308 L 536 272" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
                <path d="M 504 278 Q 515 286 526 278" fill="none" stroke="#18181b" strokeWidth="2.4" strokeLinecap="round" />

                {/* V-Neck & Pointed Shirt Collars */}
                <path d="M 494 308 L 515 348 L 536 308" fill="none" stroke="#18181b" strokeWidth="3" strokeLinejoin="round" />
                <path d="M 494 308 L 460 348 L 504 338 Z" fill="#ffffff" stroke="#18181b" strokeWidth="3" strokeLinejoin="round" />
                <path d="M 536 308 L 570 348 L 526 338 Z" fill="#ffffff" stroke="#18181b" strokeWidth="3" strokeLinejoin="round" />

                {/* ID Lanyard Straps & Hanging Badge with Inertial Sway */}
                <g 
                  className="char-lanyard-badge"
                  style={{
                    transform: `rotate(${mouse.x * 8}deg)`,
                    transformOrigin: '515px 345px',
                    transition: 'transform 0.1s ease-out'
                  }}
                >
                  <line x1="488" y1="340" x2="512" y2="395" stroke="#18181b" strokeWidth="2.6" strokeLinecap="round" />
                  <line x1="542" y1="340" x2="518" y2="395" stroke="#18181b" strokeWidth="2.6" strokeLinecap="round" />
                  <rect x="511" y="393" width="8" height="7" rx="1.5" fill="#18181b" />
                  <rect x="498" y="400" width="34" height="26" rx="4" fill="#ffffff" stroke="#18181b" strokeWidth="2.4" />
                  <line x1="509" y1="405" x2="521" y2="405" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
                </g>
              </g>

              {/* Layer 3: Head, Face, Bangs & Glasses (Unified with Parallax) */}
              <g 
                className="char-counsellor-head"
                style={{
                  transform: `translate3d(${mouse.x * 5.5}px, ${mouse.y * 3.8}px, 0) rotate(${mouse.x * -1.9}deg)`,
                  transformOrigin: '515px 290px',
                  transition: 'transform 0.06s linear'
                }}
              >
                {/* Radiating Wisdom Sparks */}
                <g className="char-sparkles">
                  <line x1="615" y1="184" x2="632" y2="172" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
                  <line x1="626" y1="206" x2="648" y2="204" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
                  <line x1="628" y1="228" x2="646" y2="238" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
                </g>

                {/* Face & Jaw Outline (Crisp White Base) */}
                <path
                  d="M 465 220 
                     Q 468 265 492 280 
                     Q 515 288 538 280 
                     Q 562 265 565 220 
                     C 565 175 540 160 515 160 
                     C 490 160 465 175 465 220 Z"
                  fill="#ffffff"
                  stroke="#18181b"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />

                {/* Center Parted Hair Bangs (Solid Black) */}
                <path
                  d="M 460 215 
                     C 470 185 492 175 515 190 
                     C 538 175 560 185 570 215 
                     C 560 185 538 160 515 160 
                     C 492 160 470 185 460 215 Z"
                  fill="#18181b"
                />
                <line x1="515" y1="160" x2="515" y2="188" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />

                {/* Right Ear & Dangling Hoop Earring with Inertia */}
                <path d="M 565 235 C 578 238 578 258 565 262" fill="#ffffff" stroke="#18181b" strokeWidth="3" strokeLinejoin="round" />
                <g
                  style={{
                    transform: `rotate(${mouse.x * 14}deg)`,
                    transformOrigin: '574px 254px',
                    transition: 'transform 0.1s ease-out'
                  }}
                >
                  <circle cx="574" cy="262" r="9" fill="none" stroke="#18181b" strokeWidth="2.8" />
                </g>

                {/* Round Spectacles / Glasses (White Lenses for Eye Visibility) */}
                <circle cx="480" cy="236" r="21" fill="#ffffff" stroke="#18181b" strokeWidth="3.2" />
                <circle cx="530" cy="236" r="21" fill="#ffffff" stroke="#18181b" strokeWidth="3.2" />
                <line x1="501" y1="236" x2="509" y2="236" stroke="#18181b" strokeWidth="3.2" strokeLinecap="round" />
                <line x1="551" y1="236" x2="563" y2="242" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" />

                {/* Eyebrows */}
                <path d="M 466 210 Q 480 204 492 209" fill="none" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" />
                <path d="M 518 209 Q 530 204 544 210" fill="none" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" />

                {/* Eyes with Living Blink & Gaze Tracking */}
                <g className="counsellor-eye-group">
                  {/* Left Pupil inside Spectacles (Tracks Cursor) */}
                  <ellipse 
                    cx={480 + mouse.x * 3.8} 
                    cy={236 + mouse.y * 2.8} 
                    rx="3.6" 
                    ry="4.4" 
                    fill="#18181b" 
                  />
                  <circle 
                    cx={480 + mouse.x * 3.8 + 1.2} 
                    cy={236 + mouse.y * 2.8 - 1.2} 
                    r="1.2" 
                    fill="#ffffff" 
                  />

                  {/* Right Pupil inside Spectacles (Tracks Cursor) */}
                  <ellipse 
                    cx={530 + mouse.x * 3.8} 
                    cy={236 + mouse.y * 2.8} 
                    rx="3.6" 
                    ry="4.4" 
                    fill="#18181b" 
                  />
                  <circle 
                    cx={530 + mouse.x * 3.8 + 1.2} 
                    cy={236 + mouse.y * 2.8 - 1.2} 
                    r="1.2" 
                    fill="#ffffff" 
                  />
                </g>

                {/* Nose & Warm Reassuring Smile */}
                <path d="M 508 240 L 505 254 L 510 256" fill="none" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M 501 268 Q 512 275 521 268" fill="none" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
              </g>

              {/* Hand-Drawn Speech Bubble on Hover / Tap */}
              {showCounsellorBubble && (
                <g className="char-dialogue-bubble counsellor-speech-bubble">
                  {/* Speech Pointer Arrow */}
                  <path d="M 520 60 L 510 74 L 536 60 Z" fill="#ffffff" stroke="#18181b" strokeWidth="2.6" strokeLinejoin="round" />
                  <line x1="518" y1="60" x2="538" y2="60" stroke="#ffffff" strokeWidth="4" />
                  {/* Main Bubble Pill */}
                  <rect 
                    x="420" 
                    y="14" 
                    width="275" 
                    height="46" 
                    rx="23" 
                    fill="#ffffff" 
                    stroke="#18181b" 
                    strokeWidth="2.6" 
                    className="bubble-bg-rect"
                  />
                  <text 
                    x="557" 
                    y="42" 
                    textAnchor="middle" 
                    fontFamily="'Inter', sans-serif" 
                    fontWeight="700" 
                    fontSize="13" 
                    fill="#18181b"
                  >
                    {currentCounsellorText}
                  </text>
                </g>
              )}
            </g>
          </svg>
        </div>

        {/* HEADLINE & PREMISE */}
        <div className="landing-copy-block">
          <h1 className="landing-main-headline">
            Beyond Boundaries. <br className="headline-break" />Into Purpose.
          </h1>

          <p className="landing-subtitle">
            This is a story about a student and an educational mentor exploring the pathway ahead.
            Too many choices. Too many questions. Who will guide them and where will the journey lead?
            That's what we are here to explore together.
          </p>

          {/* MAIN BLACK PILL BUTTON */}
          <div className="landing-btn-row">
            <button
              className="btn-lets-start"
              onClick={handleExploreClick}
              onMouseEnter={() => setHoveredChar('explore')}
              onMouseLeave={() => setHoveredChar(null)}
              aria-label="Explore the story"
            >
              EXPLORE
            </button>
          </div>

          {/* MONOSPACE / TECHNICAL FOOTNOTE (Matching screenshot) */}
          <div className="landing-sound-footnote" onClick={handleToggleSound}>
            <span>{soundActive ? 'THE WEBSITE USES SOUND EFFECTS FOR A BETTER IMMERSION' : 'SOUND EFFECTS MUTED — CLICK TO ENABLE'}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LandingCoverHero;