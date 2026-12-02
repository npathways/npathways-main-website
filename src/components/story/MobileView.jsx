import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import npathwaysLogo from '../../assets/logo.png';
import { sfx } from '../../utils/soundEffects';
import toast from 'react-hot-toast';
import {
  DoodlePaperPlane,
  DoodleDreamMoon,
  DoodleGradCap,
  DoodleIdeaBulb,
  DoodleOpenBook,
  DoodleGlobe,
  DoodleCompassRose,
  DoodleStar
} from '../illustrations/DoodlePack';
import MainSiteFooter from '../common/MainSiteFooter';
import './MobileView.css';

const MOBILE_CHAPTERS = [
  { id: 'm-beginning', num: '01', title: 'The Beginning' },
  { id: 'm-question', num: '02', title: 'The Dilemma' },
  { id: 'm-mentor', num: '03', title: 'The Guide' },
  { id: 'm-compass', num: '04', title: 'Clarity Compass' },
  { id: 'm-launch', num: '05', title: 'New Beginnings' },
  { id: 'm-chase', num: '06', title: 'Chase Your Dream' }
];

const MobileView = ({ onBackToCover, onLogin, onOpenDiscoveryModal }) => {
  const navigate = useNavigate();
  const [activeChapter, setActiveChapter] = useState('m-beginning');
  const [soundActive, setSoundActive] = useState(() => !sfx.isMuted());
  const [compassAngle, setCompassAngle] = useState(0);

  // Airmail Dispatch Form State (3-4 conversational fields)
  const [dispatchForm, setDispatchForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmittingDispatch, setIsSubmittingDispatch] = useState(false);
  const [isDispatchSubmitted, setIsDispatchSubmitted] = useState(false);

  // Start funky story groove on mount (and unlock on first tap if needed)
  useEffect(() => {
    if (!sfx.isMuted()) {
      sfx.startStoryMusic();
    }
    const unlock = () => {
      if (!sfx.isMuted()) sfx.startStoryMusic();
    };
    window.addEventListener('pointerdown', unlock, { once: true, passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      sfx.stopStoryMusic();
    };
  }, []);

  // Track scroll position to update active chapter indicator
  useEffect(() => {
    const handleScroll = () => {
      const vh = window.innerHeight;
      const scrollY = window.scrollY;

      for (let i = MOBILE_CHAPTERS.length - 1; i >= 0; i--) {
        const el = document.getElementById(MOBILE_CHAPTERS[i].id);
        if (el) {
          const top = el.offsetTop - 140;
          if (scrollY >= top) {
            setActiveChapter(MOBILE_CHAPTERS[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToChapter = (chapterId) => {
    sfx.playClick();
    const el = document.getElementById(chapterId);
    if (el) {
      const offsetTop = el.offsetTop - 70;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  };

  const toggleSound = () => {
    const next = !soundActive;
    setSoundActive(next);
    sfx.setMuted(!next);
    if (next) {
      sfx.playSparkle();
      sfx.startStoryMusic();
    } else {
      sfx.stopStoryMusic();
    }
  };

  const handleSpinCompass = () => {
    sfx.playClick();
    setCompassAngle((prev) => prev + 180 + Math.floor(Math.random() * 120));
  };

  const handleDispatchSubmit = (e) => {
    e.preventDefault();
    if (!dispatchForm.name.trim() || !dispatchForm.email.trim() || !dispatchForm.phone.trim()) {
      toast.error('Please enter your name, email, and phone number');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(dispatchForm.email.trim())) {
      toast.error('Please enter a valid email address');
      return;
    }

    setIsSubmittingDispatch(true);
    sfx.playSparkle();

    setTimeout(() => {
      setIsSubmittingDispatch(false);
      setIsDispatchSubmitted(true);
      sfx.playCelebration();
      toast.success('✈️ Your dispatch is flying to our mentors!');
    }, 600);
  };

  const currentChapterObj = MOBILE_CHAPTERS.find((c) => c.id === activeChapter) || MOBILE_CHAPTERS[0];

  return (
    <div className="mobile-story-view">
      {/* ========================================================
          1. STICKY MOBILE TOP BAR
          ======================================================== */}
      <header className="mobile-top-bar">
        <div
          className="mobile-brand-box"
          onClick={() => {
            sfx.playClick();
            if (onBackToCover) onBackToCover();
            else window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          title="Return to Cover"
        >
          <img src={npathwaysLogo} alt="NPathways Global" className="mobile-brand-logo" />
        </div>

        {/* Compact Chapter Progress Pill */}
        <div className="mobile-chapter-pill">
          <span className="m-pill-num">{currentChapterObj.num}</span>
          <span className="m-pill-divider">/</span>
          <span className="m-pill-total">06</span>
          <span className="m-pill-title">{currentChapterObj.title}</span>
        </div>

        {/* Quick Menu / Contact CTA */}
        <button
          className="mobile-talk-btn"
          onClick={() => {
            sfx.playClick();
            navigate('/contact');
          }}
        >
          Talk
        </button>
      </header>

      {/* ========================================================
          CHAPTER 1: THE BEGINNING
          "Every journey begins with a dream..."
          ======================================================== */}
      <section id="m-beginning" className="mobile-chapter-sec sec-beginning">
        <div className="m-doodle-scatter m-doodle-top-left" onClick={() => sfx.playPop()}>
          <DoodlePaperPlane size={72} />
        </div>
        <div className="m-doodle-scatter m-doodle-top-right" onClick={() => sfx.playSparkle()}>
          <DoodleStar size={54} />
        </div>

        <div className="mobile-content-box">
          <span className="mobile-kicker-tag">A TRUE NORTH STORY</span>
          <h1 className="mobile-huge-headline">
            &ldquo;What do you want to do with your life?&rdquo;
          </h1>
          <p className="mobile-lead-text">
            &ldquo;I have no idea. I have too many options.&rdquo;
            <br />
            We&apos;ve heard that before. And that&apos;s exactly why we&apos;re here.
          </p>

          <div className="m-scroll-cue-box" onClick={() => scrollToChapter('m-question')}>
            <span className="m-cue-text">Scroll to begin</span>
            <div className="m-cue-arrow">↓</div>
          </div>
        </div>

        <div className="m-doodle-scatter m-doodle-bottom-right" onClick={() => sfx.playSparkle()}>
          <DoodleDreamMoon size={64} />
        </div>
      </section>

      {/* ========================================================
          CHAPTER 2: THE DILEMMA
          "Too many opinions. Endless requirements. Zero certainty."
          ======================================================== */}
      <section id="m-question" className="mobile-chapter-sec sec-question-dark">
        <div className="mobile-content-box dark-theme">
          <span className="mobile-kicker-tag kicker-dark">THE NOISE BEFORE THE PATHWAY</span>
          <h2 className="mobile-huge-headline text-white">
            Lost in the Dilemma
          </h2>
          <p className="mobile-lead-text text-zinc-300">
            Too many opinions. Endless requirements. Zero certainty.
          </p>

          {/* Interactive Dilemma Cards Stack */}
          <div className="mobile-dilemma-cards-stack">
            <div className="m-dilemma-card" onClick={() => sfx.playPop()}>
              <span className="m-card-bullet">?</span>
              <p>“Which stream or major actually aligns with who I am becoming?”</p>
            </div>
            <div className="m-dilemma-card" onClick={() => sfx.playPop()}>
              <span className="m-card-bullet">?</span>
              <p>“Can I afford studying in Germany or Europe without overwhelming debt?”</p>
            </div>
            <div className="m-dilemma-card" onClick={() => sfx.playPop()}>
              <span className="m-card-bullet">?</span>
              <p>“What if my scores aren't top 1% — do I still have world-class pathways?”</p>
            </div>
          </div>

          <div className="mobile-transition-bridge">
            <span className="m-bridge-text">Until someone steps in with a roadmap...</span>
            <div className="m-bridge-arrow" onClick={() => scrollToChapter('m-mentor')}>↓</div>
          </div>
        </div>
      </section>

      {/* ========================================================
          CHAPTER 3: THE GUIDE
          Mentor & Student with Rotating World Wireframe
          ======================================================== */}
      <section id="m-mentor" className="mobile-chapter-sec sec-guide">
        <div className="mobile-content-box">
          <span className="mobile-kicker-tag">CHAPTER 03 · THE GUIDE</span>
          <h2 className="mobile-huge-headline">
            The Guide
          </h2>
          <p className="mobile-lead-text">
            You don't have to navigate alone. When clarity replaces confusion, a universe of possibilities opens up.
          </p>

          {/* Portrait SVG: World Wireframe + Student & Mentor Stack */}
          <div className="mobile-guide-visual-stage">
            <svg
              viewBox="0 0 380 440"
              className="mobile-portrait-svg"
              preserveAspectRatio="xMidYMid meet"
              aria-label="Student and Mentor exploring the global possibilities"
            >
              {/* Ground horizon */}
              <line x1="20" y1="410" x2="360" y2="410" stroke="#18181b" strokeWidth="2.5" strokeDasharray="3 3" />

              {/* Glowing Globe in Center Top */}
              <g transform="translate(190, 140)">
                {/* Globe Rings */}
                <circle cx="0" cy="0" r="68" fill="none" stroke="#18181b" strokeWidth="2.2" />
                <ellipse cx="0" cy="0" rx="68" ry="24" fill="none" stroke="#18181b" strokeWidth="1.8" strokeDasharray="4 3" />
                <ellipse cx="0" cy="0" rx="26" ry="68" fill="none" stroke="#18181b" strokeWidth="1.8" strokeDasharray="4 3" />
                <ellipse
                  cx="0"
                  cy="0"
                  rx="68"
                  ry="42"
                  fill="none"
                  stroke="#18181b"
                  strokeWidth="1.6"
                  className="mobile-globe-ring-spin"
                />

                {/* Center Core Compass Star */}
                <polygon
                  points="0,-18 5,-5 18,0 5,5 0,18 -5,5 -18,0 -5,-5"
                  fill="#18181b"
                  className="mobile-globe-star-spin"
                />
              </g>

              {/* Orbiting Pathway Badges */}
              <g transform="translate(190, 35)">
                <rect x="-85" y="-14" width="170" height="28" rx="14" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
                <text x="0" y="5" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="800" fill="#18181b">
                  MIT · OXFORD · GERMANY
                </text>
              </g>

              <g transform="translate(190, 245)">
                <rect x="-80" y="-13" width="160" height="26" rx="13" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
                <text x="0" y="4.5" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="9.5" fontWeight="800" fill="#18181b">
                  FUTURE-PROOF PATHWAYS
                </text>
              </g>

              {/* Student (Left) */}
              <g transform="translate(65, 275) scale(0.68)">
                {/* Hair */}
                <path d="M 35 30 Q 15 10 35 -10 Q 55 -25 75 -10 Q 95 -25 115 -10 Q 135 10 115 30 Q 130 50 115 70 Q 100 85 85 85 Q 50 85 35 70 Z" fill="#18181b" />
                {/* Face */}
                <ellipse cx="75" cy="50" rx="36" ry="42" fill="#ffffff" stroke="#18181b" strokeWidth="3" />
                <circle cx="62" cy="46" r="4" fill="#18181b" />
                <circle cx="88" cy="46" r="4" fill="#18181b" />
                <path d="M 66 65 Q 75 74 84 65" fill="none" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
                {/* Body */}
                <path d="M 40 92 L 15 195 L 135 195 L 110 92 Z" fill="#ffffff" stroke="#18181b" strokeWidth="3" />
                {/* Arm gesturing to globe */}
                <path d="M 110 110 Q 140 100 170 85" fill="none" stroke="#18181b" strokeWidth="3.2" strokeLinecap="round" />
              </g>

              {/* Mentor (Right) */}
              <g transform="translate(245, 270) scale(0.68)">
                {/* Hair */}
                <path d="M 40 30 Q 20 0 50 -15 Q 75 -25 100 -15 Q 130 0 110 30 Q 135 60 110 90 Q 95 105 75 105 Q 40 105 40 70 Z" fill="#18181b" />
                {/* Face */}
                <ellipse cx="75" cy="50" rx="36" ry="42" fill="#ffffff" stroke="#18181b" strokeWidth="3" />
                {/* Round Glasses */}
                <circle cx="62" cy="46" r="11" fill="none" stroke="#18181b" strokeWidth="2.5" />
                <circle cx="88" cy="46" r="11" fill="none" stroke="#18181b" strokeWidth="2.5" />
                <line x1="73" y1="46" x2="77" y2="46" stroke="#18181b" strokeWidth="2.5" />
                <circle cx="62" cy="46" r="3.5" fill="#18181b" />
                <circle cx="88" cy="46" r="3.5" fill="#18181b" />
                <path d="M 67 66 Q 75 74 83 66" fill="none" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
                {/* Body / Blazer */}
                <path d="M 40 92 L 15 195 L 135 195 L 110 92 Z" fill="#ffffff" stroke="#18181b" strokeWidth="3" />
                {/* Arm gesturing to globe */}
                <path d="M 40 110 Q 10 100 -20 85" fill="none" stroke="#18181b" strokeWidth="3.2" strokeLinecap="round" />
              </g>
            </svg>
          </div>
        </div>
      </section>

      {/* ========================================================
          CHAPTER 4: CLARITY COMPASS
          Vertical Mountain Ascent with Interactive Dial
          ======================================================== */}
      <section id="m-compass" className="mobile-chapter-sec sec-compass">
        <div className="mobile-content-box">
          <span className="mobile-kicker-tag">CHAPTER 04 · CLARITY COMPASS</span>
          <h2 className="mobile-huge-headline">
            Clarity Compass
          </h2>
          <p className="mobile-lead-text">
            From self-discovery to landing at your dream global university, every milestone is clearly charted to your True North.
          </p>

          {/* Tap-to-Spin Interactive Dial Card */}
          <div className="mobile-compass-dial-card" onClick={handleSpinCompass}>
            <div className="m-compass-outer-ring">
              <div
                className="m-compass-needle"
                style={{ transform: `rotate(${compassAngle}deg)` }}
              >
                <div className="needle-north">N</div>
                <div className="needle-south">S</div>
              </div>
              <div className="m-compass-axis-label axis-n">PURPOSE &amp; IKIGAI</div>
              <div className="m-compass-axis-label axis-e">GLOBAL PATHWAYS</div>
              <div className="m-compass-axis-label axis-s">10-YEAR BLUEPRINT</div>
              <div className="m-compass-axis-label axis-w">SELF-DISCOVERY</div>
            </div>
            <span className="m-compass-hint">✦ Tap dial to recalibrate your True North ✦</span>
          </div>

          {/* Vertical Milestone Pathway (Mobile Switchback) */}
          <div className="mobile-milestone-vertical-track">
            <div className="m-track-step">
              <div className="m-step-badge">01</div>
              <div className="m-step-body">
                <h4>Ignite · Self-Discovery</h4>
                <p>Diagnostic strengths assessment, values alignment &amp; career direction.</p>
              </div>
            </div>

            <div className="m-track-step">
              <div className="m-step-badge">02</div>
              <div className="m-step-body">
                <h4>Clarity · Course Architecture</h4>
                <p>Curating target countries (US, UK, Germany, Italy, Japan) &amp; high-ROI degrees.</p>
              </div>
            </div>

            <div className="m-track-step">
              <div className="m-step-badge">03</div>
              <div className="m-step-body">
                <h4>Courage · Profile Building</h4>
                <p>SOP writing, LOR strategy, test prep coaching &amp; financial scholarship profiling.</p>
              </div>
            </div>

            <div className="m-track-step">
              <div className="m-step-badge">04</div>
              <div className="m-step-body">
                <h4>Ascent · True North Arrival</h4>
                <p>Acceptance offer in hand, visa approved, bags packed for global flight.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          CHAPTER 5: NEW BEGINNINGS
          The Airliner Liftoff & Acceptance Letter
          ======================================================== */}
      <section id="m-launch" className="mobile-chapter-sec sec-launch">
        <div className="mobile-content-box">
          <span className="mobile-kicker-tag">CHAPTER 05 · NEW BEGINNINGS</span>
          <h2 className="mobile-huge-headline">
            Accepted. Packed. Set to fly across the world.
          </h2>
          <p className="mobile-lead-text">
            The acceptance letter arrives. The visa is approved, and the runway stretches into the open clouds. From an uncertain dream to a global flight — your real journey begins now.
          </p>

          {/* Portrait Staged Launch Illustration */}
          <div className="mobile-launch-visual-stage">
            <svg
              viewBox="0 0 380 460"
              className="mobile-portrait-svg"
              preserveAspectRatio="xMidYMid meet"
              aria-label="Student holding acceptance letter with airplane taking off overhead"
            >
              {/* Skyline & Cloud Horizon at Top */}
              <g transform="translate(190, 50) scale(0.7)">
                {/* Cloud base */}
                <path d="M -120 40 Q -100 15 -60 25 Q -30 0 20 15 Q 70 -5 110 20 Q 140 25 130 50 Z" fill="#ffffff" stroke="#18181b" strokeWidth="2.2" />
                {/* Skyline silhouettes */}
                <rect x="-80" y="10" width="22" height="35" fill="none" stroke="#18181b" strokeWidth="2" />
                <polygon points="-69, -8 -80, 10 -58, 10" fill="none" stroke="#18181b" strokeWidth="2" />
                <rect x="25" y="5" width="30" height="40" fill="none" stroke="#18181b" strokeWidth="2" />
                <line x1="40" y1="-12" x2="40" y2="5" stroke="#18181b" strokeWidth="2.5" />
                <rect x="-30" y="18" width="36" height="27" rx="4" fill="none" stroke="#18181b" strokeWidth="2" />
                {/* Badge */}
                <rect x="-70" y="44" width="140" height="22" rx="11" fill="#ffffff" stroke="#18181b" strokeWidth="1.8" />
                <text x="0" y="58" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="8" fontWeight="800" fill="#18181b">
                  THE WORLD IS YOUR CAMPUS
                </text>
              </g>

              {/* Climbing Commercial Airliner (Centered) */}
              <g transform="translate(230, 175) rotate(-22) scale(0.72)">
                {/* Vapor slipstream */}
                <line x1="-130" y1="35" x2="-20" y2="35" stroke="#18181b" strokeWidth="2" strokeDasharray="6 4" opacity="0.6" />
                {/* Main Fuselage */}
                <path d="M 120 12 C 145 17 155 24 150 28 C 140 34 80 44 -40 40 C -80 38 -120 30 -135 24 C -120 18 -60 14 40 12 Z" fill="#ffffff" stroke="#18181b" strokeWidth="2.8" />
                {/* Cockpit */}
                <polygon points="124,18 138,20 134,25 120,24" fill="#18181b" />
                {/* Passenger windows */}
                <circle cx="85" cy="24" r="3" fill="#18181b" />
                <circle cx="65" cy="24" r="3" fill="#18181b" />
                <circle cx="45" cy="24" r="3" fill="#18181b" />
                <circle cx="25" cy="24" r="3" fill="#18181b" />
                <circle cx="5" cy="24" r="3" fill="#18181b" />
                <circle cx="-15" cy="24" r="3" fill="#18181b" />
                {/* Swept Wings */}
                <polygon points="10,24 60,-45 78,-43 28,24" fill="#ffffff" stroke="#18181b" strokeWidth="2.5" />
                <polygon points="-10,38 35,95 20,98 -32,40" fill="#ffffff" stroke="#18181b" strokeWidth="2.5" />
                {/* Vertical Tail Fin */}
                <polygon points="-95,22 -135,-32 -115,-32 -75,22" fill="#ffffff" stroke="#18181b" strokeWidth="2.5" />
                {/* Engines with forward intakes */}
                <rect x="22" y="-20" width="28" height="12" rx="5" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
                <rect x="-8" y="52" width="30" height="13" rx="5" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
              </g>

              {/* Runway at lower-middle */}
              <g transform="translate(190, 290)">
                <polygon points="-80,70 80,70 35,0 -35,0" fill="#fafafa" stroke="#18181b" strokeWidth="2.2" />
                <line x1="0" y1="10" x2="0" y2="60" stroke="#18181b" strokeWidth="2.5" strokeDasharray="8 6" />
                {/* Liftoff trail */}
                <path d="M 0 5 Q 15 -45 50 -85" fill="none" stroke="#18181b" strokeWidth="2.2" strokeDasharray="4 4" />
              </g>

              {/* Student holding offer letter (Bottom Left) */}
              <g transform="translate(65, 305) scale(0.68)">
                {/* Graduation cap */}
                <polygon points="65,10 105,25 65,40 25,25" fill="#18181b" />
                <rect x="42" y="30" width="46" height="16" fill="#18181b" />
                <line x1="65" y1="25" x2="98" y2="40" stroke="#18181b" strokeWidth="2" />
                {/* Face */}
                <ellipse cx="65" cy="72" rx="32" ry="38" fill="#ffffff" stroke="#18181b" strokeWidth="3" />
                <circle cx="53" cy="68" r="3.5" fill="#18181b" />
                <circle cx="77" cy="68" r="3.5" fill="#18181b" />
                <path d="M 57 88 Q 65 96 73 88" fill="none" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" />
                {/* Gown */}
                <path d="M 35 110 L 10 200 L 120 200 L 95 110 Z" fill="#ffffff" stroke="#18181b" strokeWidth="3" />
                {/* Acceptance Letter Held High */}
                <g transform="translate(100, 30) rotate(12)">
                  <rect x="0" y="0" width="56" height="76" rx="4" fill="#ffffff" stroke="#18181b" strokeWidth="2.4" />
                  <rect x="8" y="8" width="40" height="12" fill="#18181b" />
                  <text x="28" y="17" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="7" fontWeight="900" fill="#ffffff">
                    OFFICIAL
                  </text>
                  <text x="28" y="32" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="7" fontWeight="900" fill="#18181b">
                    ACCEPTED!
                  </text>
                  <line x1="8" y1="42" x2="48" y2="42" stroke="#18181b" strokeWidth="1.5" />
                  <line x1="8" y1="50" x2="38" y2="50" stroke="#18181b" strokeWidth="1.5" />
                  <circle cx="38" cy="62" r="6" fill="none" stroke="#18181b" strokeWidth="1.5" />
                </g>
              </g>
            </svg>
          </div>
        </div>
      </section>

      {/* ========================================================
          CHAPTER 6: CHASE YOUR DREAM & AIRMAIL DISPATCH CTA
          ======================================================== */}
      <section id="m-chase" className="mobile-chapter-sec sec-chase">
        <div className="mobile-content-box">
          <span className="mobile-kicker-tag">CHAPTER 06 · FINALE</span>
          <h2 className="mobile-huge-headline">
            Ready to Chase Your Dream?
          </h2>
          <p className="mobile-lead-text">
            With clarity in your heart and mentors by your side, step forward into your tomorrow.
          </p>

          {/* Student Leaping SVG */}
          <div className="mobile-ascent-visual-stage">
            <svg
              viewBox="0 0 380 200"
              className="mobile-portrait-svg"
              preserveAspectRatio="xMidYMid meet"
              aria-label="Student leaping upward with ambition wings towards True North"
            >
              {/* Mountain Bedrock Slope */}
              <path d="M 0 170 Q 150 160 260 110 T 380 40 L 380 200 L 0 200 Z" fill="#fafafa" stroke="#18181b" strokeWidth="2.5" />
              {/* Leaping Student */}
              <g transform="translate(140, 65) rotate(-14) scale(0.68)">
                {/* Origami Wings */}
                <polygon points="10,40 -45,-15 15,-5" fill="#ffffff" stroke="#18181b" strokeWidth="2.5" />
                <polygon points="10,40 65,-25 35,5" fill="#ffffff" stroke="#18181b" strokeWidth="2.5" />
                {/* Body & head */}
                <ellipse cx="25" cy="20" rx="20" ry="24" fill="#ffffff" stroke="#18181b" strokeWidth="2.8" />
                <path d="M 12 5 Q 25 -10 38 5" fill="#18181b" />
                <line x1="20" y1="42" x2="35" y2="90" stroke="#18181b" strokeWidth="3" />
                {/* Arms outstretched forward */}
                <line x1="25" y1="48" x2="70" y2="28" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
                {/* Athletic running legs */}
                <line x1="35" y1="90" x2="60" y2="135" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
                <line x1="35" y1="90" x2="5" y2="125" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
              </g>

              {/* Rotunda Peak on Right */}
              <g transform="translate(320, 25) scale(0.65)">
                <rect x="-30" y="0" width="60" height="35" fill="#ffffff" stroke="#18181b" strokeWidth="2.2" />
                <polygon points="0,-18 -38,0 38,0" fill="#ffffff" stroke="#18181b" strokeWidth="2.2" />
                <line x1="-18" y1="0" x2="-18" y2="35" stroke="#18181b" strokeWidth="2" />
                <line x1="0" y1="0" x2="0" y2="35" stroke="#18181b" strokeWidth="2" />
                <line x1="18" y1="0" x2="18" y2="35" stroke="#18181b" strokeWidth="2" />
              </g>
            </svg>
          </div>

          {/* ========================================================
              THE AIRMAIL POSTCARD CTA (MOBILE ADAPTED)
              ======================================================== */}
          <div className="mobile-dispatch-card-frame">
            {/* Top Bar with Postmark & Stamp */}
            <div className="m-dispatch-header-bar">
              <span className="m-airmail-pill">✈ AIRMAIL · 1ST CLASS</span>
              <div className="m-postage-stamp-badge">
                <DoodlePaperPlane size={16} />
                <span>TRUE NORTH</span>
              </div>
            </div>

            <div className="m-dispatch-headline-zone">
              <h3 className="m-dispatch-title">Send a Dispatch to Your Future.</h3>
              <p className="m-dispatch-subtext">
                No corporate forms or sales bots. Just tell us who you are, how to reach you, and what is on your mind. A real mentor will read and map your pathway.
              </p>
            </div>

            {!isDispatchSubmitted ? (
              <form className="m-dispatch-form" onSubmit={handleDispatchSubmit}>
                <div className="m-letter-salutation">
                  <span>Dear NPathways Mentor,</span>
                </div>

                {/* Field 1: Name */}
                <div className="m-field-group">
                  <label htmlFor="m-input-name" className="m-prompt-label">
                    My name is
                  </label>
                  <input
                    id="m-input-name"
                    type="text"
                    required
                    autoComplete="name"
                    className="m-line-input"
                    placeholder="e.g. Maya Sharma"
                    value={dispatchForm.name}
                    onChange={(e) => setDispatchForm({ ...dispatchForm, name: e.target.value })}
                  />
                </div>

                {/* Field 2: Email */}
                <div className="m-field-group">
                  <label htmlFor="m-input-email" className="m-prompt-label">
                    You can write back to me at
                  </label>
                  <input
                    id="m-input-email"
                    type="email"
                    required
                    autoComplete="email"
                    className="m-line-input"
                    placeholder="maya@example.com"
                    value={dispatchForm.email}
                    onChange={(e) => setDispatchForm({ ...dispatchForm, email: e.target.value })}
                  />
                </div>

                {/* Field 3: Phone */}
                <div className="m-field-group">
                  <label htmlFor="m-input-phone" className="m-prompt-label">
                    or reach me directly on
                  </label>
                  <input
                    id="m-input-phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    className="m-line-input"
                    placeholder="+91 98765 43210 / WhatsApp"
                    value={dispatchForm.phone}
                    onChange={(e) => setDispatchForm({ ...dispatchForm, phone: e.target.value })}
                  />
                </div>

                {/* Field 4: Message (Optional) */}
                <div className="m-field-group m-textarea-group">
                  <label htmlFor="m-input-msg" className="m-prompt-label m-msg-label">
                    <span>A note on what's on my mind</span>
                    <span className="m-optional-tag">Optional</span>
                  </label>
                  <textarea
                    id="m-input-msg"
                    rows="3"
                    className="m-notebook-textarea"
                    placeholder="Tell us what you're curious, excited, or stuck on — stream selection, studying abroad, scholarships..."
                    value={dispatchForm.message}
                    onChange={(e) => setDispatchForm({ ...dispatchForm, message: e.target.value })}
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="m-dispatch-submit-btn"
                  disabled={isSubmittingDispatch}
                >
                  <span className="m-btn-plane-icon">✈</span>
                  <span>{isSubmittingDispatch ? 'Launching Dispatch...' : 'Launch My Dispatch ➔'}</span>
                </button>

                {/* Reassurance Seal */}
                <p className="m-reassurance-text">
                  ✦ Free 30-Min Mentorship Session • Direct Personalized Reply • Zero Spam Guarantee ✦
                </p>
              </form>
            ) : (
              /* Success Wax Seal Panel */
              <div className="m-dispatch-success-panel">
                <div className="m-wax-stamp">
                  <span>✓</span>
                </div>
                <h4 className="m-success-title">Your Dispatch is Flying to Our Mentors!</h4>
                <p className="m-success-desc">
                  Thank you, <strong>{dispatchForm.name}</strong>. Your note is in the hands of our senior advisors. We will review your aspirations and send a thoughtful, personalized roadmap directly to <strong>{dispatchForm.email}</strong> or call you at <strong>{dispatchForm.phone}</strong> within 24 hours.
                </p>
                <button
                  type="button"
                  className="m-reset-note-btn"
                  onClick={() => {
                    setIsDispatchSubmitted(false);
                    setDispatchForm({ name: '', email: '', phone: '', message: '' });
                  }}
                >
                  Send Another Note
                </button>
              </div>
            )}

            {/* Direct Link to Services */}
            <div className="m-services-shortcut-zone">
              <button
                className="m-explore-services-btn"
                onClick={() => {
                  sfx.playWhoosh();
                  navigate('/services');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                <span>Explore All Services &amp; Packages →</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Sound Toggle (Bottom Right Thumb Friendly) */}
      <button
        className="mobile-floating-sound-btn"
        onClick={toggleSound}
        title={soundActive ? 'Mute sound' : 'Enable sound'}
        aria-label="Toggle Sound"
      >
        {soundActive ? '🔊' : '🔇'}
      </button>

      {/* Common Global Footer */}
      <MainSiteFooter />
    </div>
  );
};

export default MobileView;
