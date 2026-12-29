import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import npathwaysLogo from '../../assets/logo.png';
import npathwaysLogoLite from '../../assets/logo-lite.png';
import { sfx } from '../../utils/soundEffects';
import { submitToGoogleSheet } from '../../utils/googleSheetSubmit';
import toast from 'react-hot-toast';
import {
  DoodlePaperPlane,
  DoodleDreamMoon,
  DoodleGradCap,
  DoodleIdeaBulb,
  DoodleOpenBook,
  DoodleGlobe,
  DoodleCompassRose,
  DoodleCoffee,
  DoodleQuestion,
  DoodleStar
} from '../illustrations/DoodlePack';
import MainSiteFooter from '../common/MainSiteFooter';
import './NPathwaysStageStory.css';

const NPathwaysStageStory = ({ onBackToCover, onLogin, onOpenDiscoveryModal }) => {
  const navigate = useNavigate();
  const [compassStage, setCompassStage] = useState('idle');
  const [soundActive, setSoundActive] = useState(() => !sfx.isMuted());
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLogoOnDarkBg, setIsLogoOnDarkBg] = useState(false);

  // Chase Your Dream Creative Dispatch State (Name, Mail, Phone, Optional Msg)
  const [chaseForm, setChaseForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmittingChase, setIsSubmittingChase] = useState(false);
  const [isChaseSubmitted, setIsChaseSubmitted] = useState(false);

  const handleChaseSubmit = async (e) => {
    e.preventDefault();
    if (!chaseForm.name.trim() || !chaseForm.email.trim() || !chaseForm.phone.trim()) {
      toast.error('Please enter your name, email, and phone number');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(chaseForm.email.trim())) {
      toast.error('Please enter a valid email address');
      return;
    }
    setIsSubmittingChase(true);
    sfx.playSparkle();
    try {
      await submitToGoogleSheet({
        source: 'story_dispatch',
        name: chaseForm.name,
        email: chaseForm.email,
        phone: chaseForm.phone,
        message: chaseForm.message || 'Submitted via Story Dispatch Form'
      });
      setIsChaseSubmitted(true);
      sfx.playCelebration();
      toast.success('✈️ Your dispatch is flying to our mentors!');
    } catch {
      toast.error('Could not submit dispatch. Please WhatsApp us directly.');
    } finally {
      setIsSubmittingChase(false);
    }
  };

  const stageRef = useRef(null);
  const brandLogoRef = useRef(null);
  const deskCompassRef = useRef(null);
  const deskNeedleRef = useRef(null);
  const clarityCompassRef = useRef(null);
  const clarityNeedleRef = useRef(null);
  const marqueeRef = useRef(null);

  // Start funky story groove on mount (and unlock on first pointer/scroll if needed)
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

  // Smooth mouse tracking and 360° compass needle orientation pointing directly at cursor
  useEffect(() => {
    let animId;
    const animState = {
      cursor: { x: window.innerWidth / 2, y: window.innerHeight / 2 },
      targetMouse: { x: 0, y: 0 },
      currentMouse: { x: 0, y: 0 },
      currentDeskAngle: 0,
      currentClarityAngle: 0,
    };

    // Calculate shortest angular path across the 0°/360° boundary
    const shortestAngleDiff = (target, current) => {
      let diff = (target - current) % 360;
      if (diff > 180) diff -= 360;
      if (diff < -180) diff += 360;
      return diff;
    };

    // Calculate exact angle in degrees from element center to cursor position (0° = North / Up)
    const getAngleToCursor = (element, cx, cy) => {
      if (!element) return 0;
      const rect = element.getBoundingClientRect();
      const elemCenterX = rect.left + rect.width / 2;
      const elemCenterY = rect.top + rect.height / 2;
      const dx = cx - elemCenterX;
      const dy = cy - elemCenterY;
      const deg = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
      return (deg + 360) % 360;
    };

    const handleMouseMove = (e) => {
      animState.cursor.x = e.clientX;
      animState.cursor.y = e.clientY;

      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      animState.targetMouse.x = Math.max(-1, Math.min(1, nx));
      animState.targetMouse.y = Math.max(-1, Math.min(1, ny));
    };

    const loop = () => {
      // 1. Character gaze normalized tracking (direct CSS variables — ZERO React re-renders)
      const dx = (animState.targetMouse.x - animState.currentMouse.x) * 0.12;
      const dy = (animState.targetMouse.y - animState.currentMouse.y) * 0.12;
      if (Math.abs(dx) > 0.001 || Math.abs(dy) > 0.001) {
        animState.currentMouse.x += dx;
        animState.currentMouse.y += dy;
        if (stageRef.current) {
          stageRef.current.style.setProperty('--mx', animState.currentMouse.x.toFixed(3));
          stageRef.current.style.setProperty('--my', animState.currentMouse.y.toFixed(3));
        }
      }

      // 2. Desk Compass: needle points directly at cursor (full 360°)
      if (deskCompassRef.current && deskNeedleRef.current) {
        const targetDesk = getAngleToCursor(deskCompassRef.current, animState.cursor.x, animState.cursor.y);
        const diffDesk = shortestAngleDiff(targetDesk, animState.currentDeskAngle);
        if (Math.abs(diffDesk) > 0.08) {
          animState.currentDeskAngle += diffDesk * 0.15;
          deskNeedleRef.current.style.transform = `rotate(${animState.currentDeskAngle.toFixed(2)}deg)`;
        }
      }

      // 3. Clarity Compass: needle points directly at cursor (full 360°)
      if (clarityCompassRef.current && clarityNeedleRef.current) {
        const targetClarity = getAngleToCursor(clarityCompassRef.current, animState.cursor.x, animState.cursor.y);
        const diffClarity = shortestAngleDiff(targetClarity, animState.currentClarityAngle);
        if (Math.abs(diffClarity) > 0.08) {
          animState.currentClarityAngle += diffClarity * 0.15;
          clarityNeedleRef.current.style.transform = `rotate(${animState.currentClarityAngle.toFixed(2)}deg)`;
        }
      }

      animId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    animId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  // Update scroll-driven marquee & clarity compass reveal
  useEffect(() => {
    const scroller = document.querySelector('.wig-vertical-scroller');
    if (!scroller) return;

    let rAFId = null;

    const checkScrollPosition = () => {
      const vh = window.innerHeight;

      // 1. SCROLL-DRIVEN 3-LINE MARQUEE
      if (marqueeRef.current) {
        const mRect = marqueeRef.current.getBoundingClientRect();
        if (mRect.top < vh && mRect.bottom > 0) {
          const progress = (vh - mRect.top) / (vh + mRect.height);
          marqueeRef.current.style.setProperty('--scroll-shift-left', `${progress * -1000}px`);
          marqueeRef.current.style.setProperty('--scroll-shift-right', `${progress * 1000 - 550}px`);
          marqueeRef.current.style.setProperty('--scroll-shift-left-alt', `${progress * -850 - 200}px`);
        }
      }

      // 2. CLARITY COMPASS SEQUENTIAL SCROLL REVEAL (Compass in middle first -> characters build around it)
      const compassSection = document.getElementById('section-compass');
      if (compassSection) {
        const cRect = compassSection.getBoundingClientRect();
        if (cRect.top <= vh * 0.45 && cRect.bottom >= 0) {
          setCompassStage(prev => (prev === 'built' ? prev : 'built'));
        } else if (cRect.top <= vh * 0.85 && cRect.bottom >= 0) {
          setCompassStage(prev => (prev === 'dial' ? prev : 'dial'));
        } else if (cRect.top > vh * 0.95) {
          setCompassStage(prev => (prev === 'idle' ? prev : 'idle'));
        }
      }

      // 3. SWITCH TO LITE LOGO WHEN FLOATING OVER A BLACK / DARK BACKGROUND
      if (brandLogoRef.current) {
        const lRect = brandLogoRef.current.getBoundingClientRect();
        if (lRect.width > 0 && lRect.height > 0) {
          const sampleX = lRect.left + lRect.width * 0.4;
          const sampleY = lRect.top + lRect.height * 0.5;
          const stack = document.elementsFromPoint(sampleX, sampleY);
          let darkDetected = false;
          for (const el of stack) {
            if (el.closest('.wig-stage-header')) continue;
            const style = window.getComputedStyle(el);
            const bg = style.backgroundColor;
            const match = bg && bg.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/);
            if (match) {
              const alpha = match[4] !== undefined ? parseFloat(match[4]) : 1;
              if (alpha > 0.15) {
                const r = parseInt(match[1], 10);
                const g = parseInt(match[2], 10);
                const b = parseInt(match[3], 10);
                const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
                darkDetected = luminance < 0.45;
                break;
              }
            }
          }
          setIsLogoOnDarkBg(prev => (prev === darkDetected ? prev : darkDetected));
        }
      }
    };

    const handleScroll = () => {
      if (rAFId) cancelAnimationFrame(rAFId);
      rAFId = requestAnimationFrame(checkScrollPosition);
    };

    checkScrollPosition();
    scroller.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    // Lightweight IntersectionObserver for scroll-triggered two-person plot dialogue
    const plotEls = scroller.querySelectorAll('.plot-exchange');
    let observer;
    if ('IntersectionObserver' in window && plotEls.length > 0) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
            }
          });
        },
        { root: scroller, threshold: 0.22 }
      );
      plotEls.forEach((el) => observer.observe(el));
    } else {
      plotEls.forEach((el) => el.classList.add('is-visible'));
    }

    return () => {
      scroller.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rAFId) cancelAnimationFrame(rAFId);
      if (observer) observer.disconnect();
    };
  }, []);

  const scrollToSection = (targetId) => {
    sfx.playClick();

    const scroller = document.querySelector('.wig-vertical-scroller');
    const el = document.getElementById(targetId);

    if (scroller && el) {
      if (targetId === 'section-beginning') {
        scroller.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        scroller.scrollTo({ top: el.offsetTop, behavior: 'smooth' });
      }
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

  return (
    <div className="wig-stage-experience" ref={stageRef}>
      {/* ========================================================
          1. TOP BAR: Global Site Header Component
          ======================================================== */}
      <header className="wig-stage-header">
        {/* Brand Logo (Left) */}
        <div
          className="wig-brand-zone"
          onClick={onBackToCover || (() => scrollToSection('section-beginning', 'beginning'))}
          title="nPathways Global — Beyond Borders. Into Purpose."
        >
          <img
            ref={brandLogoRef}
            src={isLogoOnDarkBg ? npathwaysLogoLite : npathwaysLogo}
            alt="nPathways Global"
            className="wig-brand-logo-img"
          />
        </div>

        {/* Center Main Nav Links: The Story, Who We Are, Services, Contact */}
        <nav className="wig-header-center-nav" aria-label="Main Navigation">
          <button
            className="wig-nav-link active"
            onClick={() => scrollToSection('section-beginning', 'beginning')}
          >
            The Story
          </button>

          <button
            className="wig-nav-link"
            onClick={() => {
              sfx.playClick();
              navigate('/who-we-are');
            }}
          >
            Who We Are
          </button>

          <button
            className="wig-nav-link"
            onClick={() => {
              sfx.playClick();
              navigate('/services');
            }}
          >
            Services
          </button>

          <button
            className="wig-nav-link"
            onClick={() => {
              sfx.playClick();
              navigate('/contact');
            }}
          >
            Contact
          </button>
        </nav>

        {/* Right Corner: Mobile Burger */}
        <div className="wig-header-right-zone">
          <button
            type="button"
            className={`wig-burger-btn ${isMobileMenuOpen ? 'is-open' : ''}`}
            onClick={() => {
              sfx.playClick();
              setIsMobileMenuOpen((prev) => !prev);
            }}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
          >
            <span className="burger-line" />
            <span className="burger-line" />
            <span className="burger-line" />
          </button>
        </div>
      </header>

      {/* Full-Screen Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="mobile-fullscreen-menu" role="dialog" aria-label="Mobile Navigation Menu">
          <div className="mobile-menu-top">
            <img src={npathwaysLogo} alt="nPathways Global" className="wig-brand-logo-img" />
            <button
              type="button"
              className="mobile-menu-close-btn"
              onClick={() => {
                sfx.playClick();
                setIsMobileMenuOpen(false);
              }}
              aria-label="Close menu"
            >
              ✕
            </button>
          </div>

          <nav className="mobile-menu-links" aria-label="Mobile Navigation">
            <button
              type="button"
              className="mobile-menu-link active"
              onClick={() => {
                setIsMobileMenuOpen(false);
                scrollToSection('section-beginning');
              }}
            >
              <span>The Story</span>
              <span className="menu-active-dot">Active</span>
            </button>

            <button
              type="button"
              className="mobile-menu-link"
              onClick={() => {
                sfx.playClick();
                setIsMobileMenuOpen(false);
                navigate('/who-we-are');
              }}
            >
              <span>Who We Are</span>
            </button>

            <button
              type="button"
              className="mobile-menu-link"
              onClick={() => {
                sfx.playClick();
                setIsMobileMenuOpen(false);
                navigate('/services');
              }}
            >
              <span>Services</span>
            </button>

            <button
              type="button"
              className="mobile-menu-link"
              onClick={() => {
                sfx.playClick();
                setIsMobileMenuOpen(false);
                navigate('/contact');
              }}
            >
              <span>Contact</span>
            </button>
          </nav>
        </div>
      )}

      {/* ========================================================
          2. SMOOTH VERTICAL SCROLL CONTAINER
          ======================================================== */}
      <main className="wig-vertical-scroller">

        {/* ----------------------------------------------------
            SECTION 1: THE BEGINNING
            "Every journey begins with a dream..."
            ---------------------------------------------------- */}
        <section id="section-beginning" className="wig-scroll-section section-opening-text">

          {/* Hand-Inked Doodles Scattered Organically with Dynamic Cursor Parallax */}
          <div className="hero-scatter-layer">
            {/* Top-Left Quadrant */}
            <div
              className="scatter-slot slot-top-left-plane"
              onClick={() => sfx.playPop()}
              style={{ transform: 'translate3d(calc(var(--mx, 0) * 28px), calc(var(--my, 0) * 22px), 0) rotate(calc(var(--mx, 0) * 12deg - 3deg))' }}
              title="Click to interact"
            >
              <DoodlePaperPlane size={110} />
            </div>
            <div
              className="scatter-slot slot-top-left-coffee"
              onClick={() => sfx.playPop()}
              style={{ transform: 'translate3d(calc(var(--mx, 0) * 16px), calc(var(--my, 0) * 12px), 0) rotate(calc(var(--mx, 0) * -8deg + 5deg))' }}
              title="Click to interact"
            >
              <DoodleCoffee size={48} />
            </div>
            <div
              className="scatter-slot slot-top-left-star"
              onClick={() => sfx.playSparkle()}
              style={{ transform: 'translate3d(calc(var(--mx, 0) * -20px), calc(var(--my, 0) * -16px), 0) rotate(calc(var(--mx, 0) * 30deg))' }}
              title="Click to interact"
            >
              <DoodleStar size={22} />
            </div>

            {/* Top-Right Quadrant */}
            <div
              className="scatter-slot slot-top-right-moon"
              onClick={() => sfx.playSparkle()}
              style={{ transform: 'translate3d(calc(var(--mx, 0) * -24px), calc(var(--my, 0) * -18px), 0) rotate(calc(var(--my, 0) * 10deg + 6deg))' }}
              title="Click to interact"
            >
              <DoodleDreamMoon size={75} />
            </div>
            <div
              className="scatter-slot slot-top-right-grad"
              onClick={() => sfx.playPop()}
              style={{ transform: 'translate3d(calc(var(--mx, 0) * 20px), calc(var(--my, 0) * -14px), 0) rotate(calc(var(--mx, 0) * -10deg - 7deg))' }}
              title="Click to interact"
            >
              <DoodleGradCap size={75} />
            </div>
            <div
              className="scatter-slot slot-top-right-star"
              onClick={() => sfx.playSparkle()}
              style={{ transform: 'translate3d(calc(var(--mx, 0) * -15px), calc(var(--my, 0) * 20px), 0) rotate(calc(var(--my, 0) * -25deg))' }}
              title="Click to interact"
            >
              <DoodleStar size={20} />
            </div>

            {/* Left & Right Flank Accents */}
            <div
              className="scatter-slot slot-flank-left-q"
              onClick={() => sfx.playPop()}
              style={{ transform: 'translateY(-50%) translate3d(calc(var(--mx, 0) * 22px), calc(var(--my, 0) * 16px), 0) rotate(calc(var(--mx, 0) * 12deg - 10deg))' }}
              title="Click to interact"
            >
              <DoodleQuestion size={54} />
            </div>
            <div
              className="scatter-slot slot-flank-right-compass"
              onClick={() => sfx.playPop()}
              style={{ transform: 'translateY(-50%) translate3d(calc(var(--mx, 0) * -18px), calc(var(--my, 0) * 14px), 0) rotate(calc(var(--mx, 0) * -24deg + 6deg))' }}
              title="Click to interact"
            >
              <DoodleCompassRose size={72} />
            </div>

            {/* Bottom-Left Quadrant */}
            <div
              className="scatter-slot slot-bottom-left-book"
              onClick={() => sfx.playPop()}
              style={{ transform: 'translate3d(calc(var(--mx, 0) * 18px), calc(var(--my, 0) * 20px), 0) rotate(calc(var(--my, 0) * -8deg - 3deg))' }}
              title="Click to interact"
            >
              <DoodleOpenBook size={92} />
            </div>
            <div
              className="scatter-slot slot-bottom-left-star"
              onClick={() => sfx.playSparkle()}
              style={{ transform: 'translate3d(calc(var(--mx, 0) * -14px), calc(var(--my, 0) * -18px), 0) rotate(calc(var(--mx, 0) * 28deg))' }}
              title="Click to interact"
            >
              <DoodleStar size={18} />
            </div>
            <div
              className="scatter-slot slot-bottom-left-q"
              onClick={() => sfx.playPop()}
              style={{ transform: 'translate3d(calc(var(--mx, 0) * 12px), calc(var(--my, 0) * -12px), 0) rotate(calc(var(--mx, 0) * 8deg))' }}
              title="Click to interact"
            >
              <DoodleQuestion size={36} opacity={0.35} />
            </div>

            {/* Bottom-Right Quadrant */}
            <div
              className="scatter-slot slot-bottom-right-bulb"
              onClick={() => sfx.playSparkle()}
              style={{ transform: 'translate3d(calc(var(--mx, 0) * -26px), calc(var(--my, 0) * 22px), 0) rotate(calc(var(--mx, 0) * 10deg + 7deg))' }}
              title="Click to interact"
            >
              <DoodleIdeaBulb size={70} />
            </div>
            <div
              className="scatter-slot slot-bottom-right-globe"
              onClick={() => sfx.playPop()}
              style={{ transform: 'translate3d(calc(var(--mx, 0) * 20px), calc(var(--my, 0) * -18px), 0) rotate(calc(var(--mx, 0) * -15deg - 4deg))' }}
              title="Click to interact"
            >
              <DoodleGlobe size={68} />
            </div>
            <div
              className="scatter-slot slot-bottom-right-q"
              onClick={() => sfx.playPop()}
              style={{ transform: 'translate3d(calc(var(--mx, 0) * -16px), calc(var(--my, 0) * -12px), 0) rotate(calc(var(--my, 0) * 10deg))' }}
              title="Click to interact"
            >
              <DoodleQuestion size={42} opacity={0.35} />
            </div>
          </div>

          {/* Centered, Clean Aligned Typography Hierarchy (Protected Buffer Zone) */}
          <div className="wig-opening-content-box">
            {/* 3-Tier Harmonious Headline */}
            <h1 className="wig-opening-headline">
              <span className="hero-line hero-line-dream">
                &ldquo;What do you want to do with your life?&rdquo;
              </span>
              <span className="hero-line hero-line-choices">
                &ldquo;I have no idea. I have too many options.&rdquo;
              </span>
              <span className="hero-line hero-line-question">
                We&apos;ve heard that before.
                <br />
                And that&apos;s exactly why we&apos;re here.
              </span>
            </h1>
          </div>
        </section>

        {/* Seamless Narrative Connector Trail: From Dream to Dilemma */}
        <div className="seamless-connector-trail" aria-hidden="true">
          <svg viewBox="0 0 80 90" width="48" height="64" fill="none" stroke="#18181b" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="5 5">
            <path d="M 40 4 C 60 30 20 55 40 82" />
            <polygon points="36,76 40,85 44,76" fill="#18181b" stroke="none" />
          </svg>
        </div>

        {/* ----------------------------------------------------
            SECTION 2: THE QUESTION
            "What do I want to become?"
            ---------------------------------------------------- */}
        <section id="section-question" className="wig-scroll-section section-confused-scene">
          <div className="wig-confused-stage-arena">

            {/* SVG ILLUSTRATION: CONFUSED STUDENT & OVERWHELMING CHOICES (3-COLUMN STAGE) */}
            <svg viewBox="0 0 1440 640" className="confused-student-full-svg">
              {/* Subtle Horizon Floor Line */}
              <line x1="40" y1="530" x2="1400" y2="530" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" />
              <line x1="40" y1="536" x2="1400" y2="536" stroke="rgba(0,0,0,0.15)" strokeWidth="1.5" strokeDasharray="6 6" />

              {/* ====================================================
                  LEFT FLANK: THE CONFUSED STUDENT IN DILEMMA
                  (Connected neck, volumetric arms, scratch hair)
                  ==================================================== */}
              <g className="confused-student-character" transform="translate(-55, 14) scale(0.95)">
                {/* Swirling Thought Cloud above Head (Positioned cleanly to the right of the head) */}
                <g className="tangled-thoughts-cloud" style={{ transform: 'translate3d(calc(330px + var(--mx, 0) * 12px), calc(65px + var(--my, 0) * 10px), 0)' }}>
                  <path
                    d="M 40 100 
                       C 10 90 0 50 30 30 
                       C 20 0 60 -10 90 10 
                       C 120 -15 170 -5 180 25 
                       C 220 15 240 60 220 90 
                       C 245 125 210 165 170 150 
                       C 140 170 90 165 70 140 
                       C 30 155 10 125 40 100 Z"
                    fill="#ffffff"
                    stroke="#18181b"
                    strokeWidth="2.8"
                    strokeLinejoin="round"
                  />
                  {/* Tangled Maze Scribble Lines inside Cloud */}
                  <path d="M 50 70 Q 90 30 130 80 T 190 60" fill="none" stroke="rgba(0,0,0,0.35)" strokeWidth="2" strokeDasharray="4 4" />
                  <path d="M 70 110 Q 110 130 150 90 T 170 130" fill="none" stroke="rgba(0,0,0,0.35)" strokeWidth="2" strokeDasharray="4 4" />

                  {/* Question Marks inside Thought Cloud - wobbling with dilemma */}
                  <text x="65" y="70" fontFamily="'Caveat', cursive" fontSize="38" fontWeight="700" fill="#18181b" style={{ transform: 'rotate(calc(var(--mx, 0) * 10deg))', transformOrigin: '65px 70px' }}>?</text>
                  <text x="110" y="55" fontFamily="'Caveat', cursive" fontSize="52" fontWeight="700" fill="#18181b" style={{ transform: 'rotate(calc(var(--mx, 0) * -12deg))', transformOrigin: '110px 55px' }}>?</text>
                  <text x="165" y="75" fontFamily="'Caveat', cursive" fontSize="42" fontWeight="700" fill="#18181b" style={{ transform: 'rotate(calc(var(--my, 0) * 14deg))', transformOrigin: '165px 75px' }}>?</text>

                  {/* Mini Spinning Graduation Cap Doodle */}
                  <g style={{ transform: 'rotate(calc(var(--mx, 0) * 35deg))', transformOrigin: '135px 95px' }}>
                    <polygon points="110,95 135,82 160,95 135,105" fill="#ffffff" stroke="#18181b" strokeWidth="2.2" />
                    <line x1="135" y1="95" x2="120" y2="108" stroke="#18181b" strokeWidth="2" />
                    <circle cx="120" cy="110" r="2" fill="#18181b" />
                  </g>

                  {/* Mini Flight Ticket / Plane Doodle */}
                  <path d="M 85 120 L 105 110 L 95 130 Z" fill="#ffffff" stroke="#18181b" strokeWidth="2" style={{ transform: 'rotate(calc(var(--my, 0) * 20deg))', transformOrigin: '95px 120px' }} />
                </g>

                {/* Flying Paper Sheets Swirling in Air - reacting dynamically to cursor */}
                <g className="floating-paper-sheet paper-1" style={{ transform: 'translate3d(calc(85px + var(--mx, 0) * 18px), calc(200px + var(--my, 0) * 14px), 0) rotate(calc(var(--mx, 0) * 10deg - 18deg))' }}>
                  <rect width="64" height="82" rx="3" fill="#ffffff" stroke="#18181b" strokeWidth="2.4" />
                  <line x1="12" y1="20" x2="52" y2="20" stroke="#18181b" strokeWidth="2" />
                  <line x1="12" y1="32" x2="48" y2="32" stroke="rgba(0,0,0,0.3)" strokeWidth="1.8" />
                  <line x1="12" y1="44" x2="44" y2="44" stroke="rgba(0,0,0,0.3)" strokeWidth="1.8" />
                  <line x1="12" y1="56" x2="50" y2="56" stroke="rgba(0,0,0,0.3)" strokeWidth="1.8" />
                </g>

                <g className="floating-paper-sheet paper-2" style={{ transform: 'translate3d(calc(110px + var(--mx, 0) * -14px), calc(360px + var(--my, 0) * 16px), 0) rotate(calc(var(--mx, 0) * -8deg + 20deg))' }}>
                  <rect width="58" height="74" rx="3" fill="#ffffff" stroke="#18181b" strokeWidth="2.4" />
                  <line x1="10" y1="16" x2="48" y2="16" stroke="#18181b" strokeWidth="2" />
                  <line x1="10" y1="28" x2="40" y2="28" stroke="rgba(0,0,0,0.3)" strokeWidth="1.8" />
                  <line x1="10" y1="40" x2="44" y2="40" stroke="rgba(0,0,0,0.3)" strokeWidth="1.8" />
                </g>

                <g className="floating-paper-sheet paper-3" style={{ transform: 'translate3d(calc(390px + var(--mx, 0) * 20px), calc(255px + var(--my, 0) * -12px), 0) rotate(calc(var(--my, 0) * 14deg + 22deg))' }}>
                  <rect width="48" height="62" rx="3" fill="#ffffff" stroke="#18181b" strokeWidth="2.2" />
                  <line x1="8" y1="14" x2="40" y2="14" stroke="#18181b" strokeWidth="2" />
                  <line x1="8" y1="24" x2="34" y2="24" stroke="rgba(0,0,0,0.3)" strokeWidth="1.6" />
                  <line x1="8" y1="34" x2="36" y2="34" stroke="rgba(0,0,0,0.3)" strokeWidth="1.6" />
                </g>

                {/* Student Body: Torso, Hoodie, Arms, Backpack */}
                <g className="student-body-group">
                  {/* Slumped Backpack on Ground */}
                  <path d="M 120 520 C 110 460 140 430 180 440 C 210 448 215 480 200 520 Z" fill="#ffffff" stroke="#18181b" strokeWidth="2.8" />
                  <path d="M 140 450 Q 155 435 170 450" fill="none" stroke="#18181b" strokeWidth="2.4" />

                  {/* Volumetric Left Arm Scratching Head in Dilemma */}
                  <g className="student-left-arm">
                    <path
                      d="M 235 375 
                         C 190 360 158 300 178 245 
                         C 188 220 216 210 240 218 
                         L 252 238 
                         C 232 242 214 258 206 285 
                         C 198 325 218 355 258 375 Z"
                      fill="#ffffff"
                      stroke="#18181b"
                      strokeWidth="3.2"
                      strokeLinejoin="round"
                    />
                    {/* Hand reaching into curls */}
                    <path
                      d="M 232 226 
                         C 242 200 268 194 282 204 
                         C 288 212 282 225 268 232 
                         L 242 238 Z"
                      fill="#ffffff"
                      stroke="#18181b"
                      strokeWidth="2.8"
                      strokeLinejoin="round"
                    />
                    <path d="M 180 262 Q 192 266 196 256" fill="none" stroke="#18181b" strokeWidth="2.2" strokeLinecap="round" />
                  </g>

                  {/* Torso & Hoodie Main Body */}
                  <path
                    d="M 190 520 
                       C 195 440 220 380 275 355 
                       L 375 355 
                       C 425 380 445 440 450 520 Z"
                    fill="#ffffff"
                    stroke="#18181b"
                    strokeWidth="3.2"
                    strokeLinejoin="round"
                  />

                  {/* Drooped Right Arm */}
                  <g className="student-right-arm">
                    <path
                      d="M 378 372 
                         C 410 395 428 440 422 520 
                         L 380 520 
                         C 385 455 375 420 354 388 Z"
                      fill="#ffffff"
                      stroke="#18181b"
                      strokeWidth="3.2"
                      strokeLinejoin="round"
                    />
                    <ellipse cx="401" cy="518" rx="14" ry="5" fill="#ffffff" stroke="#18181b" strokeWidth="2.6" />
                  </g>

                  {/* Hoodie Collar Band & Center Zipper Seam */}
                  <path d="M 272 355 Q 325 385 378 355" fill="#ffffff" stroke="#18181b" strokeWidth="3.2" />
                  <path d="M 286 358 Q 325 376 364 358" fill="none" stroke="rgba(0,0,0,0.25)" strokeWidth="1.8" />
                  <line x1="325" y1="385" x2="325" y2="520" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" />
                </g>

                {/* Student Head, Connected Neck & Face (Perplexed Expression with Cursor Gaze Tracking) */}
                <g
                  className="student-perplexed-head"
                  style={{
                    transform: 'translate3d(calc(var(--mx, 0) * 6px), calc(var(--my, 0) * 4px), 0) rotate(calc(var(--mx, 0) * 2.2deg))',
                    transformOrigin: '320px 300px'
                  }}
                >
                  {/* Connected Neck anchoring Chin to Collar */}
                  <path
                    d="M 298 316 
                       L 298 372 
                       Q 325 382 352 372 
                       L 352 316 Z"
                    fill="#ffffff"
                    stroke="#18181b"
                    strokeWidth="2.8"
                    strokeLinejoin="round"
                  />
                  <path d="M 318 344 Q 325 350 332 344" fill="none" stroke="rgba(0,0,0,0.3)" strokeWidth="2" strokeLinecap="round" />

                  {/* Hair: Disheveled Wavy Curls (Solid Black) */}
                  <path
                    d="M 268 250 
                       C 238 245 220 205 235 175 
                       C 222 145 248 115 280 118 
                       C 294 85 338 78 368 98 
                       C 398 82 435 110 430 148 
                       C 445 180 432 220 415 238 
                       C 398 252 380 242 378 225 
                       C 360 200 332 202 314 208 
                       C 294 214 280 220 268 250 Z"
                    fill="#18181b"
                    stroke="#18181b"
                    strokeWidth="2.5"
                  />
                  {/* Stray Curly Flyaway Strands */}
                  <path d="M 240 135 Q 220 120 230 100" fill="none" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" />
                  <path d="M 370 82 Q 380 60 400 65" fill="none" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" />

                  {/* Face Outline & Skin */}
                  <path
                    d="M 270 248 
                       Q 275 310 305 324 
                       Q 325 332 348 324 
                       Q 375 300 376 248 
                       C 376 200 350 190 322 190 
                       C 295 190 270 200 270 248 Z"
                    fill="#ffffff"
                    stroke="#18181b"
                    strokeWidth="3.2"
                  />

                  {/* Left Ear */}
                  <path d="M 270 255 C 254 260 256 284 268 286" fill="#ffffff" stroke="#18181b" strokeWidth="2.8" />

                  {/* Perplexed Eyebrows */}
                  <path d="M 288 222 Q 298 210 312 216" fill="none" stroke="#18181b" strokeWidth="3.2" strokeLinecap="round" />
                  <path d="M 334 228 Q 346 235 358 226" fill="none" stroke="#18181b" strokeWidth="3.2" strokeLinecap="round" />

                  {/* Wide Bewildered Eyes Tracking Cursor */}
                  <ellipse cx="304" cy="238" rx="6.5" ry="6.5" fill="#ffffff" stroke="#18181b" strokeWidth="1.5" />
                  <g style={{ transform: 'translate3d(calc(var(--mx, 0) * 4px), calc(var(--my, 0) * 3px), 0)' }}>
                    <ellipse cx="304" cy="238" rx="3.8" ry="4.8" fill="#18181b" />
                    <circle cx="305.2" cy="236.8" r="1.2" fill="#ffffff" />
                  </g>

                  <ellipse cx="348" cy="235" rx="6.5" ry="6.5" fill="#ffffff" stroke="#18181b" strokeWidth="1.5" />
                  <g style={{ transform: 'translate3d(calc(var(--mx, 0) * 4px), calc(var(--my, 0) * 3px), 0)' }}>
                    <ellipse cx="348" cy="235" rx="3.8" ry="4.8" fill="#18181b" />
                    <circle cx="349.2" cy="233.8" r="1.2" fill="#ffffff" />
                  </g>

                  {/* Nose & Wavy Dilemma Mouth */}
                  <path d="M 326 235 L 332 255 L 326 258" fill="none" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" />
                  <path d="M 314 278 Q 325 285 334 276 Q 342 270 350 276" fill="none" stroke="#18181b" strokeWidth="3.2" strokeLinecap="round" />
                </g>
              </g>

              {/* ====================================================
                  CENTER BOTTOM ANCHOR: STUDY DESK & SPINNING COMPASS
                  (Anchored at bottom center under the question)
                  ==================================================== */}
              <g className="center-desk-anchor" transform="translate(620, 440)">
                <line x1="0" y1="90" x2="200" y2="90" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
                <line x1="30" y1="90" x2="30" y2="105" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" />
                <line x1="170" y1="90" x2="170" y2="105" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" />

                {/* Open Notebook on Desk */}
                <polygon points="50,88 95,78 140,88 95,94" fill="#ffffff" stroke="#18181b" strokeWidth="2.4" />
                <line x1="95" y1="78" x2="95" y2="94" stroke="#18181b" strokeWidth="2" />

                {/* Spinning Compass Doodle (360° Cursor Tracking) */}
                <g className="interactive-desk-compass" ref={deskCompassRef}>
                  <circle cx="100" cy="48" r="22" fill="#ffffff" stroke="#18181b" strokeWidth="2.6" />
                  <circle cx="100" cy="48" r="2" fill="#18181b" />
                  <g
                    ref={deskNeedleRef}
                    style={{
                      transformOrigin: '100px 48px'
                    }}
                  >
                    <polygon points="100,32 104,48 100,44 96,48" fill="#18181b" />
                    <polygon points="100,64 104,48 100,52 96,48" fill="#ffffff" stroke="#18181b" strokeWidth="1.5" />
                  </g>
                  <text x="100" y="24" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="10" fontWeight="800" fill="#18181b">N</text>
                </g>
              </g>

              {/* ====================================================
                  RIGHT FLANK: OVERWHELMING CHOICES & CONTRADICTIONS
                  (Signpost raised high, laptop & books on floor - ZERO OVERLAP)
                  ==================================================== */}
              <g className="choices-chaos-group" transform="translate(1030, 20)">
                {/* Wooden Direction Signpost */}
                <g className="contradictory-signpost" transform="translate(180, 70)">
                  <rect x="55" y="0" width="14" height="440" fill="#ffffff" stroke="#18181b" strokeWidth="3" />

                  {/* Arrow 1: STEM & AI */}
                  <g style={{ transform: 'translate3d(55px, 24px, 0) rotate(calc(var(--mx, 0) * 3.5deg - 5deg))' }}>
                    <polygon points="0,0 160,0 185,18 160,36 0,36" fill="#ffffff" stroke="#18181b" strokeWidth="2.8" />
                    <text x="80" y="24" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="13" fontWeight="800" fill="#18181b">STEM & AI →</text>
                  </g>

                  {/* Arrow 2: STUDY ABROAD */}
                  <g style={{ transform: 'translate3d(-110px, 78px, 0) rotate(calc(var(--mx, 0) * -3deg + 3deg))' }}>
                    <polygon points="25,0 155,0 155,36 25,36 0,18" fill="#ffffff" stroke="#18181b" strokeWidth="2.8" />
                    <text x="88" y="24" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="12" fontWeight="800" fill="#18181b">← STUDY ABROAD</text>
                  </g>

                  {/* Arrow 3: MANAGEMENT */}
                  <g style={{ transform: 'translate3d(55px, 134px, 0) rotate(calc(var(--mx, 0) * 3deg + 2deg))' }}>
                    <polygon points="0,0 170,0 195,18 170,36 0,36" fill="#ffffff" stroke="#18181b" strokeWidth="2.8" />
                    <text x="85" y="24" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="12" fontWeight="800" fill="#18181b">MANAGEMENT →</text>
                  </g>

                  {/* Arrow 4: DESIGN & LAW (Ends at y=226, well clear of laptop below) */}
                  <g style={{ transform: 'translate3d(-100px, 190px, 0) rotate(calc(var(--mx, 0) * -2.5deg - 4deg))' }}>
                    <polygon points="25,0 150,0 150,36 25,36 0,18" fill="#ffffff" stroke="#18181b" strokeWidth="2.8" />
                    <text x="85" y="24" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="12" fontWeight="800" fill="#18181b">← DESIGN & LAW</text>
                  </g>
                </g>

                {/* Stack of Heavy Books on Ground beside Laptop */}
                <g className="heavy-books-stack" style={{ transform: 'translate3d(30px, 445px, 0) rotate(calc(var(--mx, 0) * 1.5deg))' }}>
                  <rect x="0" y="32" width="60" height="18" rx="2" fill="#ffffff" stroke="#18181b" strokeWidth="2.2" />
                  <rect x="4" y="14" width="54" height="18" rx="2" fill="#ffffff" stroke="#18181b" strokeWidth="2.2" />
                  <rect x="8" y="-4" width="48" height="18" rx="2" fill="#ffffff" stroke="#18181b" strokeWidth="2.2" />
                  <text x="30" y="8" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="8" fontWeight="800" fill="#18181b">IELTS</text>
                  <text x="31" y="26" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="8" fontWeight="800" fill="#18181b">GRE</text>
                </g>

                {/* Smoking Laptop with "54 TABS" (Positioned on ground, steam cleanly below Arrow 4) */}
                <g className="smoking-laptop-doodle" transform="translate(100, 405)">
                  <line x1="0" y1="100" x2="160" y2="100" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
                  <polygon points="25,98 125,98 140,105 10,105" fill="#ffffff" stroke="#18181b" strokeWidth="2.6" />
                  <polygon points="25,98 45,35 115,35 125,98" fill="#ffffff" stroke="#18181b" strokeWidth="2.6" />
                  <line x1="48" y1="45" x2="112" y2="45" stroke="#18181b" strokeWidth="2" />
                  <line x1="52" y1="55" x2="95" y2="55" stroke="rgba(0,0,0,0.3)" strokeWidth="1.8" />
                  <line x1="52" y1="65" x2="105" y2="65" stroke="rgba(0,0,0,0.3)" strokeWidth="1.8" />

                  {/* Billowing Steam & "54 TABS" Badge drifting with cursor */}
                  <g className="laptop-smoke-billows" style={{ transform: 'skewX(calc(var(--mx, 0) * 8deg)) translate3d(calc(var(--mx, 0) * 5px), 0, 0)' }}>
                    <path d="M 80 30 C 72 15 88 2 76 -14 C 68 -26 80 -38 72 -50" fill="none" stroke="#18181b" strokeWidth="2.4" strokeLinecap="round" />
                    <path d="M 98 28 C 106 12 94 -4 106 -18" fill="none" stroke="rgba(0,0,0,0.4)" strokeWidth="2" strokeLinecap="round" />
                    <g style={{ transform: 'translate3d(calc(86px + var(--mx, 0) * 3px), calc(-38px + var(--my, 0) * 2px), 0)' }}>
                      <rect width="66" height="22" rx="11" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
                      <text x="33" y="15" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="9.5" fontWeight="800" fill="#18181b">54 TABS</text>
                    </g>
                  </g>
                </g>
              </g>
            </svg>

            {/* ====================================================
                CENTERSTAGE QUESTION OVERLAY WITH SCATTERED DOODLES
                "What do I want to become?"
                ==================================================== */}
            <div className="confused-center-question-overlay">
              {/* Authentic Hand-Drawn Doodles Framing the Text - Living Cursor Reactions */}
              <div className="confused-doodles-frame">
                {/* Top-Left: Twinkle Star above text */}
                <div
                  className="cdoodle cdoodle-tl-star"
                  onClick={() => sfx.playSparkle()}
                  style={{ transform: 'translate3d(calc(var(--mx, 0) * -10px), calc(var(--my, 0) * -16px), 0) rotate(calc(var(--mx, 0) * 35deg))' }}
                  title="Click to interact"
                >
                  <DoodleStar size={18} />
                </div>

                {/* Top-Right: Hand-Drawn Dilemma Question Mark & Star */}
                <div
                  className="cdoodle cdoodle-tr-q"
                  onClick={() => sfx.playPop()}
                  style={{ transform: 'translate3d(calc(var(--mx, 0) * 18px), calc(var(--my, 0) * -14px), 0) rotate(calc(var(--mx, 0) * 15deg + 15deg))' }}
                  title="Click to interact"
                >
                  <span className="ink-question-doodle">?</span>
                </div>
                <div
                  className="cdoodle cdoodle-tr-star"
                  onClick={() => sfx.playSparkle()}
                  style={{ transform: 'translate3d(calc(var(--mx, 0) * 14px), calc(var(--my, 0) * 18px), 0) rotate(calc(var(--my, 0) * -30deg))' }}
                  title="Click to interact"
                >
                  <DoodleStar size={20} />
                </div>

                {/* Bottom Accents: Sparkle Stars & Mini Question Mark */}
                <div
                  className="cdoodle cdoodle-bl-star"
                  onClick={() => sfx.playSparkle()}
                  style={{ transform: 'translate3d(calc(var(--mx, 0) * -12px), calc(var(--my, 0) * 14px), 0) rotate(calc(var(--mx, 0) * 25deg))' }}
                  title="Click to interact"
                >
                  <DoodleStar size={16} />
                </div>
                <div
                  className="cdoodle cdoodle-br-star"
                  onClick={() => sfx.playSparkle()}
                  style={{ transform: 'translate3d(calc(var(--mx, 0) * 16px), calc(var(--my, 0) * 12px), 0) rotate(calc(var(--my, 0) * 25deg))' }}
                  title="Click to interact"
                >
                  <DoodleStar size={16} />
                </div>
                <div
                  className="cdoodle cdoodle-bottom-q"
                  onClick={() => sfx.playPop()}
                  style={{ transform: 'translate3d(calc(var(--mx, 0) * 10px), calc(var(--my, 0) * 16px), 0) rotate(calc(var(--mx, 0) * -12deg - 10deg))' }}
                  title="Click to interact"
                >
                  <span className="ink-question-doodle-sm">?</span>
                </div>
              </div>

              {/* The Central Question Content */}
              <h2 className="confused-main-question">
                What do I want to become?
              </h2>
              <div className="plot-exchange" data-plot-index="0" aria-label="Student and NPathways discussion">
                <div className="plot-turn turn-student">
                  <span className="plot-voice-name">Student</span>
                  <p className="plot-voice-line">&ldquo;Everyone else seems to have it figured out. How do I even pick one path?&rdquo;</p>
                </div>
                <span className="plot-thread" aria-hidden="true" />
                <div className="plot-turn turn-mentor">
                  <span className="plot-voice-name">NPathways</span>
                  <p className="plot-voice-line">&ldquo;You don&apos;t need to solve the next ten years today. You just need a clearer place to start.&rdquo;</p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ====================================================
            CONFUSION VORTEX: CINEMATIC DARK 3-LINE MARQUEE TRANSITION
            "Confusion, Study abroad, visa, Best University, Scholarship, funding"
            Black background fades in from bottom of Section 2,
            3-line marquee moves in opposing directions strictly on scroll,
            and fades back out to white unveiling Section 3: The Guide.
            ==================================================== */}
        <section className="confusion-vortex-section" ref={marqueeRef}>
          {/* Ambient Inverted Stars & Doodles floating in dark void */}
          <div className="vortex-ambient-doodles" aria-hidden="true">
            <div className="vortex-doodle vd-star-1"><DoodleStar size={24} /></div>
            <div className="vortex-doodle vd-star-2"><DoodleStar size={18} /></div>
            <div className="vortex-doodle vd-compass"><DoodleCompassRose size={68} /></div>
            <div className="vortex-doodle vd-q"><DoodleQuestion size={58} opacity={0.2} /></div>
          </div>

          <div className="vortex-inner-container">
            {/* 3-Line Kinetic Marquee Rows moving in opposing directions only when scrolling */}
            <div className="vortex-marquee-arena">
              {/* Line 1: Moves Left */}
              <div className="vortex-marquee-row row-1">
                <div className="vortex-marquee-track">
                  <span>CAREER DISCOVERY</span>
                  <span className="dot">✦</span>
                  <span>CLARITY COMPASS</span>
                  <span className="dot">✦</span>
                  <span>VISA SERVICES</span>
                  <span className="dot">✦</span>
                  <span>SOP &amp; LOR</span>
                  <span className="dot">✦</span>
                  <span>SCHOLARSHIPS</span>
                  <span className="dot">✦</span>
                  <span>TEST PREP</span>
                  <span className="dot">✦</span>
                  <span>CAREER DISCOVERY</span>
                  <span className="dot">✦</span>
                  <span>CLARITY COMPASS</span>
                  <span className="dot">✦</span>
                  <span>VISA SERVICES</span>
                  <span className="dot">✦</span>
                  <span>SOP &amp; LOR</span>
                  <span className="dot">✦</span>
                  <span>SCHOLARSHIPS</span>
                  <span className="dot">✦</span>
                  <span>TEST PREP</span>
                  <span className="dot">✦</span>
                  <span>CAREER DISCOVERY</span>
                  <span className="dot">✦</span>
                  <span>CLARITY COMPASS</span>
                  <span className="dot">✦</span>
                  <span>VISA SERVICES</span>
                  <span className="dot">✦</span>
                  <span>SOP &amp; LOR</span>
                  <span className="dot">✦</span>
                  <span>SCHOLARSHIPS</span>
                  <span className="dot">✦</span>
                  <span>TEST PREP</span>
                  <span className="dot">✦</span>
                </div>
              </div>

              {/* Line 2: Moves Right (Outlined / High Contrast Accent) */}
              <div className="vortex-marquee-row row-2">
                <div className="vortex-marquee-track">
                  <span className="outline-txt">IVY LEAGUE</span>
                  <span className="dot">✦</span>
                  <span>GERMANY &amp; ITALY</span>
                  <span className="dot">✦</span>
                  <span className="outline-txt">IELTS · GRE · SAT</span>
                  <span className="dot">✦</span>
                  <span>EDUCATION LOANS</span>
                  <span className="dot">✦</span>
                  <span className="outline-txt">GERMAN &amp; FRENCH</span>
                  <span className="dot">✦</span>
                  <span>MBBS ABROAD</span>
                  <span className="dot">✦</span>
                  <span className="outline-txt">IVY LEAGUE</span>
                  <span className="dot">✦</span>
                  <span>GERMANY &amp; ITALY</span>
                  <span className="dot">✦</span>
                  <span className="outline-txt">IELTS · GRE · SAT</span>
                  <span className="dot">✦</span>
                  <span>EDUCATION LOANS</span>
                  <span className="dot">✦</span>
                  <span className="outline-txt">GERMAN &amp; FRENCH</span>
                  <span className="dot">✦</span>
                  <span>MBBS ABROAD</span>
                  <span className="dot">✦</span>
                  <span className="outline-txt">IVY LEAGUE</span>
                  <span className="dot">✦</span>
                  <span>GERMANY &amp; ITALY</span>
                  <span className="dot">✦</span>
                  <span className="outline-txt">IELTS · GRE · SAT</span>
                  <span className="dot">✦</span>
                  <span>EDUCATION LOANS</span>
                  <span className="dot">✦</span>
                  <span className="outline-txt">GERMAN &amp; FRENCH</span>
                  <span className="dot">✦</span>
                  <span>MBBS ABROAD</span>
                  <span className="dot">✦</span>
                </div>
              </div>

              {/* Line 3: Moves Left */}
              <div className="vortex-marquee-row row-3">
                <div className="vortex-marquee-track">
                  <span>CAREER MAPPING</span>
                  <span className="dot">✦</span>
                  <span>HOUSING &amp; TICKETING</span>
                  <span className="dot">✦</span>
                  <span>JAPAN PACKAGES</span>
                  <span className="dot">✦</span>
                  <span>REFUSAL SUPPORT</span>
                  <span className="dot">✦</span>
                  <span>STUDY ABROAD</span>
                  <span className="dot">✦</span>
                  <span>CLARITY COMPASS</span>
                  <span className="dot">✦</span>
                  <span>CAREER MAPPING</span>
                  <span className="dot">✦</span>
                  <span>HOUSING &amp; TICKETING</span>
                  <span className="dot">✦</span>
                  <span>JAPAN PACKAGES</span>
                  <span className="dot">✦</span>
                  <span>REFUSAL SUPPORT</span>
                  <span className="dot">✦</span>
                  <span>STUDY ABROAD</span>
                  <span className="dot">✦</span>
                  <span>CLARITY COMPASS</span>
                  <span className="dot">✦</span>
                  <span>CAREER MAPPING</span>
                  <span className="dot">✦</span>
                  <span>HOUSING &amp; TICKETING</span>
                  <span className="dot">✦</span>
                  <span>JAPAN PACKAGES</span>
                  <span className="dot">✦</span>
                  <span>REFUSAL SUPPORT</span>
                  <span className="dot">✦</span>
                  <span>STUDY ABROAD</span>
                  <span className="dot">✦</span>
                  <span>CLARITY COMPASS</span>
                  <span className="dot">✦</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ----------------------------------------------------
            SECTION 3: THE GUIDE & THE WORLD OF POSSIBILITY
            "Where the student meets the NPathways Counsellor"
            ---------------------------------------------------- */}
        <section id="section-mentor" className="wig-scroll-section section-mentor-scene">
          <div className="mentor-stage-arena">

            {/* Narrative Header: The Guide & Supporting Text */}
            <div className="mentor-narrative-header">
              <h2 className="mentor-main-title">
                The Guide
              </h2>
              <p className="mentor-main-subtitle">
                You don't have to navigate alone. When clarity replaces confusion, a universe of possibilities opens up.
              </p>
              <div className="plot-exchange" data-plot-index="1" aria-label="Student and NPathways discussion">
                <div className="plot-turn turn-student">
                  <span className="plot-voice-name">Student</span>
                  <p className="plot-voice-line">&ldquo;Wait—there are actually paths that fit what I&apos;m good at?&rdquo;</p>
                </div>
                <span className="plot-thread" aria-hidden="true" />
                <div className="plot-turn turn-mentor">
                  <span className="plot-voice-name">NPathways</span>
                  <p className="plot-voice-line">&ldquo;Plenty of them. Let&apos;s map out what&apos;s out there for you.&rdquo;</p>
                </div>
              </div>
            </div>

            {/* SVG SCENE: STUDENT MEETS COUNSELLOR & THE UNIVERSE OF POSSIBILITIES UNROLLS */}
            <svg viewBox="0 0 1440 680" className="mentor-full-svg">
              {/* Floor Horizon Line */}
              <line x1="40" y1="560" x2="1400" y2="560" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" />
              <line x1="40" y1="566" x2="1400" y2="566" stroke="rgba(0,0,0,0.15)" strokeWidth="1.5" strokeDasharray="6 6" />

              {/* ====================================================
                  LEFT: THE STUDENT (CONFIDENT, OPTIMISTIC, RELIEVED)
                  ==================================================== */}
              <g className="mentor-scene-student" transform="translate(60, 45) scale(0.96)">
                {/* Slumped backpack now standing upright beside student */}
                <path d="M 110 560 C 105 500 135 470 170 480 C 195 488 200 520 185 560 Z" fill="#ffffff" stroke="#18181b" strokeWidth="2.8" />
                <path d="M 130 490 Q 145 475 160 490" fill="none" stroke="#18181b" strokeWidth="2.4" />

                {/* Student Torso: Upright and Confident */}
                <path
                  d="M 180 560 
                     C 185 480 205 420 260 395 
                     L 350 395 
                     C 405 420 425 480 430 560 Z"
                  fill="#ffffff"
                  stroke="#18181b"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />

                {/* Left Arm: Holding notebook/portfolio close to chest */}
                <g className="student-left-arm">
                  <path
                    d="M 220 415 
                       C 180 440 170 490 200 515 
                       L 260 480 
                       C 240 450 240 430 250 415 Z"
                    fill="#ffffff"
                    stroke="#18181b"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  {/* Notebook in arm */}
                  <polygon points="190,440 230,420 260,470 220,490" fill="#ffffff" stroke="#18181b" strokeWidth="2.4" />
                  <line x1="225" y1="422" x2="255" y2="472" stroke="#18181b" strokeWidth="2" />
                </g>

                {/* Right Arm: Open hand gesturing toward the blueprint */}
                <g className="student-right-arm">
                  <path
                    d="M 370 415 
                       C 400 440 425 465 470 450 
                       L 485 435 
                       C 440 430 410 415 390 415 Z"
                    fill="#ffffff"
                    stroke="#18181b"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  {/* Open receiving hand */}
                  <ellipse cx="485" cy="435" rx="8" ry="5" fill="#ffffff" stroke="#18181b" strokeWidth="2.4" />
                </g>

                {/* Hoodie Collar Band & Center Zipper */}
                <path d="M 255 395 Q 305 420 355 395" fill="#ffffff" stroke="#18181b" strokeWidth="3" />
                <line x1="305" y1="420" x2="305" y2="560" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" />

                {/* Student Head (Looking toward the counsellor, tracking mouse) */}
                <g
                  className="student-happy-head"
                  style={{
                    transform: 'translate3d(calc(var(--mx, 0) * 5px), calc(var(--my, 0) * 3px), 0) rotate(calc(var(--mx, 0) * 2deg))',
                    transformOrigin: '305px 330px'
                  }}
                >
                  {/* Neck */}
                  <path d="M 285 355 L 285 400 Q 305 410 325 400 L 325 355 Z" fill="#ffffff" stroke="#18181b" strokeWidth="2.8" />

                  {/* Disheveled Wavy Curls */}
                  <path
                    d="M 250 290 
                       C 220 285 205 245 220 215 
                       C 208 185 234 155 266 158 
                       C 280 125 324 118 354 138 
                       C 384 122 421 150 416 188 
                       C 431 220 418 260 401 278 
                       C 384 292 366 282 364 265 
                       C 346 240 318 242 300 248 
                       C 280 254 266 260 250 290 Z"
                    fill="#18181b"
                    stroke="#18181b"
                    strokeWidth="2.5"
                  />

                  {/* Face Outline */}
                  <path
                    d="M 255 288 
                       Q 260 350 290 364 
                       Q 310 372 333 364 
                       Q 360 340 361 288 
                       C 361 240 335 230 307 230 
                       C 280 230 255 240 255 288 Z"
                    fill="#ffffff"
                    stroke="#18181b"
                    strokeWidth="3"
                  />

                  {/* Happy/Relieved Eyebrows */}
                  <path d="M 275 264 Q 288 255 300 262" fill="none" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
                  <path d="M 318 262 Q 330 255 342 264" fill="none" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />

                  {/* Attentive Eyes Looking Right toward Counsellor */}
                  <ellipse cx="290" cy="278" rx="6.5" ry="6.5" fill="#ffffff" stroke="#18181b" strokeWidth="1.5" />
                  <g style={{ transform: 'translate3d(calc(var(--mx, 0) * 3px), calc(var(--my, 0) * 2px), 0)' }}>
                    <ellipse cx="292" cy="278" rx="3.8" ry="4.5" fill="#18181b" />
                    <circle cx="293" cy="277" r="1.2" fill="#ffffff" />
                  </g>

                  <ellipse cx="332" cy="278" rx="6.5" ry="6.5" fill="#ffffff" stroke="#18181b" strokeWidth="1.5" />
                  <g style={{ transform: 'translate3d(calc(var(--mx, 0) * 3px), calc(var(--my, 0) * 2px), 0)' }}>
                    <ellipse cx="334" cy="278" rx="3.8" ry="4.5" fill="#18181b" />
                    <circle cx="335" cy="277" r="1.2" fill="#ffffff" />
                  </g>

                  {/* Reassured Smile */}
                  <path d="M 310 284 L 314 298 L 309 301" fill="none" stroke="#18181b" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M 295 320 Q 312 334 330 320" fill="none" stroke="#18181b" strokeWidth="3.2" strokeLinecap="round" />
                </g>
              </g>

              {/* ====================================================
                  CENTER: THE UNROLLED WORLD OF POSSIBILITIES (BRIDGE)
                  ==================================================== */}
              <g className="mentor-possibilities-center" transform="translate(480, 80)">
                {/* ====================================================
                    1. COLLABORATION STUDY DESK (GROUNDED SOLIDLY ON FLOOR y=480)
                    ==================================================== */}
                <g className="possibility-collab-table">
                  {/* Subtle Table Shadow on Ground Line */}
                  <ellipse cx="240" cy="480" rx="195" ry="5.5" fill="rgba(0,0,0,0.08)" />

                  {/* Back Legs (Receded with perspective shadow) */}
                  <line x1="52" y1="416" x2="46" y2="480" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" />
                  <line x1="428" y1="416" x2="434" y2="480" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" />

                  {/* Under-table Support Cross-Stretcher */}
                  <line x1="50" y1="458" x2="430" y2="458" stroke="#18181b" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="6 4" opacity="0.45" />

                  {/* Front Legs (Solid, tapered, sitting firmly on floor) */}
                  <path d="M 68 418 L 62 480 L 76 480 L 80 418 Z" fill="#ffffff" stroke="#18181b" strokeWidth="3" strokeLinejoin="round" />
                  <path d="M 400 418 L 404 480 L 418 480 L 412 418 Z" fill="#ffffff" stroke="#18181b" strokeWidth="3" strokeLinejoin="round" />

                  {/* Front Apron / Desk Fascia */}
                  <rect x="42" y="400" width="396" height="20" rx="3" fill="#ffffff" stroke="#18181b" strokeWidth="3.2" />
                  {/* Subtle Drawer Dividers & Vintage Pulls */}
                  <line x1="240" y1="400" x2="240" y2="420" stroke="#18181b" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
                  <ellipse cx="140" cy="410" rx="6" ry="2.5" fill="#18181b" />
                  <ellipse cx="340" cy="410" rx="6" ry="2.5" fill="#18181b" />

                  {/* Table Top (Solid Wooden Bevel Surface in Perspective) */}
                  <polygon points="24,380 456,380 438,400 42,400" fill="#ffffff" stroke="#18181b" strokeWidth="3.2" strokeLinejoin="round" />

                  {/* Unrolled Roadmap Scroll / Blueprint on Desk */}
                  <g className="tabletop-blueprint" transform="translate(18, 0)">
                    {/* Parchment Base */}
                    <polygon points="70,383 374,383 388,397 84,397" fill="#fafafa" stroke="#18181b" strokeWidth="2.4" />
                    {/* Left & Right Curled Scroll Ends */}
                    <path d="M 70 383 C 58 383 54 374 64 368 C 74 362 80 372 70 383 Z" fill="#ffffff" stroke="#18181b" strokeWidth="2.2" />
                    <path d="M 374 383 C 386 383 390 374 380 368 C 370 362 364 372 374 383 Z" fill="#ffffff" stroke="#18181b" strokeWidth="2.2" />

                    {/* Milestone Pathway Trail on Blueprint */}
                    <path d="M 102 389 Q 170 385 228 389 T 346 388" fill="none" stroke="#18181b" strokeWidth="2" strokeDasharray="4 3" />
                    <circle cx="118" cy="389" r="3" fill="#18181b" />
                    <circle cx="192" cy="387" r="3" fill="#18181b" />
                    <circle cx="268" cy="389" r="3" fill="#18181b" />
                    <circle cx="334" cy="388" r="4.5" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
                    {/* Milestone Destination Flag */}
                    <path d="M 334 384 L 334 373 L 344 377 L 334 381" fill="#18181b" stroke="#18181b" strokeWidth="1.2" />
                  </g>

                  {/* Steaming Coffee Mug (Counselor's Side) */}
                  <g className="table-coffee-mug" transform="translate(382, 362)">
                    <rect x="0" y="8" width="18" height="17" rx="3" fill="#ffffff" stroke="#18181b" strokeWidth="2.2" />
                    <path d="M 18 12 Q 25 16 18 21" fill="none" stroke="#18181b" strokeWidth="2" />
                    <path d="M 6 4 C 8 -1 4 -6 7 -11" fill="none" stroke="#18181b" strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />
                    <path d="M 12 5 C 15 1 11 -4 14 -8" fill="none" stroke="#18181b" strokeWidth="1.4" strokeLinecap="round" opacity="0.4" />
                  </g>

                  {/* Pen Stand with Pencils (Student's Side) */}
                  <g className="table-pen-holder" transform="translate(68, 364)">
                    <rect x="2" y="8" width="16" height="17" rx="2" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
                    <line x1="6" y1="8" x2="2" y2="-4" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
                    <line x1="12" y1="8" x2="16" y2="-6" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
                    <line x1="9" y1="8" x2="8" y2="-8" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
                  </g>
                </g>

                {/* ====================================================
                    2. THE WORLD: MAJESTIC HOLOGRAPHIC POSSIBILITIES GLOBE
                    ==================================================== */}
                <g
                  className="floating-possibility-globe"
                  style={{
                    transform: 'translate3d(calc(240px + var(--mx, 0) * 12px), calc(205px + var(--my, 0) * 10px), 0)'
                  }}
                >
                  {/* Subtle Spherical Aura */}
                  <circle cx="0" cy="0" r="76" fill="none" stroke="#18181b" strokeWidth="1.2" strokeDasharray="3 4" opacity="0.3" />

                  {/* Main Globe Sphere */}
                  <circle cx="0" cy="0" r="70" fill="#ffffff" stroke="#18181b" strokeWidth="3.2" />

                  {/* 3D Meridians & Latitude Parallels */}
                  {/* Equator */}
                  <line x1="-70" y1="0" x2="70" y2="0" stroke="#18181b" strokeWidth="2.4" strokeLinecap="round" />
                  {/* Tropic of Cancer (North) */}
                  <ellipse cx="0" cy="-28" rx="64" ry="15" fill="none" stroke="#18181b" strokeWidth="1.8" strokeDasharray="5 4" opacity="0.55" />
                  {/* Tropic of Capricorn (South) */}
                  <ellipse cx="0" cy="28" rx="64" ry="15" fill="none" stroke="#18181b" strokeWidth="1.8" strokeDasharray="5 4" opacity="0.55" />
                  {/* Prime Meridian */}
                  <ellipse cx="0" cy="0" rx="32" ry="70" fill="none" stroke="#18181b" strokeWidth="2.2" />
                  {/* Oblique Outer Meridian */}
                  <ellipse cx="0" cy="0" rx="55" ry="70" fill="none" stroke="#18181b" strokeWidth="1.6" strokeDasharray="6 4" opacity="0.65" />

                  {/* Hand-Drawn Stylized Continents */}
                  {/* North America */}
                  <path
                    d="M -46 -26 
                       C -36 -44 -20 -38 -15 -28 
                       C -10 -20 -16 -10 -26 -6 
                       C -35 -2 -42 -10 -46 -26 Z"
                    fill="#18181b"
                    fillOpacity="0.09"
                    stroke="#18181b"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  {/* South America */}
                  <path
                    d="M -22 6 
                       C -14 6 -10 18 -16 40 
                       C -22 46 -30 34 -28 18 
                       C -26 10 -24 6 -22 6 Z"
                    fill="#18181b"
                    fillOpacity="0.09"
                    stroke="#18181b"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  {/* Europe & British Isles */}
                  <path
                    d="M -4 -38 
                       C 6 -44 18 -34 14 -22 
                       C 6 -18 -2 -26 -4 -38 Z"
                    fill="#18181b"
                    fillOpacity="0.09"
                    stroke="#18181b"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  <circle cx="-10" cy="-34" r="2.5" fill="#18181b" />
                  {/* Africa */}
                  <path
                    d="M -6 -14 
                       C 16 -16 22 -2 20 18 
                       C 16 38 4 42 0 28 
                       C -4 18 -10 8 -6 -14 Z"
                    fill="#18181b"
                    fillOpacity="0.09"
                    stroke="#18181b"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  {/* Asia */}
                  <path
                    d="M 18 -38 
                       C 38 -42 56 -20 52 -4 
                       C 44 8 26 4 20 -14 Z"
                    fill="#18181b"
                    fillOpacity="0.09"
                    stroke="#18181b"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  <circle cx="56" cy="-14" r="3" fill="#18181b" />
                  {/* Australia & Oceania */}
                  <path
                    d="M 32 20 
                       C 46 18 52 30 44 40 
                       C 34 42 28 32 32 20 Z"
                    fill="#18181b"
                    fillOpacity="0.09"
                    stroke="#18181b"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />

                  {/* Orbital Flight Ring 1 (Tilted West-East) */}
                  <ellipse cx="0" cy="0" rx="106" ry="36" fill="none" stroke="#18181b" strokeWidth="2.4" strokeDasharray="7 5" transform="rotate(-24)" />
                  {/* Supersonic Paper Plane Orbiting the World */}
                  <g transform="translate(86, -32) rotate(22)">
                    <polygon points="16,0 0,9 6,0 0,-9" fill="#18181b" />
                  </g>

                  {/* Orbital Flight Ring 2 (Crossing Angle) */}
                  <ellipse cx="0" cy="0" rx="98" ry="32" fill="none" stroke="#18181b" strokeWidth="1.4" strokeDasharray="4 4" opacity="0.4" transform="rotate(32)" />
                  <circle cx="-74" cy="38" r="3" fill="#18181b" />
                  <circle cx="70" cy="-36" r="2.5" fill="#18181b" />
                </g>

                {/* ====================================================
                    3. CONSTELLATION DESTINATION BADGES & GUIDES
                    ==================================================== */}
                {/* 1. Oxford & Cambridge (Top-Left) */}
                <g
                  className="constellation-badge badge-oxford"
                  style={{ transform: 'translate3d(calc(25px + var(--mx, 0) * -14px), calc(60px + var(--my, 0) * -10px), 0) rotate(-4deg)' }}
                >
                  <rect x="2" y="2" width="168" height="34" rx="17" fill="#18181b" opacity="0.08" />
                  <rect x="0" y="0" width="168" height="34" rx="17" fill="#ffffff" stroke="#18181b" strokeWidth="2.4" />
                  <text x="84" y="22" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="10.5" fontWeight="800" fill="#18181b">OXFORD & CAMBRIDGE</text>
                  <path d="M 140 34 Q 175 90 215 155" fill="none" stroke="#18181b" strokeWidth="1.6" strokeDasharray="4 4" opacity="0.4" />
                </g>

                {/* 2. MIT & Stanford (Top-Right) */}
                <g
                  className="constellation-badge badge-mit"
                  style={{ transform: 'translate3d(calc(295px + var(--mx, 0) * 16px), calc(48px + var(--my, 0) * -12px), 0) rotate(4deg)' }}
                >
                  <rect x="2" y="2" width="155" height="34" rx="17" fill="#18181b" opacity="0.08" />
                  <rect x="0" y="0" width="155" height="34" rx="17" fill="#ffffff" stroke="#18181b" strokeWidth="2.4" />
                  <text x="77" y="22" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="10.5" fontWeight="800" fill="#18181b">MIT & STANFORD</text>
                  <path d="M 25 34 Q -10 90 -35 150" fill="none" stroke="#18181b" strokeWidth="1.6" strokeDasharray="4 4" opacity="0.4" />
                </g>

                {/* 3. Global Career Horizons (Bottom-Left) */}
                <g
                  className="constellation-badge badge-careers"
                  style={{ transform: 'translate3d(calc(-15px + var(--mx, 0) * 12px), calc(240px + var(--my, 0) * 14px), 0) rotate(3deg)' }}
                >
                  <rect x="2" y="2" width="175" height="32" rx="16" fill="#18181b" opacity="0.08" />
                  <rect x="0" y="0" width="175" height="32" rx="16" fill="#ffffff" stroke="#18181b" strokeWidth="2.2" />
                  <text x="87" y="21" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="10" fontWeight="800" fill="#18181b">FUTURE-PROOF CAREERS</text>
                </g>

                {/* 4. Singapore & Sydney (Bottom-Right) */}
                <g
                  className="constellation-badge badge-asia-pac"
                  style={{ transform: 'translate3d(calc(325px + var(--mx, 0) * -16px), calc(230px + var(--my, 0) * 12px), 0) rotate(-3deg)' }}
                >
                  <rect x="2" y="2" width="165" height="32" rx="16" fill="#18181b" opacity="0.08" />
                  <rect x="0" y="0" width="165" height="32" rx="16" fill="#ffffff" stroke="#18181b" strokeWidth="2.2" />
                  <text x="82" y="21" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="10" fontWeight="800" fill="#18181b">SINGAPORE & SYDNEY</text>
                </g>

                {/* ====================================================
                    4. FLOATING STARS, SPARKLES & SOARING PAPER PLANE
                    ==================================================== */}
                <g className="possibility-stars">
                  <path d="M 50 35 Q 50 45 40 45 Q 50 45 50 55 Q 50 45 60 45 Q 50 45 50 35 Z" fill="#18181b" />
                  <path d="M 430 45 Q 430 55 420 55 Q 430 55 430 65 Q 430 55 440 55 Q 430 55 430 45 Z" fill="#18181b" />
                  <path d="M 240 25 Q 240 38 228 38 Q 240 38 240 51 Q 240 38 252 38 Q 240 38 240 25 Z" fill="#18181b" />
                  
                  {/* Soaring Inspiration Paper Plane */}
                  <g style={{ transform: 'translate3d(calc(235px + var(--mx, 0) * 20px), calc(20px + var(--my, 0) * -15px), 0) rotate(calc(var(--mx, 0) * 15deg - 12deg))' }}>
                    <polygon points="30,0 0,16 12,24" fill="#ffffff" stroke="#18181b" strokeWidth="2.2" />
                    <line x1="30" y1="0" x2="12" y2="24" stroke="#18181b" strokeWidth="2" />
                  </g>
                </g>
              </g>

              {/* ====================================================
                  RIGHT: THE NPATHWAYS COUNSELLOR (WARM, EXPERT, GUIDING)
                  ==================================================== */}
              <g className="mentor-scene-counsellor" transform="translate(960, 40) scale(0.96)">
                {/* Back Hair Silhouette with Top Bun */}
                <g
                  className="counsellor-hair-group"
                  style={{
                    transform: 'translate3d(calc(var(--mx, 0) * 4px), calc(var(--my, 0) * 3px), 0) rotate(calc(var(--mx, 0) * -1.5deg))',
                    transformOrigin: '215px 290px'
                  }}
                >
                  <path
                    d="M 150 200 
                       C 138 140 180 110 230 110 
                       C 260 110 285 130 280 180 
                       C 310 200 328 235 315 270 
                       C 338 300 342 340 322 375 
                       C 345 410 335 445 310 460 
                       L 120 460 
                       C 95 445 85 410 108 375 
                       C 88 340 92 300 115 270 
                       C 102 235 120 200 150 200 Z"
                    fill="#18181b"
                    stroke="#18181b"
                    strokeWidth="2"
                  />
                  {/* Top Bun */}
                  <circle cx="285" cy="118" r="28" fill="#18181b" stroke="#18181b" strokeWidth="2" />
                  <path d="M 264 134 Q 278 122 292 134" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
                </g>

                {/* Counsellor Torso & Professional Blouse */}
                <g className="counsellor-torso">
                  <path
                    d="M 82 560 
                       C 88 475 118 405 168 382 
                       L 262 382 
                       C 312 405 342 475 348 560 Z"
                    fill="#ffffff"
                    stroke="#18181b"
                    strokeWidth="3.2"
                    strokeLinejoin="round"
                  />

                  {/* Left Arm: Resting gently on table / roadmap */}
                  <g className="counsellor-left-arm">
                    <path
                      d="M 120 420 
                         C 70 450 30 460 -20 450 
                         L -35 435 
                         C 15 425 65 410 90 410 Z"
                      fill="#ffffff"
                      stroke="#18181b"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    <ellipse cx="-35" cy="435" rx="10" ry="6" fill="#ffffff" stroke="#18181b" strokeWidth="2.4" />
                  </g>

                  {/* Right Arm: Raised warmly in reassurance */}
                  <g className="counsellor-right-arm">
                    <path
                      d="M 310 420 
                         C 340 450 350 490 330 540 
                         L 290 540 
                         C 305 490 295 450 280 420 Z"
                      fill="#ffffff"
                      stroke="#18181b"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                  </g>

                  {/* Collars & Neck */}
                  <path d="M 194 378 L 194 332" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
                  <path d="M 236 378 L 236 332" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
                  <path d="M 194 378 L 215 418 L 236 378" fill="none" stroke="#18181b" strokeWidth="3" strokeLinejoin="round" />
                  <path d="M 194 378 L 160 418 L 204 408 Z" fill="#ffffff" stroke="#18181b" strokeWidth="3" strokeLinejoin="round" />
                  <path d="M 236 378 L 270 418 L 226 408 Z" fill="#ffffff" stroke="#18181b" strokeWidth="3" strokeLinejoin="round" />

                  {/* NPathways Mentor Lanyard & Badge with Inertial Sway */}
                  <g
                    className="counsellor-badge-group"
                    style={{
                      transform: 'rotate(calc(var(--mx, 0) * 6deg))',
                      transformOrigin: '215px 410px'
                    }}
                  >
                    <line x1="188" y1="410" x2="212" y2="465" stroke="#18181b" strokeWidth="2.6" strokeLinecap="round" />
                    <line x1="242" y1="410" x2="218" y2="465" stroke="#18181b" strokeWidth="2.6" strokeLinecap="round" />
                    <rect x="211" y="463" width="8" height="7" rx="1.5" fill="#18181b" />
                    <rect x="198" y="470" width="34" height="26" rx="4" fill="#ffffff" stroke="#18181b" strokeWidth="2.4" />
                    <line x1="209" y1="475" x2="221" y2="475" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
                  </g>
                </g>

                {/* Counsellor Head, Glasses & Reassuring Smile */}
                <g
                  className="counsellor-head"
                  style={{
                    transform: 'translate3d(calc(var(--mx, 0) * 4px), calc(var(--my, 0) * 3px), 0) rotate(calc(var(--mx, 0) * -1.5deg))',
                    transformOrigin: '215px 290px'
                  }}
                >
                  {/* Face Contour */}
                  <path
                    d="M 160 250 
                       Q 160 338 215 352 
                       Q 270 338 270 250 
                       C 270 178 160 178 160 250 Z"
                    fill="#ffffff"
                    stroke="#18181b"
                    strokeWidth="3.2"
                  />

                  {/* Front Bangs (Solid Black) */}
                  <path
                    d="M 158 220 
                       Q 200 175 272 215 
                       Q 240 190 200 195 
                       Q 175 200 158 220 Z"
                    fill="#18181b"
                    stroke="#18181b"
                    strokeWidth="2"
                  />

                  {/* Eyebrows */}
                  <path d="M 180 236 Q 192 230 204 234" fill="none" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" />
                  <path d="M 226 234 Q 238 230 250 236" fill="none" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" />

                  {/* Round Intellectual Glasses */}
                  <circle cx="192" cy="254" r="15" fill="none" stroke="#18181b" strokeWidth="3" />
                  <circle cx="238" cy="254" r="15" fill="none" stroke="#18181b" strokeWidth="3" />
                  <line x1="207" y1="254" x2="223" y2="254" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />

                  {/* Eyes Looking Left toward Student with Cursor Tracking */}
                  <ellipse cx="192" cy="254" rx="5" ry="5" fill="#ffffff" stroke="#18181b" strokeWidth="1.2" />
                  <g style={{ transform: 'translate3d(calc(var(--mx, 0) * 2.5px), calc(var(--my, 0) * 2px), 0)' }}>
                    <ellipse cx="190" cy="254" rx="3" ry="4" fill="#18181b" />
                    <circle cx="189.2" cy="253" r="1" fill="#ffffff" />
                  </g>

                  <ellipse cx="238" cy="254" rx="5" ry="5" fill="#ffffff" stroke="#18181b" strokeWidth="1.2" />
                  <g style={{ transform: 'translate3d(calc(var(--mx, 0) * 2.5px), calc(var(--my, 0) * 2px), 0)' }}>
                    <ellipse cx="236" cy="254" rx="3" ry="4" fill="#18181b" />
                    <circle cx="235.2" cy="253" r="1" fill="#ffffff" />
                  </g>

                  {/* Nose & Warm Reassuring Smile */}
                  <path d="M 215 258 L 218 274 L 214 277" fill="none" stroke="#18181b" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M 202 292 Q 215 306 228 292" fill="none" stroke="#18181b" strokeWidth="3.2" strokeLinecap="round" />

                  {/* Radiating Wisdom Sparks */}
                  <g className="char-sparkles">
                    <line x1="315" y1="184" x2="332" y2="172" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" />
                    <line x1="326" y1="206" x2="348" y2="204" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" />
                  </g>
                </g>
              </g>
            </svg>
          </div>
        </section>

        {/* Seamless Narrative Connector Trail: From The Guide to Clarity Compass */}
        <div className="seamless-connector-trail" aria-hidden="true">
          <svg viewBox="0 0 80 90" width="48" height="64" fill="none" stroke="#18181b" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="5 5">
            <path d="M 40 4 C 60 30 20 55 40 82" />
            <polygon points="36,76 40,85 44,76" fill="#18181b" stroke="none" />
          </svg>
        </div>

        {/* ----------------------------------------------------
            SECTION 4: CLARITY COMPASS & THE MAPPED PATHWAY TO THE DREAM
            "Charting every milestone from curiosity to your dream university"
            ---------------------------------------------------- */}
        <section id="section-compass" className={`wig-scroll-section section-compass-scene compass-stage-${compassStage}`}>
          <div className="wig-compass-stage-arena">

            {/* Narrative Header: The Clarity Compass & Pathway Story */}
            <div className="compass-narrative-header">
              <span className="compass-badge-pill">NPATHWAYS DIRECTION</span>
              <h2 className="compass-main-title">
                The Clarity Compass
              </h2>
              <p className="compass-main-subtitle">
                Your dream isn't a gamble — it's a mapped journey.
              </p>
              <p className="compass-pathway-caption">
                From self-discovery to landing at your dream global university, every milestone is clearly charted to your True North.
              </p>
              <div className="plot-exchange" data-plot-index="2" aria-label="Student and NPathways discussion">
                <div className="plot-turn turn-student">
                  <span className="plot-voice-name">Student</span>
                  <p className="plot-voice-line">&ldquo;Okay, I see the direction now. How do we actually make it happen?&rdquo;</p>
                </div>
                <span className="plot-thread" aria-hidden="true" />
                <div className="plot-turn turn-mentor">
                  <span className="plot-voice-name">NPathways</span>
                  <p className="plot-voice-line">&ldquo;Step by step—your strengths, your shortlist, your essays, and your offer.&rdquo;</p>
                </div>
              </div>
            </div>

            {/* SVG: Grand Hand-Drawn Pathway & Clarity Compass Art */}
            <svg viewBox="0 0 1440 680" className="clarity-compass-full-svg">
              {/* Floor Horizon Line */}
              <g className="compass-floor-build-wrap">
                <line x1="40" y1="580" x2="1400" y2="580" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" />
                <line x1="40" y1="586" x2="1400" y2="586" stroke="rgba(0,0,0,0.15)" strokeWidth="1.5" strokeDasharray="6 6" />
              </g>

              {/* "YOU ARE HERE" Start Milestone Post (Clean on ground to the left of student) */}
              <g className="compass-startpost-build-wrap">
                <g className="start-milestone-post" transform="translate(45, 470)">
                  <rect x="-40" y="0" width="80" height="24" rx="12" fill="#ffffff" stroke="#18181b" strokeWidth="2.2" />
                  <text x="0" y="16" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="9" fontWeight="900" letterSpacing="0.04em" fill="#18181b">YOU ARE HERE</text>
                  <line x1="0" y1="24" x2="0" y2="110" stroke="#18181b" strokeWidth="2.4" />
                  <circle cx="0" cy="110" r="3.5" fill="#18181b" />
                </g>
              </g>

              {/* ====================================================
                  LEFT: THE STUDENT EMBARKING ON THE ROAD
                  Scaled & positioned cleanly at start line (x: 82-345)
                  ==================================================== */}
              <g className="compass-student-build-wrap">
                <g className="compass-scene-student" transform="translate(-10, 105) scale(0.80)">
                {/* Slumped backpack on ground */}
                <path d="M 115 580 C 110 520 140 490 175 500 C 200 508 205 540 190 580 Z" fill="#ffffff" stroke="#18181b" strokeWidth="2.8" />
                <path d="M 135 510 Q 150 495 165 510" fill="none" stroke="#18181b" strokeWidth="2.4" />

                {/* Torso & Hoodie: Confident & Ready */}
                <path
                  d="M 180 580 
                     C 185 500 205 440 260 415 
                     L 350 415 
                     C 405 440 425 500 430 580 Z"
                  fill="#ffffff"
                  stroke="#18181b"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />

                {/* Left Arm: Holding notebook close to chest */}
                <g className="student-left-arm">
                  <path
                    d="M 220 435 
                       C 180 460 170 510 200 535 
                       L 260 500 
                       C 240 470 240 450 250 435 Z"
                    fill="#ffffff"
                    stroke="#18181b"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  <polygon points="190,460 230,440 260,490 220,510" fill="#ffffff" stroke="#18181b" strokeWidth="2.4" />
                  <line x1="218" y1="452" x2="248" y2="496" stroke="#18181b" strokeWidth="1.8" />
                  <line x1="208" y1="462" x2="238" y2="506" stroke="rgba(0,0,0,0.3)" strokeWidth="1.4" />
                </g>

                {/* Right Arm: Folded comfortably forward pointing toward pathway */}
                <g className="student-right-arm">
                  <path
                    d="M 370 430 
                       C 395 440 420 430 435 415 
                       L 442 405 
                       C 420 405 395 410 380 415 Z"
                    fill="#ffffff"
                    stroke="#18181b"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  <ellipse cx="442" cy="405" rx="7" ry="5" fill="#ffffff" stroke="#18181b" strokeWidth="2.4" />
                </g>

                {/* Hoodie Collar Band & Center Zipper */}
                <path d="M 255 415 Q 305 440 355 415" fill="#ffffff" stroke="#18181b" strokeWidth="3" />
                <line x1="305" y1="440" x2="305" y2="580" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" />

                {/* Student Head (Looking toward the pathway, tracking mouse) */}
                <g
                  className="student-compass-head"
                  style={{
                    transform: 'translate3d(calc(var(--mx, 0) * 5px), calc(var(--my, 0) * 3px), 0) rotate(calc(var(--mx, 0) * 2deg))',
                    transformOrigin: '305px 350px'
                  }}
                >
                  {/* Neck */}
                  <path d="M 285 375 L 285 420 Q 305 430 325 420 L 325 375 Z" fill="#ffffff" stroke="#18181b" strokeWidth="2.8" />

                  {/* Disheveled Wavy Curls */}
                  <path
                    d="M 250 310 
                       C 220 305 205 265 220 235 
                       C 208 205 234 175 266 178 
                       C 280 145 324 138 354 158 
                       C 384 142 421 170 416 208 
                       C 431 240 418 280 401 298 
                       C 384 312 366 302 364 285 
                       C 346 260 318 262 300 268 
                       C 280 274 266 280 250 310 Z"
                    fill="#18181b"
                    stroke="#18181b"
                    strokeWidth="2.5"
                  />

                  {/* Face Outline */}
                  <path
                    d="M 255 308 
                       Q 260 370 290 384 
                       Q 310 392 333 384 
                       Q 360 360 361 308 
                       C 361 260 335 250 307 250 
                       C 280 250 255 260 255 308 Z"
                    fill="#ffffff"
                    stroke="#18181b"
                    strokeWidth="3"
                  />

                  {/* Eyebrows */}
                  <path d="M 275 284 Q 288 275 300 282" fill="none" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
                  <path d="M 318 282 Q 330 275 342 284" fill="none" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />

                  {/* Eyes Looking Right Along Pathway */}
                  <ellipse cx="290" cy="298" rx="6.5" ry="6.5" fill="#ffffff" stroke="#18181b" strokeWidth="1.5" />
                  <g style={{ transform: 'translate3d(calc(var(--mx, 0) * 3px), calc(var(--my, 0) * 2px), 0)' }}>
                    <ellipse cx="292" cy="298" rx="3.8" ry="4.5" fill="#18181b" />
                    <circle cx="293" cy="297" r="1.2" fill="#ffffff" />
                  </g>

                  <ellipse cx="332" cy="298" rx="6.5" ry="6.5" fill="#ffffff" stroke="#18181b" strokeWidth="1.5" />
                  <g style={{ transform: 'translate3d(calc(var(--mx, 0) * 3px), calc(var(--my, 0) * 2px), 0)' }}>
                    <ellipse cx="334" cy="298" rx="3.8" ry="4.5" fill="#18181b" />
                    <circle cx="335" cy="297" r="1.2" fill="#ffffff" />
                  </g>

                  {/* Confident Smile */}
                  <path d="M 310 304 L 314 318 L 309 321" fill="none" stroke="#18181b" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M 295 340 Q 312 354 330 340" fill="none" stroke="#18181b" strokeWidth="3.2" strokeLinecap="round" />
                </g>
              </g>
            </g>

              {/* ====================================================
                  CENTER-TOP: THE GRAND CLARITY COMPASS (CELESTIAL BEACON)
                  Elevated to (680, 210) r=118 - completely free from pathway
                  ==================================================== */}
              <g className="grand-compass-dial-group">
                {/* Compass Concentric Rings */}
                <circle ref={clarityCompassRef} cx="680" cy="210" r="118" fill="none" stroke="#18181b" strokeWidth="2.8" />
                <circle cx="680" cy="210" r="105" fill="none" stroke="rgba(0,0,0,0.22)" strokeWidth="1.5" strokeDasharray="5 5" />
                <circle cx="680" cy="210" r="80" fill="none" stroke="#18181b" strokeWidth="1.8" />
                <circle cx="680" cy="210" r="28" fill="#ffffff" stroke="#18181b" strokeWidth="2.2" />

                {/* Degree Hash Marks (24 divisions around dial) */}
                {[...Array(24)].map((_, idx) => {
                  const angle = (idx * 360) / 24;
                  const rad = (angle * Math.PI) / 180;
                  const x1 = 680 + Math.cos(rad) * 105;
                  const y1 = 210 + Math.sin(rad) * 105;
                  const x2 = 680 + Math.cos(rad) * 118;
                  const y2 = 210 + Math.sin(rad) * 118;
                  return (
                    <line
                      key={idx}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="#18181b"
                      strokeWidth={idx % 6 === 0 ? "2.5" : "1.2"}
                    />
                  );
                })}

                {/* 4 Cardinal Crosshair Rays extending cleanly */}
                <line x1="680" y1="80" x2="680" y2="340" stroke="#18181b" strokeWidth="1.8" strokeDasharray="5 6" />
                <line x1="550" y1="210" x2="810" y2="210" stroke="#18181b" strokeWidth="1.8" strokeDasharray="5 6" />

                {/* Cardinal Nodes with compact, non-overlapping labels */}
                {/* North: Purpose & Ikigai */}
                <g transform="translate(680, 80)">
                  <circle cx="0" cy="0" r="14" fill="#18181b" />
                  <text x="0" y="4.5" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="11" fontWeight="900" fill="#ffffff">N</text>
                  <text x="0" y="-18" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="10.5" fontWeight="800" fill="#18181b">PURPOSE &amp; IKIGAI</text>
                </g>

                {/* East: Global Opportunities */}
                <g transform="translate(810, 210)">
                  <circle cx="0" cy="0" r="14" fill="#18181b" />
                  <text x="0" y="4.5" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="11" fontWeight="900" fill="#ffffff">E</text>
                  <text x="0" y="-18" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="10" fontWeight="800" fill="#18181b">GLOBAL PATHS</text>
                </g>

                {/* South: Blueprint */}
                <g transform="translate(680, 340)">
                  <circle cx="0" cy="0" r="14" fill="#18181b" />
                  <text x="0" y="4.5" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="11" fontWeight="900" fill="#ffffff">S</text>
                  <text x="0" y="24" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="10.5" fontWeight="800" fill="#18181b">10-YEAR BLUEPRINT</text>
                </g>

                {/* West: Self-Discovery */}
                <g transform="translate(550, 210)">
                  <circle cx="0" cy="0" r="14" fill="#18181b" />
                  <text x="0" y="4.5" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="11" fontWeight="900" fill="#ffffff">W</text>
                  <text x="0" y="-18" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="10" fontWeight="800" fill="#18181b">SELF-DISCOVERY</text>
                </g>

                {/* Dynamic Interactive Compass Needle (360° Cursor Tracking - North Tip points to Cursor) */}
                <g
                  ref={clarityNeedleRef}
                  style={{
                    transformOrigin: '680px 210px'
                  }}
                >
                  {/* North Needle Point (Black) */}
                  <polygon points="680,105 689,210 680,202 671,210" fill="#18181b" stroke="#18181b" strokeWidth="2" />
                  {/* South Needle Point (White with border) */}
                  <polygon points="680,315 689,210 680,218 671,210" fill="#ffffff" stroke="#18181b" strokeWidth="2.2" />
                </g>

                {/* Center Pin */}
                <circle cx="680" cy="210" r="6" fill="#18181b" />
                <circle cx="680" cy="210" r="2.2" fill="#ffffff" />
              </g>

              {/* ====================================================
                  THE WINDING MAPPED PATHWAY TO THE DREAM
                  Runs along lower terrain with perfectly spaced milestones
                  ==================================================== */}
              <g className="mapped-pathway-group">
                {/* Road Solid & Dashed Guide Lines */}
                <path
                  d="M 350 568 C 420 550 470 520 530 515 C 620 508 690 552 770 546 C 860 540 940 495 1010 455 C 1080 418 1140 345 1200 255 C 1225 225 1250 200 1275 185"
                  fill="none"
                  stroke="#18181b"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 360 575 C 430 558 480 528 540 523 C 630 516 700 560 780 554 C 870 548 950 503 1020 463 C 1090 426 1150 353 1210 263 C 1235 233 1260 208 1285 193"
                  fill="none"
                  stroke="rgba(0,0,0,0.25)"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                />

                {/* MILESTONE 1: PASSION & APTITUDE (Anchored on road at 520, 516) */}
                <g className="pathway-milestone milestone-1" transform="translate(520, 442)">
                  <g className="milestone-pop-body">
                    <rect x="-82" y="0" width="164" height="26" rx="13" fill="#ffffff" stroke="#18181b" strokeWidth="2.2" />
                    <text x="0" y="17" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="9.5" fontWeight="800" fill="#18181b">01 · APTITUDE &amp; PASSION</text>
                    <line x1="0" y1="26" x2="0" y2="60" stroke="#18181b" strokeWidth="2" strokeDasharray="3 3" />
                    <circle cx="0" cy="74" r="13" fill="#ffffff" stroke="#18181b" strokeWidth="2.4" />
                    <text x="0" y="78.5" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="11" fontWeight="900" fill="#18181b">1</text>
                  </g>
                </g>

                {/* MILESTONE 2: BEST-FIT UNIVERSITIES (Anchored on road at 760, 546) */}
                <g className="pathway-milestone milestone-2" transform="translate(760, 472)">
                  <g className="milestone-pop-body">
                    <rect x="-85" y="0" width="170" height="26" rx="13" fill="#ffffff" stroke="#18181b" strokeWidth="2.2" />
                    <text x="0" y="17" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="9.5" fontWeight="800" fill="#18181b">02 · BEST-FIT UNIVERSITIES</text>
                    <line x1="0" y1="26" x2="0" y2="60" stroke="#18181b" strokeWidth="2" strokeDasharray="3 3" />
                    <circle cx="0" cy="74" r="13" fill="#ffffff" stroke="#18181b" strokeWidth="2.4" />
                    <text x="0" y="78.5" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="11" fontWeight="900" fill="#18181b">2</text>
                  </g>
                </g>

                {/* MILESTONE 3: PROFILE & SCHOLARSHIPS (Anchored on road at 990, 465) */}
                <g className="pathway-milestone milestone-3" transform="translate(990, 391)">
                  <g className="milestone-pop-body">
                    <rect x="-85" y="0" width="170" height="26" rx="13" fill="#ffffff" stroke="#18181b" strokeWidth="2.2" />
                    <text x="0" y="17" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="9.5" fontWeight="800" fill="#18181b">03 · PROFILE &amp; ESSAYS</text>
                    <line x1="0" y1="26" x2="0" y2="60" stroke="#18181b" strokeWidth="2" strokeDasharray="3 3" />
                    <circle cx="0" cy="74" r="13" fill="#ffffff" stroke="#18181b" strokeWidth="2.4" />
                    <text x="0" y="78.5" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="11" fontWeight="900" fill="#18181b">3</text>
                  </g>
                </g>

                {/* MILESTONE 4: ADMISSION & GLOBAL VISA (Anchored on mountain road at 1170, 305) */}
                <g className="pathway-milestone milestone-4" transform="translate(1170, 231)">
                  <g className="milestone-pop-body">
                    <rect x="-85" y="0" width="170" height="26" rx="13" fill="#ffffff" stroke="#18181b" strokeWidth="2.2" />
                    <text x="0" y="17" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="9.5" fontWeight="800" fill="#18181b">04 · ADMISSION &amp; VISA</text>
                    <line x1="0" y1="26" x2="0" y2="60" stroke="#18181b" strokeWidth="2" strokeDasharray="3 3" />
                    <circle cx="0" cy="74" r="13" fill="#ffffff" stroke="#18181b" strokeWidth="2.4" />
                    <text x="0" y="78.5" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="11" fontWeight="900" fill="#18181b">4</text>
                  </g>
                </g>
              </g>

              {/* ====================================================
                  RIGHT: ELEVATED HILL & THE DREAM DESTINATION (TRUE NORTH)
                  ==================================================== */}
              <g className="dream-destination-summit">
                {/* Elevated Hill Silhouette */}
                <path
                  d="M 1060 580 
                     Q 1140 500 1180 320 
                     Q 1215 180 1440 165 
                     L 1440 580 Z"
                  fill="#ffffff"
                  stroke="#18181b"
                  strokeWidth="2.8"
                />

                {/* Stepping Stones Ascending the Slope */}
                <ellipse cx="1145" cy="280" rx="15" ry="6" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
                <ellipse cx="1180" cy="235" rx="15" ry="6" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
                <ellipse cx="1215" cy="195" rx="15" ry="6" fill="#ffffff" stroke="#18181b" strokeWidth="2" />

                {/* Dream University Campus Silhouette on the Summit */}
                {/* Central Clock Tower & Spires */}
                <g className="dream-campus-architecture" transform="translate(1265, 55)">
                  {/* Base Building Colonnade */}
                  <rect x="0" y="70" width="115" height="40" fill="#ffffff" stroke="#18181b" strokeWidth="2.4" />
                  <line x1="18" y1="70" x2="18" y2="110" stroke="#18181b" strokeWidth="2" />
                  <line x1="38" y1="70" x2="38" y2="110" stroke="#18181b" strokeWidth="2" />
                  <line x1="77" y1="70" x2="77" y2="110" stroke="#18181b" strokeWidth="2" />
                  <line x1="97" y1="70" x2="97" y2="110" stroke="#18181b" strokeWidth="2" />

                  {/* Tower & Clock */}
                  <rect x="44" y="15" width="27" height="55" fill="#ffffff" stroke="#18181b" strokeWidth="2.4" />
                  <circle cx="57.5" cy="35" r="7" fill="#ffffff" stroke="#18181b" strokeWidth="1.8" />
                  <line x1="57.5" y1="35" x2="57.5" y2="30" stroke="#18181b" strokeWidth="1.5" />
                  <line x1="57.5" y1="35" x2="61.5" y2="35" stroke="#18181b" strokeWidth="1.5" />

                  {/* Tower Spire */}
                  <polygon points="44,15 57.5,-12 71,15" fill="#ffffff" stroke="#18181b" strokeWidth="2.4" />
                  <line x1="57.5" y1="-12" x2="57.5" y2="-22" stroke="#18181b" strokeWidth="2" />
                  <circle cx="57.5" cy="-22" r="2.5" fill="#18181b" />

                  {/* Left & Right Wing Gables */}
                  <polygon points="-5,70 15,50 35,70" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
                  <polygon points="80,70 100,50 120,70" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
                </g>

                {/* Floating Graduation Cap Thrown High */}
                <g className="floating-grad-cap" transform="translate(1225, 75) rotate(-15)">
                  <polygon points="0,10 24,0 48,10 24,20" fill="#ffffff" stroke="#18181b" strokeWidth="2.4" />
                  <line x1="24" y1="10" x2="10" y2="24" stroke="#18181b" strokeWidth="2" />
                  <circle cx="10" cy="25" r="2.5" fill="#18181b" />
                </g>

                {/* Radiant 8-Point Dream Star (True North Beacon) */}
                <g
                  className="radiant-dream-star"
                  style={{
                    transform: 'translate3d(calc(1322px + var(--mx, 0) * -8px), calc(28px + var(--my, 0) * -6px), 0)'
                  }}
                >
                  <line x1="0" y1="-26" x2="0" y2="26" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
                  <line x1="-26" y1="0" x2="26" y2="0" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
                  <line x1="-18" y1="-18" x2="18" y2="18" stroke="#18181b" strokeWidth="2.2" strokeLinecap="round" />
                  <line x1="-18" y1="18" x2="18" y2="-18" stroke="#18181b" strokeWidth="2.2" strokeLinecap="round" />
                  <circle cx="0" cy="0" r="5" fill="#18181b" />
                </g>

                {/* Dream Destination Milestone Ribbon */}
                <g className="dream-ribbon-banner" transform="translate(1210, 172)">
                  <rect x="0" y="0" width="186" height="28" rx="14" fill="#ffffff" stroke="#18181b" strokeWidth="2.2" />
                  <text x="93" y="19" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="10.5" fontWeight="900" fill="#18181b">YOUR DREAM · TRUE NORTH</text>
                </g>
              </g>

              {/* ====================================================
                  SOARING PAPER PLANE NEARING THE DREAM SUMMIT
                  ==================================================== */}
              <g className="flight-trajectory-group">
                {/* Ascending Paper Plane */}
                <g
                  style={{ transform: 'translate3d(calc(1220px + var(--mx, 0) * 10px), calc(70px + var(--my, 0) * -6px), 0) rotate(calc(var(--mx, 0) * 8deg - 18deg))' }}
                >
                  <polygon points="32,0 0,16 12,24" fill="#ffffff" stroke="#18181b" strokeWidth="2.4" />
                  <line x1="32" y1="0" x2="12" y2="24" stroke="#18181b" strokeWidth="2.2" />
                </g>
              </g>
            </svg>

          </div>
        </section>

        {/* ----------------------------------------------------
            SECTION 5: THE JOURNEY TO NEW BEGINNINGS (READY TO FLY)
            "Accepted. Prepared. Set to fly across the world."
            ---------------------------------------------------- */}
        <section id="section-launch" className="wig-scroll-section section-launch-scene">
          <div className="wig-launch-stage-arena">

            {/* Narrative Header: Offer Letter & Flight Story */}
            <div className="launch-narrative-header">
              <span className="launch-badge-pill">OFFER OF ADMISSION · NEW HORIZONS</span>
              <h2 className="launch-main-title">
                The Journey to New Beginnings
              </h2>
              <p className="launch-main-subtitle">
                Accepted. Packed. Set to fly across the world.
              </p>
              <p className="launch-pathway-caption">
                The acceptance letter arrives. The bags are packed, the visa is approved, and the runway stretches into the open clouds. From an uncertain dream to a global flight — your real journey begins now.
              </p>
              <div className="plot-exchange" data-plot-index="3" aria-label="Student and NPathways discussion">
                <div className="plot-turn turn-student">
                  <span className="plot-voice-name">Student</span>
                  <p className="plot-voice-line">&ldquo;Remember when I had 54 tabs open and zero clue what to do?&rdquo;</p>
                </div>
                <span className="plot-thread" aria-hidden="true" />
                <div className="plot-turn turn-mentor">
                  <span className="plot-voice-name">NPathways</span>
                  <p className="plot-voice-line">&ldquo;Look how far one honest question can take you.&rdquo;</p>
                </div>
              </div>
            </div>

            {/* SVG: Grand Hand-Drawn Flight & Acceptance Art */}
            <svg viewBox="0 0 1440 680" className="launch-flight-full-svg">
              {/* Floor Horizon Line */}
              <line x1="40" y1="580" x2="1400" y2="580" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" />
              <line x1="40" y1="586" x2="1400" y2="586" stroke="rgba(0,0,0,0.15)" strokeWidth="1.5" strokeDasharray="6 6" />

              {/* Airport Tarmac Runway with vanishing perspective */}
              <g className="airport-runway-tarmac">
                {/* Left & Right Tarmac Shoulders (Paved Runoffs with Angled Perspective Hashings) */}
                <polygon points="480,580 515,580 678,395 660,395" fill="#f4f4f5" stroke="#18181b" strokeWidth="2.2" strokeLinejoin="round" />
                <line x1="492" y1="565" x2="518" y2="555" stroke="rgba(24,24,27,0.35)" strokeWidth="1.6" />
                <line x1="535" y1="515" x2="558" y2="505" stroke="rgba(24,24,27,0.35)" strokeWidth="1.4" />
                <line x1="580" y1="465" x2="600" y2="457" stroke="rgba(24,24,27,0.35)" strokeWidth="1.2" />
                <line x1="624" y1="422" x2="640" y2="416" stroke="rgba(24,24,27,0.35)" strokeWidth="1.1" />

                <polygon points="945,580 980,580 798,395 780,395" fill="#f4f4f5" stroke="#18181b" strokeWidth="2.2" strokeLinejoin="round" />
                <line x1="968" y1="565" x2="942" y2="555" stroke="rgba(24,24,27,0.35)" strokeWidth="1.6" />
                <line x1="925" y1="515" x2="902" y2="505" stroke="rgba(24,24,27,0.35)" strokeWidth="1.4" />
                <line x1="880" y1="465" x2="860" y2="457" stroke="rgba(24,24,27,0.35)" strokeWidth="1.2" />
                <line x1="836" y1="422" x2="820" y2="416" stroke="rgba(24,24,27,0.35)" strokeWidth="1.1" />

                {/* Main Runway Tarmac Surface */}
                <polygon points="515,580 945,580 780,395 678,395" fill="#ffffff" stroke="#18181b" strokeWidth="3.2" strokeLinejoin="round" />

                {/* Threshold Displaced Chevron Arrows (Overrun Area) */}
                <path d="M 645 574 L 730 550 L 815 574" fill="none" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M 662 580 L 730 560 L 798 580" fill="none" stroke="#18181b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

                {/* Transverse Threshold Bar */}
                <line x1="535" y1="544" x2="925" y2="544" stroke="#18181b" strokeWidth="3.4" strokeLinecap="round" />

                {/* Runway Threshold Piano Keys (Iconic Aviation Zebra Stripes) */}
                <g className="runway-threshold-piano-keys">
                  {[
                    { x: 556, w: 22 },
                    { x: 593, w: 22 },
                    { x: 630, w: 22 },
                    { x: 667, w: 22 },
                    { x: 704, w: 20 },
                    { x: 736, w: 20 },
                    { x: 771, w: 22 },
                    { x: 808, w: 22 },
                    { x: 845, w: 22 },
                    { x: 882, w: 22 }
                  ].map((key, i) => (
                    <polygon
                      key={i}
                      points={`${key.x},540 ${key.x + key.w},540 ${key.x + key.w - 3},518 ${key.x + 3},518`}
                      fill="#18181b"
                    />
                  ))}
                </g>

                {/* Runway Heading Paint "09R" in Bold Aviation Stencil Typography */}
                <g className="runway-heading-label">
                  <text
                    x="730"
                    y="504"
                    textAnchor="middle"
                    fontFamily="'Inter', -apple-system, sans-serif"
                    fontSize="22"
                    fontWeight="900"
                    fill="#18181b"
                    letterSpacing="6"
                  >
                    09R
                  </text>
                  <line x1="680" y1="508" x2="780" y2="508" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
                </g>

                {/* Touchdown Zone Markers (TDZ Parallel Bars) */}
                <g className="runway-tdz-bars">
                  {/* Pair 1 */}
                  <rect x="652" y="474" width="18" height="14" rx="1.5" fill="#18181b" />
                  <rect x="676" y="474" width="18" height="14" rx="1.5" fill="#18181b" />
                  <rect x="766" y="474" width="18" height="14" rx="1.5" fill="#18181b" />
                  <rect x="790" y="474" width="18" height="14" rx="1.5" fill="#18181b" />

                  {/* Pair 2 */}
                  <rect x="668" y="450" width="14" height="11" rx="1.2" fill="#18181b" />
                  <rect x="778" y="450" width="14" height="11" rx="1.2" fill="#18181b" />
                </g>

                {/* Aiming Point Blocks (Solid Bold Navigational Targets) */}
                <polygon points="682,438 700,438 697,424 682,424" fill="#18181b" />
                <polygon points="758,438 776,438 774,424 758,424" fill="#18181b" />

                {/* Foreshortened Runway Centerline Dashes (Perspective Tapering) */}
                <line x1="730" y1="488" x2="730" y2="472" stroke="#18181b" strokeWidth="4" strokeLinecap="round" />
                <line x1="729.5" y1="462" x2="729.5" y2="448" stroke="#18181b" strokeWidth="3.4" strokeLinecap="round" />
                <line x1="729" y1="440" x2="729" y2="428" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" />
                <line x1="729" y1="422" x2="729" y2="412" stroke="#18181b" strokeWidth="2.2" strokeLinecap="round" />
                <line x1="729" y1="408" x2="729" y2="400" stroke="#18181b" strokeWidth="1.8" strokeLinecap="round" />

                {/* Runway Edge Guidance Light Stalks */}
                <g className="runway-edge-lights">
                  {/* Left Edge Light Stalks */}
                  <line x1="513" y1="575" x2="505" y2="575" stroke="#18181b" strokeWidth="2.5" />
                  <circle cx="503" cy="575" r="4.5" fill="#18181b" />
                  <circle cx="503" cy="575" r="2" fill="#ffffff" />

                  <line x1="562" y1="525" x2="556" y2="525" stroke="#18181b" strokeWidth="2.2" />
                  <circle cx="554" cy="525" r="4" fill="#18181b" />

                  <line x1="616" y1="470" x2="611" y2="470" stroke="#18181b" strokeWidth="2" />
                  <circle cx="609" cy="470" r="3.5" fill="#18181b" />

                  <line x1="658" y1="425" x2="654" y2="425" stroke="#18181b" strokeWidth="1.8" />
                  <circle cx="652" cy="425" r="3" fill="#18181b" />

                  <line x1="677" y1="395" x2="674" y2="395" stroke="#18181b" strokeWidth="1.5" />
                  <circle cx="673" cy="395" r="2.8" fill="#18181b" />

                  {/* Right Edge Light Stalks */}
                  <line x1="947" y1="575" x2="955" y2="575" stroke="#18181b" strokeWidth="2.5" />
                  <circle cx="957" cy="575" r="4.5" fill="#18181b" />
                  <circle cx="957" cy="575" r="2" fill="#ffffff" />

                  <line x1="898" y1="525" x2="904" y2="525" stroke="#18181b" strokeWidth="2.2" />
                  <circle cx="906" cy="525" r="4" fill="#18181b" />

                  <line x1="844" y1="470" x2="849" y2="470" stroke="#18181b" strokeWidth="2" />
                  <circle cx="851" cy="470" r="3.5" fill="#18181b" />

                  <line x1="802" y1="425" x2="806" y2="425" stroke="#18181b" strokeWidth="1.8" />
                  <circle cx="808" cy="425" r="3" fill="#18181b" />

                  <line x1="781" y1="395" x2="784" y2="395" stroke="#18181b" strokeWidth="1.5" />
                  <circle cx="785" cy="395" r="2.8" fill="#18181b" />

                  {/* PAPI (Precision Approach Path Indicator) 4-Light Array */}
                  <g className="papi-light-array">
                    <line x1="452" y1="500" x2="482" y2="500" stroke="#18181b" strokeWidth="1.8" />
                    <circle cx="455" cy="500" r="3" fill="#18181b" />
                    <circle cx="463" cy="500" r="3" fill="#18181b" />
                    <circle cx="471" cy="500" r="3" fill="#ffffff" stroke="#18181b" strokeWidth="1.5" />
                    <circle cx="479" cy="500" r="3" fill="#ffffff" stroke="#18181b" strokeWidth="1.5" />
                  </g>
                </g>
              </g>

              {/* ====================================================
                  LEFT: THE TRIUMPHANT STUDENT (ACCEPTED & SET TO FLY)
                  ==================================================== */}
              <g className="launch-scene-student" transform="translate(130, 105) scale(0.82)">
                {/* Vintage Travel Suitcase with Stickers */}
                <g className="travel-suitcase-luggage" transform="translate(60, 420)">
                  {/* Suitcase Body */}
                  <rect x="0" y="0" width="105" height="155" rx="14" fill="#ffffff" stroke="#18181b" strokeWidth="3" />
                  {/* Leather Straps */}
                  <line x1="28" y1="0" x2="28" y2="155" stroke="#18181b" strokeWidth="2.2" />
                  <line x1="77" y1="0" x2="77" y2="155" stroke="#18181b" strokeWidth="2.2" />
                  {/* Top Handle */}
                  <path d="M 38 0 C 38 -18 67 -18 67 0" fill="none" stroke="#18181b" strokeWidth="3" />
                  {/* Base Wheels */}
                  <circle cx="22" cy="158" r="6" fill="#18181b" />
                  <circle cx="83" cy="158" r="6" fill="#18181b" />
                  {/* Baggage Tag Fluttering */}
                  <polygon points="70,-4 105,-12 110,6 75,12" fill="#ffffff" stroke="#18181b" strokeWidth="1.8" />
                  <text x="92" y="2" textAnchor="middle" transform="rotate(12, 92, 2)" fontSize="6" fontWeight="900" fill="#18181b">NPATHWAYS</text>
                  
                  {/* Destination Stamps on Suitcase */}
                  <rect x="15" y="25" width="34" height="20" rx="4" fill="#ffffff" stroke="#18181b" strokeWidth="1.8" />
                  <text x="32" y="39" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="9" fontWeight="900" fill="#18181b">LHR</text>

                  <rect x="56" y="55" width="34" height="20" rx="4" fill="#ffffff" stroke="#18181b" strokeWidth="1.8" transform="rotate(-6, 73, 65)" />
                  <text x="73" y="69" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="9" fontWeight="900" fill="#18181b" transform="rotate(-6, 73, 65)">JFK</text>

                  <circle cx="34" cy="95" r="14" fill="#ffffff" stroke="#18181b" strokeWidth="1.8" />
                  <path d="M 20 95 Q 34 85 48 95" fill="none" stroke="#18181b" strokeWidth="1.2" />
                  <line x1="20" y1="95" x2="48" y2="95" stroke="#18181b" strokeWidth="1.2" />

                  <rect x="55" y="115" width="36" height="20" rx="4" fill="#ffffff" stroke="#18181b" strokeWidth="1.8" />
                  <text x="73" y="129" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="9" fontWeight="900" fill="#18181b">OXF</text>
                </g>

                {/* Torso & Travel Hoodie */}
                <path
                  d="M 180 580 
                     C 185 500 205 440 260 415 
                     L 350 415 
                     C 405 440 425 500 430 580 Z"
                  fill="#ffffff"
                  stroke="#18181b"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />

                {/* Left Arm: Resting casually atop the suitcase handle */}
                <g className="student-left-arm">
                  <path
                    d="M 220 435 
                       C 180 445 150 440 130 425 
                       L 125 435 
                       C 150 455 180 460 215 450 Z"
                    fill="#ffffff"
                    stroke="#18181b"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  <ellipse cx="127" cy="430" rx="8" ry="6" fill="#ffffff" stroke="#18181b" strokeWidth="2.4" />
                </g>

                {/* Passport & Approved Visa peeking from pocket */}
                <g className="student-pocket-passport">
                  <rect x="235" y="445" width="30" height="42" rx="4" fill="#ffffff" stroke="#18181b" strokeWidth="2" transform="rotate(-8, 250, 466)" />
                  <circle cx="249" cy="462" r="6" fill="#ffffff" stroke="#18181b" strokeWidth="1.4" />
                  <text x="250" y="480" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="6.5" fontWeight="900" fill="#18181b" transform="rotate(-8, 250, 466)">VISA</text>
                </g>

                {/* Hoodie Collar Band & Center Zipper */}
                <path d="M 255 415 Q 305 440 355 415" fill="#ffffff" stroke="#18181b" strokeWidth="3" />
                <line x1="305" y1="440" x2="305" y2="580" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" />

                {/* Right Arm: Raised high holding the Official Acceptance Certificate */}
                <g className="student-raised-arm">
                  <path
                    d="M 370 430 
                       C 405 390 435 330 445 265 
                       L 460 270 
                       C 450 340 415 410 375 445 Z"
                    fill="#ffffff"
                    stroke="#18181b"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  <ellipse cx="448" cy="265" rx="8" ry="6" fill="#ffffff" stroke="#18181b" strokeWidth="2.4" />
                </g>

                {/* ================================================
                    THE OFFICIAL UNIVERSITY ACCEPTANCE LETTER (CERTIFICATE)
                    Clickable interactive celebration
                    ================================================ */}
                <g
                  className="official-acceptance-letter"
                  transform="translate(420, 95) rotate(-6)"
                  onClick={() => {
                    sfx.playCelebration();
                    toast.success('🎉 Official Acceptance Confirmed! Class of 2029!');
                  }}
                  style={{ cursor: 'pointer' }}
                  title="Click to celebrate acceptance!"
                >
                  {/* Parchment Certificate */}
                  <rect x="0" y="0" width="140" height="180" rx="8" fill="#ffffff" stroke="#18181b" strokeWidth="3" />
                  {/* Decorative Border Inset */}
                  <rect x="6" y="6" width="128" height="168" rx="5" fill="none" stroke="rgba(24,24,27,0.35)" strokeWidth="1.2" strokeDasharray="4 4" />
                  
                  {/* Certificate Header Banner */}
                  <rect x="18" y="15" width="104" height="20" rx="4" fill="#18181b" />
                  <text x="70" y="29" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="8" fontWeight="900" fill="#ffffff" letterSpacing="1.2">OFFICIAL OFFER</text>
                  
                  {/* Big Bold "ACCEPTED" text */}
                  <text x="70" y="60" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="17" fontWeight="900" fill="#18181b" letterSpacing="0.8">ACCEPTED!</text>
                  <text x="70" y="76" textAnchor="middle" fontFamily="'Patrick Hand', cursive, sans-serif" fontSize="13" fontWeight="700" fill="#52525b">University of Choice</text>
                  
                  {/* Document Body Inked Lines */}
                  <line x1="22" y1="92" x2="118" y2="92" stroke="#18181b" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="22" y1="102" x2="110" y2="102" stroke="#18181b" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="22" y1="112" x2="98" y2="112" stroke="#18181b" strokeWidth="1.5" strokeLinecap="round" />
                  
                  {/* Wax Seal Stamp with Ribbon */}
                  <circle cx="102" cy="142" r="16" fill="#ffffff" stroke="#18181b" strokeWidth="2.5" />
                  <polygon points="102,130 106,139 116,140 108,147 110,156 102,151 94,156 96,147 88,140 98,139" fill="#18181b" />
                  <polygon points="95,154 89,172 100,166 102,157" fill="#ffffff" stroke="#18181b" strokeWidth="1.8" />
                  <polygon points="109,154 115,172 104,166 102,157" fill="#ffffff" stroke="#18181b" strokeWidth="1.8" />
                  
                  {/* Signature Line */}
                  <path d="M 24 148 Q 38 138 52 150 Q 64 142 74 148" fill="none" stroke="#18181b" strokeWidth="1.8" strokeLinecap="round" />
                  <text x="24" y="160" fontFamily="'Inter', sans-serif" fontSize="6.5" fontWeight="700" fill="#71717a">Dean of Admissions</text>
                  
                  {/* Radiant Sparkles around the Certificate */}
                  <line x1="-12" y1="20" x2="-4" y2="28" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
                  <line x1="-16" y1="50" x2="-2" y2="50" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
                  <line x1="152" y1="20" x2="144" y2="28" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
                  <line x1="154" y1="60" x2="142" y2="60" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
                </g>

                {/* Triumphant Student Head & Perched Graduation Cap */}
                <g
                  className="student-launch-head"
                  style={{
                    transform: 'translate3d(calc(var(--mx, 0) * 6px), calc(var(--my, 0) * 4px), 0) rotate(calc(var(--mx, 0) * 2.5deg))',
                    transformOrigin: '305px 350px'
                  }}
                >
                  {/* Neck */}
                  <path d="M 285 375 L 285 420 Q 305 430 325 420 L 325 375 Z" fill="#ffffff" stroke="#18181b" strokeWidth="2.8" />

                  {/* Disheveled Wavy Hair */}
                  <path
                    d="M 250 310 
                       C 220 305 205 265 220 235 
                       C 208 205 234 175 266 178 
                       C 280 145 324 138 354 158 
                       C 384 142 421 170 416 208 
                       C 431 240 418 280 401 298 
                       C 384 312 366 302 364 285 
                       C 346 260 318 262 300 268 
                       C 280 274 266 280 250 310 Z"
                    fill="#18181b"
                    stroke="#18181b"
                    strokeWidth="2.5"
                  />

                  {/* ====================================================
                      AUTHENTIC GRADUATION MORTARBOARD CAP
                      Proudly crowning the student with 3D bevel and silk tassel
                      ==================================================== */}
                  <g className="student-graduation-cap">
                    {/* Headband / Skull Cap (Resting firmly on the hair crown) */}
                    <path
                      d="M 274 180 
                         C 276 158 340 158 342 180 
                         L 338 194 
                         C 318 202 298 202 278 194 Z"
                      fill="#18181b"
                      stroke="#18181b"
                      strokeWidth="2.2"
                      strokeLinejoin="round"
                    />

                    {/* 3D Mortarboard Underside Bevel (Realistic physical thickness) */}
                    <polygon
                      points="224,134 308,166 308,175 224,143"
                      fill="#f4f4f5"
                      stroke="#18181b"
                      strokeWidth="2.8"
                      strokeLinejoin="round"
                    />
                    <polygon
                      points="308,166 392,134 392,143 308,175"
                      fill="#e4e4e7"
                      stroke="#18181b"
                      strokeWidth="2.8"
                      strokeLinejoin="round"
                    />

                    {/* Mortarboard Upper Diamond Plane (Crisp, bold graduation silhouette) */}
                    <polygon
                      points="224,134 308,102 392,134 308,166"
                      fill="#ffffff"
                      stroke="#18181b"
                      strokeWidth="3.2"
                      strokeLinejoin="round"
                    />

                    {/* Raised Center Button Pin */}
                    <ellipse cx="308" cy="134" rx="5" ry="3.8" fill="#18181b" />
                    <ellipse cx="306.5" cy="132.5" rx="1.6" ry="1.2" fill="#ffffff" />

                    {/* Draping Silk Tassel (Arcs over the board edge and hangs freely) */}
                    <g className="mortarboard-tassel">
                      {/* Tassel Braided Cord */}
                      <path
                        d="M 308 134 
                           C 338 137 366 144 374 156 
                           C 382 170 376 195 380 216"
                        fill="none"
                        stroke="#18181b"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                      />
                      {/* Tassel Metal Ring / Band */}
                      <rect x="375" y="216" width="10" height="5" rx="2" fill="#18181b" />
                      {/* Tassel Silk Brush Fringe */}
                      <path
                        d="M 375 221 
                           L 371 254 
                           C 375 257 385 257 389 254 
                           L 385 221 Z"
                        fill="#ffffff"
                        stroke="#18181b"
                        strokeWidth="2.2"
                        strokeLinejoin="round"
                      />
                      {/* Fringe Inked Texture Strands */}
                      <line x1="378" y1="223" x2="376" y2="253" stroke="#18181b" strokeWidth="1.2" />
                      <line x1="382" y1="223" x2="384" y2="253" stroke="#18181b" strokeWidth="1.2" />
                    </g>
                  </g>

                  {/* Face Outline */}
                  <path
                    d="M 255 308 
                       Q 260 370 290 384 
                       Q 310 392 333 384 
                       Q 360 360 361 308 
                       C 361 260 335 250 307 250 
                       C 280 250 255 260 255 308 Z"
                    fill="#ffffff"
                    stroke="#18181b"
                    strokeWidth="3"
                  />

                  {/* Eyebrows */}
                  <path d="M 275 282 Q 288 272 300 280" fill="none" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
                  <path d="M 318 280 Q 330 272 342 282" fill="none" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />

                  {/* Happy Looking Upward-Right Eyes */}
                  <ellipse cx="290" cy="296" rx="6.5" ry="6.5" fill="#ffffff" stroke="#18181b" strokeWidth="1.5" />
                  <g style={{ transform: 'translate3d(calc(var(--mx, 0) * 2.5px), calc(var(--my, 0) * 2px), 0)' }}>
                    <ellipse cx="292" cy="294" rx="3.8" ry="4.5" fill="#18181b" />
                    <circle cx="293" cy="293" r="1.2" fill="#ffffff" />
                  </g>

                  <ellipse cx="332" cy="296" rx="6.5" ry="6.5" fill="#ffffff" stroke="#18181b" strokeWidth="1.5" />
                  <g style={{ transform: 'translate3d(calc(var(--mx, 0) * 2.5px), calc(var(--my, 0) * 2px), 0)' }}>
                    <ellipse cx="334" cy="294" rx="3.8" ry="4.5" fill="#18181b" />
                    <circle cx="335" cy="293" r="1.2" fill="#ffffff" />
                  </g>

                  {/* Beaming Victorious Smile */}
                  <path d="M 310 304 L 314 316 L 309 319" fill="none" stroke="#18181b" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M 292 336 Q 312 358 334 336" fill="none" stroke="#18181b" strokeWidth="3.2" strokeLinecap="round" />
                </g>
              </g>

              {/* ====================================================
                  CENTER TO SKY: THE GRAND SUPERSONIC AIRLINER TAKEOFF
                  Banks upward into the clouds, tracking mouse cursor
                  ==================================================== */}
              <g
                className="takeoff-airliner-group"
                style={{
                  transform: 'translate3d(calc(810px + var(--mx, 0) * 12px), calc(225px + var(--my, 0) * -8px), 0) scale(0.72) rotate(calc(-18deg + var(--mx, 0) * 4deg))',
                  cursor: 'pointer'
                }}
                onClick={() => {
                  sfx.playWhoosh();
                  toast.success('✈️ Flight cleared for takeoff to your dream university!');
                }}
                title="Click to hear engine takeoff!"
              >
                {/* Atmospheric Slipstream Speed Streaks Rushing Past Airliner */}
                <g className="airliner-slipstreams">
                  <line x1="210" y1="-8" x2="160" y2="-8" stroke="#18181b" strokeWidth="2.2" strokeLinecap="round" className="airliner-slipstream-streak" />
                  <line x1="185" y1="28" x2="125" y2="28" stroke="#18181b" strokeWidth="1.8" strokeLinecap="round" className="airliner-slipstream-streak delay-1" />
                  <line x1="-120" y1="112" x2="-175" y2="112" stroke="#18181b" strokeWidth="2" strokeLinecap="round" className="airliner-slipstream-streak delay-2" />
                </g>

                {/* Animated Airframe Group (Flight float physics, wing flex & engine thrust) */}
                <g className="airliner-animated-airframe">
                  {/* ====================================================
                      STARBOARD (RIGHT) HORIZONTAL STABILIZER & ELEVATOR
                      ==================================================== */}
                  <polygon
                    points="-160,10 -198,-12 -184,-14 -148,8"
                    fill="#ffffff"
                    stroke="#18181b"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                  />

                  {/* ====================================================
                      STARBOARD (RIGHT / UPPER) WING & TURBOFAN ENGINE
                      (Intake facing FORWARD +X, Exhaust & Thrust blowing AFT -X)
                      ==================================================== */}
                  <g className="airliner-starboard-wing-assembly">
                    {/* Starboard Wing Airfoil */}
                    <polygon
                      points="10,-5 82,-88 106,-84 50,-5"
                      fill="#ffffff"
                      stroke="#18181b"
                      strokeWidth="2.8"
                      strokeLinejoin="round"
                    />
                    {/* Starboard Blended Winglet (Raked Sharklet) */}
                    <path
                      d="M 82 -88 
                         C 84 -98 94 -98 96 -90 
                         L 106 -84 Z"
                      fill="#ffffff"
                      stroke="#18181b"
                      strokeWidth="2.2"
                      strokeLinejoin="round"
                    />
                    {/* Starboard Green Navigation Beacon */}
                    <circle cx="94" cy="-94" r="3.2" fill="#22c55e" className="aviation-beacon-green" />
                    <circle cx="94" cy="-94" r="1.4" fill="#ffffff" />

                    {/* Starboard Engine Pylon Mounting */}
                    <polygon points="42,-34 48,-42 56,-42 50,-34" fill="#e4e4e7" stroke="#18181b" strokeWidth="1.8" />

                    {/* Starboard Turbofan Engine Nacelle (Correct Orientation: Intake at +X, Exhaust at -X) */}
                    <g className="starboard-engine-nacelle">
                      {/* Engine Cowling Body (Tapering from front intake at x=62 to aft exhaust at x=22) */}
                      <path
                        d="M 62 -55 
                           C 55 -55 26 -53 22 -48 
                           C 26 -43 55 -41 62 -41 
                           Z"
                        fill="#ffffff"
                        stroke="#18181b"
                        strokeWidth="2.2"
                        strokeLinejoin="round"
                      />
                      {/* Front Air Intake Rim (Facing Forward towards Nose / +X) */}
                      <ellipse cx="62" cy="-48" rx="3.5" ry="7.5" fill="#18181b" />
                      <ellipse cx="62" cy="-48" rx="1.5" ry="3" fill="#ffffff" />

                      {/* Scalloped Acoustic Chevrons on Aft Exhaust Rim (Facing Tail / -X) */}
                      <path
                        d="M 22 -54 L 18 -51 L 22 -48 L 18 -45 L 22 -42"
                        fill="none"
                        stroke="#18181b"
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                      />

                      {/* Starboard Jet Thrust Plume & Shock Wave (Blowing Aft toward -X / Tail) */}
                      <g className="jet-thrust-plume-stbd">
                        <polygon points="20,-48 4,-45 -12,-48 4,-51" fill="rgba(24,24,27,0.14)" stroke="rgba(24,24,27,0.35)" strokeWidth="1.2" />
                        <line x1="20" y1="-50" x2="-22" y2="-52" stroke="rgba(24,24,27,0.3)" strokeWidth="1.4" strokeDasharray="4 3" />
                        <line x1="20" y1="-46" x2="-22" y2="-44" stroke="rgba(24,24,27,0.3)" strokeWidth="1.4" strokeDasharray="4 3" />
                      </g>
                    </g>
                  </g>

                  {/* ====================================================
                      MAIN FUSELAGE (DREAMLINER AERODYNAMIC SCULPTED PROFILE)
                      ==================================================== */}
                  <g className="airliner-main-fuselage">
                    {/* Fuselage Outer Shell Contour */}
                    <path
                      d="M 125 -16 
                         C 148 -14 172 -2 178 12 
                         C 178 26 150 38 115 42 
                         L -135 42 
                         C -178 42 -200 32 -212 18 
                         C -202 8 -165 4 -128 4 
                         L 125 -16 Z"
                      fill="#ffffff"
                      stroke="#18181b"
                      strokeWidth="3.2"
                      strokeLinejoin="round"
                    />

                    {/* Underbelly 3D Shading & Cargo Panels */}
                    <path
                      d="M 135 28 
                         C 115 37 40 42 -135 42 
                         C -170 42 -190 35 -202 24 
                         C -180 32 -100 36 20 36 
                         C 78 36 116 32 135 28 Z"
                      fill="#f4f4f5"
                    />
                    {/* Forward Cargo Door */}
                    <rect x="42" y="27" width="22" height="11" rx="2" fill="none" stroke="rgba(24,24,27,0.4)" strokeWidth="1.2" />
                    {/* Aft Cargo Door */}
                    <rect x="-68" y="27" width="20" height="11" rx="2" fill="none" stroke="rgba(24,24,27,0.4)" strokeWidth="1.2" />

                    {/* Aerodynamic Airline Livery Cheatline (Flagship Speed Ribbon) */}
                    <path
                      d="M 158 12 
                         C 120 22 30 24 -145 24 
                         L -145 27.5 
                         C 30 27.5 120 25.5 158 12 Z"
                      fill="#18181b"
                    />
                    <path
                      d="M 142 18 
                         C 105 26 30 29 -140 29"
                      fill="none"
                      stroke="rgba(24,24,27,0.25)"
                      strokeWidth="1.2"
                    />

                    {/* Radome Nose Seam & Pitot Static Tube Sensors */}
                    <path d="M 160 0 C 163 6 160 14 158 18" fill="none" stroke="rgba(24,24,27,0.3)" strokeWidth="1.2" />
                    <line x1="174" y1="8" x2="183" y2="8" stroke="#18181b" strokeWidth="1.5" strokeLinecap="round" />
                    <line x1="171" y1="14" x2="178" y2="14" stroke="#18181b" strokeWidth="1.4" strokeLinecap="round" />

                    {/* Multi-Pane Cockpit Visor (Captain & First Officer Windows with Specular Glare) */}
                    <g className="cockpit-flight-deck-windows">
                      <polygon points="140,-4 162,6 150,11 132,3" fill="#18181b" stroke="#18181b" strokeWidth="1.4" strokeLinejoin="round" />
                      {/* Center Window Mullion Frame */}
                      <line x1="148" y1="1" x2="143" y2="8" stroke="#ffffff" strokeWidth="1.4" />
                      {/* Eyebrow / Observation Window */}
                      <polygon points="128,2 135,2 131,6 126,5" fill="#18181b" />
                      {/* Specular Glare Reflection Streak */}
                      <line x1="144" y1="-1" x2="157" y2="5" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" />
                    </g>

                    {/* Passenger Entry Boarding Doors */}
                    {/* Door 1L (Forward Entrance) */}
                    <rect x="108" y="-7" width="14" height="28" rx="3.5" fill="#ffffff" stroke="#18181b" strokeWidth="1.8" />
                    <rect x="112" y="-2" width="6" height="8" rx="2" fill="#18181b" />
                    <line x1="120" y1="9" x2="120" y2="13" stroke="#18181b" strokeWidth="1.2" strokeLinecap="round" />

                    {/* Door 2L (Aft Service Entrance) */}
                    <rect x="-98" y="2" width="13" height="26" rx="3.5" fill="#ffffff" stroke="#18181b" strokeWidth="1.6" />
                    <rect x="-94" y="6" width="5" height="7" rx="1.8" fill="#18181b" />

                    {/* Passenger Cabin Windows (Modern Dreamliner Oval Windows with Glare Dots) */}
                    <g className="passenger-cabin-windows">
                      {[-82, -64, -46, -28, -10, 8, 26, 44, 62, 80, 96].map((wx, i) => (
                        <g key={i} transform={`translate(${wx}, 7)`}>
                          <rect x="0" y="0" width="7" height="9.5" rx="3.5" fill="#18181b" />
                          <circle cx="2.2" cy="2.5" r="1" fill="#ffffff" />
                        </g>
                      ))}
                    </g>

                    {/* Dorsal (Top) Anti-Collision Flashing Red Beacon */}
                    <circle cx="5" cy="-17" r="3" fill="#ef4444" className="aviation-beacon-red" />
                    <circle cx="5" cy="-17" r="1.2" fill="#ffffff" />

                    {/* Ventral (Belly) Anti-Collision Flashing Red Beacon */}
                    <circle cx="-15" cy="43" r="3" fill="#ef4444" className="aviation-beacon-red" />
                    <circle cx="-15" cy="43" r="1.2" fill="#ffffff" />
                  </g>

                  {/* ====================================================
                      VERTICAL STABILIZER & EMPENNAGE (NPATHWAYS TAIL FIN)
                      ==================================================== */}
                  <g className="airliner-tail-empennage">
                    {/* Vertical Tail Fin Surface */}
                    <polygon
                      points="-128,4 -185,-75 -148,-75 -92,4"
                      fill="#ffffff"
                      stroke="#18181b"
                      strokeWidth="3.2"
                      strokeLinejoin="round"
                    />
                    {/* Rudder Hinge Seam Line */}
                    <line x1="-146" y1="-72" x2="-98" y2="4" stroke="rgba(24,24,27,0.4)" strokeWidth="1.5" strokeDasharray="5 3" />
                    {/* Top Antenna Fairing */}
                    <rect x="-175" y="-77" width="22" height="3" rx="1.5" fill="#18181b" />

                    {/* Official NPathways Compass Rose Tail Livery */}
                    <g className="tail-livery-compass">
                      <circle cx="-146" cy="-42" r="12" fill="#ffffff" stroke="#18181b" strokeWidth="2.2" />
                      {/* Compass Star Points */}
                      <polygon points="-146,-51 -142,-42 -146,-45 -150,-42" fill="#18181b" />
                      <polygon points="-146,-33 -142,-42 -146,-39 -150,-42" fill="#ffffff" stroke="#18181b" strokeWidth="1.2" />
                      <polygon points="-137,-42 -146,-40 -143,-42 -146,-44" fill="#18181b" />
                      <polygon points="-155,-42 -146,-40 -149,-42 -146,-44" fill="#18181b" />
                    </g>

                    {/* Port Horizontal Stabilizer & Elevator (Foreground Tailplane) */}
                    <polygon
                      points="-165,18 -208,36 -195,38 -150,22"
                      fill="#ffffff"
                      stroke="#18181b"
                      strokeWidth="2.6"
                      strokeLinejoin="round"
                    />

                    {/* APU (Auxiliary Power Unit) Exhaust Hole at Tail Tip */}
                    <ellipse cx="-212" cy="18" rx="2.5" ry="3.5" fill="#18181b" />
                  </g>

                  {/* ====================================================
                      PORT (LEFT / FOREGROUND) WING WITH AERODYNAMIC LIFT FLEX
                      (Sleek proportioned span keeping well clear of ground runway)
                      ==================================================== */}
                  <g className="airliner-wing-flex-port">
                    {/* Main Swept Supercritical Wing */}
                    <path
                      d="M 18 36 
                         L -108 82 
                         C -114 85 -118 80 -115 72 
                         L -95 68 
                         L -38 40 Z"
                      fill="#ffffff"
                      stroke="#18181b"
                      strokeWidth="3.2"
                      strokeLinejoin="round"
                    />

                    {/* Blended Winglet (Graceful Upward-Raked Sharklet) */}
                    <path
                      d="M -108 82 
                         C -114 84 -120 78 -118 68 
                         C -116 60 -110 63 -106 72 Z"
                      fill="#ffffff"
                      stroke="#18181b"
                      strokeWidth="2.6"
                      strokeLinejoin="round"
                    />

                    {/* 3 Underwing Flap Track Canoe Fairing Pods */}
                    <polygon points="-22,40 -34,54 -30,56 -18,40" fill="#ffffff" stroke="#18181b" strokeWidth="1.8" strokeLinejoin="round" />
                    <polygon points="-50,50 -64,64 -60,66 -46,50" fill="#ffffff" stroke="#18181b" strokeWidth="1.8" strokeLinejoin="round" />
                    <polygon points="-78,60 -92,74 -88,76 -74,60" fill="#ffffff" stroke="#18181b" strokeWidth="1.8" strokeLinejoin="round" />

                    {/* Leading Edge Slat Extension Seam */}
                    <line x1="10" y1="40" x2="-100" y2="80" stroke="rgba(24,24,27,0.3)" strokeWidth="1.4" />

                    {/* Port Wingtip Red Navigation Light (Blinks) */}
                    <circle cx="-114" cy="74" r="3.4" fill="#ef4444" className="aviation-beacon-red" />
                    <circle cx="-114" cy="74" r="1.4" fill="#ffffff" />

                    {/* Port Wingtip High-Intensity White Strobe (Double Flash) */}
                    <circle cx="-116" cy="68" r="2.6" fill="#ffffff" stroke="#18181b" strokeWidth="1" className="aviation-strobe-white" />
                  </g>

                  {/* ====================================================
                      PORT HIGH-BYPASS TURBOFAN JET ENGINE (ROLLS-ROYCE / GENX STYLE)
                      (Intake facing FORWARD +X, Exhaust & Thrust blowing AFT -X)
                      ==================================================== */}
                  <g className="port-turbofan-engine-assembly">
                    {/* Heavy Aerodynamic Engine Pylon Strut */}
                    <polygon points="-44,44 -38,54 -28,54 -32,44" fill="#e4e4e7" stroke="#18181b" strokeWidth="2" strokeLinejoin="round" />

                    {/* Engine Nacelle Cowling Body (Tapering from front intake at x=-15 to aft exhaust at x=-68) */}
                    <path
                      d="M -15 53 
                         C -24 53 -62 55 -68 62 
                         C -62 69 -24 71 -15 71 Z"
                      fill="#ffffff"
                      stroke="#18181b"
                      strokeWidth="2.6"
                      strokeLinejoin="round"
                    />

                    {/* Front Turbofan Air Intake Cowl & Titanium Fan Blades (Facing Forward towards Nose / +X) */}
                    <ellipse cx="-15" cy="62" rx="4.8" ry="10" fill="#18181b" />
                    <ellipse cx="-15" cy="62" rx="2" ry="3.8" fill="#ffffff" />
                    <path d="M -15 54 Q -14 62 -15 70" fill="none" stroke="#ffffff" strokeWidth="1.2" />

                    {/* Acoustic Chevrons (Scalloped Noise-Reduction Teeth on Exhaust Rim facing -X / Tail) */}
                    <path
                      d="M -68 54 L -73 57 L -68 60 L -73 63 L -68 66 L -73 69 L -68 70"
                      fill="none"
                      stroke="#18181b"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />

                    {/* Supersonic Thrust Plume & Shock Diamonds (Blowing Aft toward -X / Tail) */}
                    <g className="jet-thrust-plume">
                      {/* Shock Diamond 1 */}
                      <polygon points="-72,62 -90,57 -108,62 -90,67" fill="rgba(24,24,27,0.18)" stroke="#18181b" strokeWidth="1.4" />
                      {/* Shock Diamond 2 */}
                      <polygon points="-108,62 -122,58 -136,62 -122,66" fill="rgba(24,24,27,0.08)" stroke="rgba(24,24,27,0.4)" strokeWidth="1.2" strokeDasharray="3 2" />
                      {/* High-Velocity Core Streamers */}
                      <line x1="-70" y1="56" x2="-145" y2="54" stroke="rgba(24,24,27,0.35)" strokeWidth="1.6" strokeDasharray="6 4" />
                      <line x1="-70" y1="68" x2="-145" y2="70" stroke="rgba(24,24,27,0.35)" strokeWidth="1.6" strokeDasharray="6 4" />
                    </g>
                  </g>
                </g>
              </g>

              {/* ====================================================
                  AERODYNAMIC LIFTOFF TRAJECTORY & ENGINE CONTRAILS
                  Smooth supersonic climb curving from runway liftoff into jet engines
                  ==================================================== */}
              <g className="engine-contrail-spirals">
                {/* Runway Liftoff Unstick Point & Tire Smoke Puffs */}
                <g className="runway-liftoff-ground-vortex">
                  {/* Tire unstick billowy smoke puff */}
                  <path
                    d="M 708 395 
                       C 700 386 712 376 724 382 
                       C 730 373 746 373 752 382 
                       C 762 376 774 386 766 395 Z"
                    fill="#ffffff"
                    stroke="#18181b"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  {/* Ground rotation speed marks */}
                  <line x1="680" y1="395" x2="702" y2="395" stroke="#18181b" strokeWidth="2.4" strokeDasharray="4 4" />
                  <line x1="772" y1="395" x2="794" y2="395" stroke="#18181b" strokeWidth="2.4" strokeDasharray="4 4" />
                </g>

                {/* Primary Continuous Contrail Vector (Climbing directly into left engine) */}
                <path
                  d="M 730 380 
                     C 728 345 745 315 774 284"
                  fill="none"
                  stroke="#18181b"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />

                {/* Secondary Aerodynamic Slipstream (Dashed parallel trajectory) */}
                <path
                  d="M 740 384 
                     C 738 352 755 322 784 290"
                  fill="none"
                  stroke="rgba(24,24,27,0.4)"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                />

                {/* Third High-Altitude Trajectory Guide */}
                <path
                  d="M 720 388 
                     C 716 354 732 324 760 294"
                  fill="none"
                  stroke="rgba(24,24,27,0.2)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />

                {/* Dynamic Mid-Air Slipstream Cloud Puffs (Integrated into the vortex curve) */}
                <ellipse cx="736" cy="348" rx="8" ry="5" fill="#ffffff" stroke="#18181b" strokeWidth="1.8" transform="rotate(-15, 736, 348)" />
                <ellipse cx="754" cy="316" rx="9" ry="5.5" fill="#ffffff" stroke="#18181b" strokeWidth="2" transform="rotate(-18, 754, 316)" />

                {/* High-Speed Atmospheric Wind Wisps (Flanking the supersonic climb) */}
                <line x1="786" y1="335" x2="824" y2="322" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
                <line x1="758" y1="360" x2="790" y2="348" stroke="rgba(24,24,27,0.45)" strokeWidth="1.6" strokeDasharray="5 4" strokeLinecap="round" />
              </g>

              {/* Escort Paper Planes in Formation */}
              <g className="escort-paper-planes">
                <g transform="translate(1040, 160) rotate(-22)">
                  <polygon points="28,0 0,14 10,21" fill="#ffffff" stroke="#18181b" strokeWidth="2.2" />
                  <line x1="28" y1="0" x2="10" y2="21" stroke="#18181b" strokeWidth="2" />
                </g>
                <g transform="translate(760, 130) rotate(-16)">
                  <polygon points="24,0 0,12 8,18" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
                  <line x1="24" y1="0" x2="8" y2="18" stroke="#18181b" strokeWidth="1.8" />
                </g>
              </g>

              {/* ====================================================
                  TOP RIGHT: GLOBAL DESTINATIONS & CELESTIAL CLOUD
                  (Positioned in upper corner with generous clearance)
                  ==================================================== */}
              <g className="destination-global-skyline" transform="translate(1090, 35)">
                {/* Cloud Terrace Base */}
                <path
                  d="M 0 115 
                     C 20 88 50 88 70 102 
                     C 90 72 135 68 160 92 
                     C 185 72 230 78 250 102 
                     C 280 88 320 98 340 122 
                     L 0 122 Z"
                  fill="#ffffff"
                  stroke="#18181b"
                  strokeWidth="2.4"
                />
                {/* Collegiate Gothic Spires & Clock Tower Silhouette Doodle */}
                <g transform="translate(60, 22)">
                  <rect x="25" y="25" width="22" height="50" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
                  <polygon points="25,25 36,0 47,25" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
                  <circle cx="36" cy="42" r="5" fill="#ffffff" stroke="#18181b" strokeWidth="1.5" />
                  {/* Side Spire */}
                  <polygon points="55,40 62,15 69,40" fill="#ffffff" stroke="#18181b" strokeWidth="1.8" />
                  <rect x="55" y="40" width="14" height="35" fill="#ffffff" stroke="#18181b" strokeWidth="1.8" />
                </g>
                {/* Global City Silhouette (Arc / Colonnade) */}
                <g transform="translate(180, 36)">
                  <rect x="0" y="20" width="45" height="40" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
                  <path d="M 12 60 L 12 35 Q 22.5 25 33 35 L 33 60" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
                </g>
                {/* Drifting Hot Air Balloon Doodle */}
                <g style={{ transform: 'translate3d(calc(290px + var(--mx, 0) * -8px), calc(15px + var(--my, 0) * -6px), 0)' }}>
                  <path d="M 0 20 C -15 0 0 -22 15 -22 C 30 -22 45 0 30 20 L 22 26 L 8 26 Z" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
                  <rect x="11" y="30" width="8" height="6" fill="#ffffff" stroke="#18181b" strokeWidth="1.5" />
                  <line x1="8" y1="26" x2="11" y2="30" stroke="#18181b" strokeWidth="1.2" />
                  <line x1="22" y1="26" x2="19" y2="30" stroke="#18181b" strokeWidth="1.2" />
                </g>
                {/* Destination Banner */}
                <g transform="translate(70, 115)">
                  <rect x="0" y="0" width="200" height="24" rx="12" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
                  <text x="100" y="16" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="9.5" fontWeight="900" fill="#18181b" letterSpacing="0.8">THE WORLD IS YOUR CAMPUS</text>
                </g>
              </g>

              {/* Radiant Celebration Stars in Sky */}
              <g className="celebration-sky-stars">
                <g transform="translate(460, 45)">
                  <circle cx="0" cy="0" r="16" fill="none" stroke="#18181b" strokeWidth="2" strokeDasharray="3 3" />
                  <line x1="0" y1="-24" x2="0" y2="24" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
                  <line x1="-24" y1="0" x2="24" y2="0" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
                </g>
                <circle cx="750" cy="80" r="4" fill="#18181b" />
                <circle cx="880" cy="60" r="3" fill="#18181b" />
                <circle cx="670" cy="110" r="3" fill="#18181b" />
              </g>
            </svg>

          </div>
        </section>

        {/* ----------------------------------------------------
            SECTION 6: IT'S YOUR TIME TO CHASE YOUR DREAM!
            The Grand Motivational Finale & Ascent
            ---------------------------------------------------- */}
        <section id="section-chase" className="wig-scroll-section section-chase-scene">
          <div className="wig-chase-stage-arena">

            {/* Narrative Header */}
            <div className="chase-narrative-header">
              <span className="chase-badge-pill">THE FINALE · YOUR MOMENT</span>
              <h2 className="chase-main-title">
                It's Your Time to Chase Your Dream!
              </h2>
              <p className="chase-main-subtitle">
                The map is drawn. The stars are aligned. Take the leap.
              </p>
              <p className="chase-pathway-caption">
                You brought the curiosity. We helped find the compass. Every great journey begins with a choice—step forward into your tomorrow.
              </p>
            </div>

            {/* SVG: Grand Hand-Drawn "Chase Your Dream" Ascent Art */}
            <svg viewBox="0 0 1440 680" className="chase-dream-full-svg">
              {/* Floor Horizon Line with Inked Track Dash */}
              <line x1="40" y1="580" x2="1400" y2="580" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" />
              <line x1="40" y1="586" x2="1400" y2="586" stroke="rgba(24,24,27,0.15)" strokeWidth="1.5" strokeDasharray="6 6" />

              {/* ====================================================
                  LEFT: THE ASTRONOMICAL "TIME IS NOW" CHRONOMETER & STARTPAD
                  ==================================================== */}
              <g className="chase-start-chronometer-zone" transform="translate(130, 500)">
                {/* Antique Pocket Watch Body */}
                <circle cx="0" cy="0" r="48" fill="#ffffff" stroke="#18181b" strokeWidth="2.8" />
                <circle cx="0" cy="0" r="41" fill="none" stroke="rgba(24,24,27,0.25)" strokeWidth="1.2" strokeDasharray="3 3" />
                <circle cx="0" cy="0" r="36" fill="none" stroke="rgba(24,24,27,0.15)" strokeWidth="1" />
                
                {/* Watch Crown & Key Loop */}
                <rect x="-7" y="-55" width="14" height="8" rx="2" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
                <circle cx="0" cy="-62" r="8" fill="none" stroke="#18181b" strokeWidth="2.4" />
                <line x1="-4" y1="-51" x2="4" y2="-51" stroke="#18181b" strokeWidth="1.5" />

                {/* Roman Numeral Markers */}
                <text x="0" y="-25" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="8.5" fontWeight="900" fill="#18181b">XII</text>
                <text x="27" y="3" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="8.5" fontWeight="900" fill="#18181b">III</text>
                <text x="0" y="31" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="8.5" fontWeight="900" fill="#18181b">VI</text>
                <text x="-27" y="3" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="8.5" fontWeight="900" fill="#18181b">IX</text>

                {/* Internal Mechanism Gears Silhouette */}
                <circle cx="12" cy="12" r="10" fill="none" stroke="rgba(24,24,27,0.2)" strokeWidth="1.4" strokeDasharray="2 2" />
                <circle cx="-10" cy="14" r="7" fill="none" stroke="rgba(24,24,27,0.2)" strokeWidth="1.2" strokeDasharray="2 2" />

                {/* Hands pointing straight to "NOW" */}
                <line x1="0" y1="0" x2="16" y2="-18" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" />
                <line x1="0" y1="0" x2="-14" y2="-8" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
                <circle cx="0" cy="0" r="4.5" fill="#18181b" />
                <circle cx="0" cy="0" r="1.5" fill="#ffffff" />

                {/* Central "NOW" Pill Badge */}
                <rect x="-24" y="-10" width="48" height="18" rx="9" fill="#18181b" />
                <text x="0" y="2" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="9" fontWeight="900" fill="#ffffff" letterSpacing="1">NOW</text>

                {/* Base Plaque Label */}
                <g transform="translate(0, 62)">
                  <rect x="-56" y="0" width="112" height="18" rx="4" fill="#ffffff" stroke="#18181b" strokeWidth="1.8" />
                  <text x="0" y="12" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="8.5" fontWeight="900" fill="#18181b" letterSpacing="0.8">THE TIME IS NOW</text>
                </g>

                {/* Ground Trail Signpost */}
                <g transform="translate(85, 30)">
                  <line x1="0" y1="0" x2="0" y2="50" stroke="#18181b" strokeWidth="2.5" />
                  <polygon points="0,-18 55,-18 62,-9 55,0 0,0" fill="#ffffff" stroke="#18181b" strokeWidth="1.8" />
                  <text x="26" y="-6" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="7" fontWeight="900" fill="#18181b">DREAM BIG ➔</text>
                </g>
              </g>

              {/* Start Track Markings on Ground */}
              <g className="chase-start-line" transform="translate(230, 580)">
                <line x1="0" y1="-10" x2="0" y2="10" stroke="#18181b" strokeWidth="3" />
                <line x1="16" y1="-10" x2="16" y2="10" stroke="#18181b" strokeWidth="3" />
                <text x="8" y="24" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="9" fontWeight="900" fill="rgba(24,24,27,0.45)" letterSpacing="2">START</text>
              </g>

              {/* ====================================================
                  THE MOUNTAIN RIDGE & CELESTIAL STAIRWAY OF AMBITION
                  Sweeping mountain bedrock with contoured hatching & milestone plinths
                  ==================================================== */}
              <g className="chase-mountain-bedrock-stairway">
                {/* Mountain Ridge Under-Shading Bedrock Hatching */}
                <path
                  d="M 230 580 
                     C 380 575 490 520 650 455 
                     C 810 390 950 310 1100 230 
                     L 1100 280 
                     C 950 360 810 440 650 505 
                     C 490 570 380 625 230 625 Z"
                  fill="#f4f4f5"
                />
                {/* Geological Ridge Hatch Lines */}
                <line x1="380" y1="565" x2="365" y2="585" stroke="rgba(24,24,27,0.3)" strokeWidth="1.4" />
                <line x1="450" y1="535" x2="435" y2="560" stroke="rgba(24,24,27,0.3)" strokeWidth="1.4" />
                <line x1="530" y1="500" x2="515" y2="530" stroke="rgba(24,24,27,0.3)" strokeWidth="1.4" />
                <line x1="620" y1="465" x2="605" y2="495" stroke="rgba(24,24,27,0.3)" strokeWidth="1.4" />
                <line x1="720" y1="425" x2="705" y2="455" stroke="rgba(24,24,27,0.3)" strokeWidth="1.4" />
                <line x1="820" y1="385" x2="805" y2="415" stroke="rgba(24,24,27,0.3)" strokeWidth="1.4" />
                <line x1="930" y1="340" x2="915" y2="370" stroke="rgba(24,24,27,0.3)" strokeWidth="1.4" />
                <line x1="1040" y1="290" x2="1025" y2="320" stroke="rgba(24,24,27,0.3)" strokeWidth="1.4" />

                {/* Primary Crest Ridge Line */}
                <path
                  d="M 230 580 
                     C 380 575 490 520 650 455 
                     C 810 390 950 310 1100 230"
                  fill="none"
                  stroke="#18181b"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                {/* Secondary Inked Pathway Guide Ribbons */}
                <path
                  d="M 235 586 
                     C 385 581 495 526 655 461 
                     C 815 396 955 316 1105 236"
                  fill="none"
                  stroke="rgba(24,24,27,0.35)"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                />

                {/* ================================================
                    4 SCULPTED MILESTONE PLINTHS (STORYBOOK DETAIL)
                    ================================================ */}
                {/* Plinth 1: 01 · IGNITE (Ground Launchpad) */}
                <g className="milestone-plinth-1" transform="translate(330, 560)">
                  <polygon points="-44,0 44,0 36,15 -36,15" fill="#ffffff" stroke="#18181b" strokeWidth="2.4" strokeLinejoin="round" />
                  <ellipse cx="0" cy="0" rx="44" ry="10" fill="#ffffff" stroke="#18181b" strokeWidth="2.4" />
                  {/* Torch / Flame Emblem */}
                  <path d="M 0 -8 C 4 -18 -6 -24 0 -32 C 6 -24 -4 -18 0 -8 Z" fill="#18181b" />
                  <rect x="-36" y="-46" width="72" height="18" rx="9" fill="#18181b" />
                  <text x="0" y="-34" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="8" fontWeight="900" fill="#ffffff" letterSpacing="0.8">01 · IGNITE</text>
                </g>

                {/* Plinth 2: 02 · CLARITY (Floating Cloud Stepping Stone) */}
                <g className="milestone-plinth-2" transform="translate(560, 485)">
                  {/* Cloud Pedestal Base */}
                  <path
                    d="M -50 8 
                       C -55 -4 -30 -14 0 -10 
                       C 30 -14 55 -4 50 8 
                       C 40 18 -40 18 -50 8 Z"
                    fill="#ffffff"
                    stroke="#18181b"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                  />
                  {/* Miniature Compass Rose */}
                  <circle cx="0" cy="-4" r="8" fill="none" stroke="#18181b" strokeWidth="1.6" />
                  <polygon points="0,-10 2,-4 0,-6 -2,-4" fill="#18181b" />
                  <polygon points="0,2 2,-4 0,-2 -2,-4" fill="#18181b" />
                  <rect x="-38" y="-36" width="76" height="18" rx="9" fill="#ffffff" stroke="#18181b" strokeWidth="1.8" />
                  <text x="0" y="-24" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="8" fontWeight="900" fill="#18181b" letterSpacing="0.8">02 · CLARITY</text>
                </g>

                {/* Plinth 3: 03 · COURAGE (Crystal Stepping Platform with Lantern) */}
                <g className="milestone-plinth-3" transform="translate(800, 395)">
                  <polygon points="-46,8 0,-8 46,8 0,22" fill="#ffffff" stroke="#18181b" strokeWidth="2.4" strokeLinejoin="round" />
                  <polygon points="-46,8 0,22 0,34 -46,20" fill="#f4f4f5" stroke="#18181b" strokeWidth="2" strokeLinejoin="round" />
                  <polygon points="46,8 0,22 0,34 46,20" fill="#e4e4e7" stroke="#18181b" strokeWidth="2" strokeLinejoin="round" />
                  {/* Little Guiding Lantern */}
                  <g transform="translate(32, -14)">
                    <rect x="-5" y="0" width="10" height="14" rx="2" fill="#ffffff" stroke="#18181b" strokeWidth="1.5" />
                    <polygon points="-7,0 0,-6 7,0" fill="#18181b" />
                    <line x1="0" y1="2" x2="0" y2="12" stroke="#18181b" strokeWidth="1.2" />
                    <circle cx="0" cy="7" r="2" fill="#18181b" />
                  </g>
                  <rect x="-40" y="-36" width="80" height="18" rx="9" fill="#ffffff" stroke="#18181b" strokeWidth="1.8" />
                  <text x="0" y="-24" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="8" fontWeight="900" fill="#18181b" letterSpacing="0.8">03 · COURAGE</text>
                </g>

                {/* Plinth 4: 04 · ASCENT (Celestial Springboard) */}
                <g className="milestone-plinth-4" transform="translate(1010, 300)">
                  <path
                    d="M -45 0 
                       C -30 -16 30 -16 45 0 
                       C 30 16 -30 16 -45 0 Z"
                    fill="#ffffff"
                    stroke="#18181b"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                  {/* Sonic Acceleration Rings */}
                  <ellipse cx="25" cy="-2" rx="10" ry="18" fill="none" stroke="#18181b" strokeWidth="1.6" strokeDasharray="3 3" />
                  <ellipse cx="42" cy="-4" rx="14" ry="24" fill="none" stroke="rgba(24,24,27,0.3)" strokeWidth="1.4" strokeDasharray="4 4" />
                  <rect x="-38" y="-38" width="76" height="18" rx="9" fill="#18181b" />
                  <text x="0" y="-26" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="8" fontWeight="900" fill="#ffffff" letterSpacing="0.8">04 · ASCENT</text>
                </g>
              </g>

              {/* ====================================================
                  CENTER: THE SPRINTING / LEAPING STUDENT (HEROIC STRIDE)
                  Full athletic body completely visible & leaping along the crest
                  ==================================================== */}
              <g
                className="chase-leaping-student"
                style={{ transform: 'translate3d(calc(460px + var(--mx, 0) * 12px), calc(260px + var(--my, 0) * -8px), 0) scale(0.72)' }}
              >
                {/* Magnificent Origami Flight Wings (Unfolding from backpack) */}
                <g className="student-wings-ambition" transform="translate(-10, 10)">
                  {/* Left Main Wing Panel */}
                  <polygon points="170,180 60,70 120,130 90,160 155,185" fill="#ffffff" stroke="#18181b" strokeWidth="2.6" strokeLinejoin="round" />
                  <polygon points="120,130 60,70 150,110" fill="#f4f4f5" stroke="#18181b" strokeWidth="2" strokeLinejoin="round" />
                  <polygon points="90,160 50,140 120,170" fill="#ffffff" stroke="#18181b" strokeWidth="2" strokeLinejoin="round" />
                  {/* Aerodynamic Wing Crease Lines */}
                  <line x1="60" y1="70" x2="170" y2="180" stroke="#18181b" strokeWidth="2" />
                  <line x1="90" y1="160" x2="140" y2="150" stroke="#18181b" strokeWidth="1.6" />
                  {/* Fluttering Feathers / Wind Sparks */}
                  <line x1="45" y1="65" x2="30" y2="55" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
                  <line x1="50" y1="90" x2="35" y2="90" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
                  <line x1="70" y1="45" x2="60" y2="30" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
                </g>

                {/* Back Running Leg: Powerful athletic extension kicking rearward */}
                <g className="student-back-leg">
                  <path
                    d="M 185 240 
                       C 145 270 95 285 50 270 
                       L 45 282 
                       C 95 300 150 282 195 250 Z"
                    fill="#ffffff"
                    stroke="#18181b"
                    strokeWidth="3.2"
                    strokeLinejoin="round"
                  />
                  {/* Back Running Sneaker */}
                  <polygon points="35,270 58,260 62,285 38,288" fill="#18181b" />
                  <ellipse cx="48" cy="275" rx="4" ry="2" fill="#ffffff" />
                  {/* Ground Launch Dust Cloud & Speed Streaks */}
                  <path d="M 30 290 Q 20 282 10 288 Q 5 296 20 298 Z" fill="#ffffff" stroke="#18181b" strokeWidth="1.8" />
                  <line x1="-15" y1="275" x2="15" y2="275" stroke="#18181b" strokeWidth="2" strokeDasharray="5 4" strokeLinecap="round" />
                  <line x1="-5" y1="288" x2="22" y2="288" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
                </g>

                {/* Front Landing / Driving Leg: Bent high in dynamic running stride */}
                <g className="student-front-leg">
                  <path
                    d="M 235 240 
                       C 260 270 290 310 315 350 
                       L 332 340 
                       C 305 300 280 260 250 230 Z"
                    fill="#ffffff"
                    stroke="#18181b"
                    strokeWidth="3.2"
                    strokeLinejoin="round"
                  />
                  {/* Front Sneaker */}
                  <polygon points="315,345 342,335 350,358 322,364" fill="#18181b" />
                  <ellipse cx="332" cy="350" rx="4" ry="2" fill="#ffffff" />
                  {/* Impact Landing Sparks */}
                  <line x1="345" y1="368" x2="355" y2="378" stroke="#18181b" strokeWidth="1.8" strokeLinecap="round" />
                  <line x1="330" y1="372" x2="330" y2="384" stroke="#18181b" strokeWidth="1.8" strokeLinecap="round" />
                </g>

                {/* Student Torso: Athletic hoodie leaning forward into the climb */}
                <path
                  d="M 160 240 
                     C 175 190 200 140 245 125 
                     L 315 135 
                     C 330 175 315 215 255 245 Z"
                  fill="#ffffff"
                  stroke="#18181b"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
                {/* Hoodie Seam & Center Zipper */}
                <path d="M 230 128 Q 275 145 315 135" fill="none" stroke="#18181b" strokeWidth="2.4" />
                <line x1="275" y1="145" x2="245" y2="240" stroke="#18181b" strokeWidth="2.2" strokeLinecap="round" />

                {/* Left Arm: Pumped back in athletic rhythm */}
                <g className="student-sprint-left-arm">
                  <path
                    d="M 195 145 
                       C 155 160 135 185 120 215 
                       L 132 222 
                       C 150 195 170 175 205 160 Z"
                    fill="#ffffff"
                    stroke="#18181b"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  <ellipse cx="123" cy="218" rx="8" ry="6" fill="#18181b" />
                </g>

                {/* Right Arm: Outstretched high and forward towards the Dream Star */}
                <g className="student-reaching-right-arm">
                  <path
                    d="M 300 135 
                       C 350 100 410 55 460 0 
                       L 472 10 
                       C 425 65 365 115 310 148 Z"
                    fill="#ffffff"
                    stroke="#18181b"
                    strokeWidth="3.2"
                    strokeLinejoin="round"
                  />
                  {/* Outstretched Hand with Reaching Fingers */}
                  <g transform="translate(468, 2) rotate(-35)">
                    <ellipse cx="0" cy="0" rx="9" ry="7" fill="#ffffff" stroke="#18181b" strokeWidth="2.4" />
                    <line x1="6" y1="-5" x2="16" y2="-10" stroke="#18181b" strokeWidth="2.2" strokeLinecap="round" />
                    <line x1="8" y1="-1" x2="20" y2="-4" stroke="#18181b" strokeWidth="2.2" strokeLinecap="round" />
                    <line x1="7" y1="3" x2="19" y2="2" stroke="#18181b" strokeWidth="2.2" strokeLinecap="round" />
                    <line x1="5" y1="6" x2="15" y2="8" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
                  </g>
                </g>

                {/* Student Head (Tilted proudly toward the True North Star) */}
                <g
                  className="student-chase-head"
                  transform="translate(245, 25)"
                >
                  {/* Windblown Wavy Hair */}
                  <path
                    d="M -30 20 
                       C -60 15 -75 -25 -50 -55 
                       C -40 -80 0 -85 25 -65 
                       C 45 -85 85 -65 80 -30 
                       C 95 0 80 35 60 45 
                       C 45 55 35 50 30 35 Z"
                    fill="#18181b"
                    stroke="#18181b"
                    strokeWidth="2.5"
                  />

                  {/* Face Outline */}
                  <path
                    d="M -20 20 
                       Q -15 75 15 88 
                       Q 35 95 55 85 
                       Q 75 60 78 15 
                       C 78 -25 55 -35 25 -35 
                       C 0 -35 -20 -25 -20 20 Z"
                    fill="#ffffff"
                    stroke="#18181b"
                    strokeWidth="3"
                  />

                  {/* Confident, Jubilant Brows */}
                  <path d="M 5 0 Q 18 -10 32 -2" fill="none" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />
                  <path d="M 45 -2 Q 58 -10 70 0" fill="none" stroke="#18181b" strokeWidth="3" strokeLinecap="round" />

                  {/* Bright Looking Eyes Tracking the Star */}
                  <ellipse cx="20" cy="14" rx="6" ry="6" fill="#ffffff" stroke="#18181b" strokeWidth="1.5" />
                  <g style={{ transform: 'translate3d(calc(var(--mx, 0) * 2.5px), calc(var(--my, 0) * 2px), 0)' }}>
                    <ellipse cx="22" cy="12" rx="3.5" ry="4" fill="#18181b" />
                    <circle cx="23" cy="11" r="1.2" fill="#ffffff" />
                  </g>

                  <ellipse cx="58" cy="14" rx="6" ry="6" fill="#ffffff" stroke="#18181b" strokeWidth="1.5" />
                  <g style={{ transform: 'translate3d(calc(var(--mx, 0) * 2.5px), calc(var(--my, 0) * 2px), 0)' }}>
                    <ellipse cx="60" cy="12" rx="3.5" ry="4" fill="#18181b" />
                    <circle cx="61" cy="11" r="1.2" fill="#ffffff" />
                  </g>

                  {/* Victorious Thrilled Smile */}
                  <path d="M 38 22 L 42 32 L 37 35" fill="none" stroke="#18181b" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M 22 48 Q 42 70 65 48" fill="none" stroke="#18181b" strokeWidth="3.2" strokeLinecap="round" />
                </g>
              </g>

              {/* ====================================================
                  RIGHT SKY: THE CELESTIAL ROTUNDA OF TRUE NORTH & DREAM STAR
                  "The Portal to your World of Possibility"
                  ==================================================== */}
              <g className="chase-celestial-portal" transform="translate(1120, 60)">
                {/* Multi-Tiered Cloud Terrace Base */}
                <path
                  d="M -50 185 
                     C -20 155 25 155 55 172 
                     C 80 138 135 132 165 158 
                     C 195 132 250 138 275 168 
                     C 305 148 355 158 375 188 
                     L -50 188 Z"
                  fill="#ffffff"
                  stroke="#18181b"
                  strokeWidth="2.6"
                />

                {/* Grand Classical Portal Gateway Columns */}
                {/* Left Column Pair */}
                <rect x="20" y="24" width="18" height="152" fill="#ffffff" stroke="#18181b" strokeWidth="2.4" />
                <line x1="26" y1="24" x2="26" y2="176" stroke="rgba(24,24,27,0.3)" strokeWidth="1.2" />
                <line x1="32" y1="24" x2="32" y2="176" stroke="rgba(24,24,27,0.3)" strokeWidth="1.2" />
                <rect x="14" y="14" width="30" height="10" rx="2" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
                <rect x="14" y="176" width="30" height="10" rx="2" fill="#ffffff" stroke="#18181b" strokeWidth="2" />

                {/* Right Column Pair */}
                <rect x="222" y="24" width="18" height="152" fill="#ffffff" stroke="#18181b" strokeWidth="2.4" />
                <line x1="228" y1="24" x2="228" y2="176" stroke="rgba(24,24,27,0.3)" strokeWidth="1.2" />
                <line x1="234" y1="24" x2="234" y2="176" stroke="rgba(24,24,27,0.3)" strokeWidth="1.2" />
                <rect x="216" y="14" width="30" height="10" rx="2" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
                <rect x="216" y="176" width="30" height="10" rx="2" fill="#ffffff" stroke="#18181b" strokeWidth="2" />

                {/* Classical Archway Pediment & Laurel Frieze */}
                <path d="M 12 14 L 130 -28 L 248 14 Z" fill="#ffffff" stroke="#18181b" strokeWidth="2.8" strokeLinejoin="round" />
                <path d="M 38 24 Q 130 -18 222 24" fill="none" stroke="#18181b" strokeWidth="2.6" />
                <text x="130" y="-4" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="8.5" fontWeight="900" fill="#18181b" letterSpacing="1.2">THE WORLD AWAITS</text>

                {/* Open French Portal Doors Swung Wide */}
                <polygon points="38,26 8,42 8,174 38,168" fill="#ffffff" stroke="#18181b" strokeWidth="2" strokeDasharray="3 3" />
                <polygon points="222,26 252,42 252,174 222,168" fill="#ffffff" stroke="#18181b" strokeWidth="2" strokeDasharray="3 3" />

                {/* Inside Portal: Radial Stardust Celestial Beams */}
                <line x1="130" y1="80" x2="55" y2="165" stroke="rgba(24,24,27,0.3)" strokeWidth="1.5" strokeDasharray="4 4" />
                <line x1="130" y1="80" x2="205" y2="165" stroke="rgba(24,24,27,0.3)" strokeWidth="1.5" strokeDasharray="4 4" />
                <line x1="130" y1="80" x2="130" y2="175" stroke="rgba(24,24,27,0.3)" strokeWidth="1.5" strokeDasharray="4 4" />

                {/* ================================================
                    THE GIANT RADIANT DREAM STAR (PULSING & INTERACTIVE)
                    ================================================ */}
                <g
                  className="giant-radiant-dream-star"
                  style={{
                    transform: 'translate3d(calc(130px + var(--mx, 0) * -10px), calc(78px + var(--my, 0) * -8px), 0)',
                    cursor: 'pointer'
                  }}
                  onClick={() => {
                    sfx.playCelebration();
                    toast.success('✨ Your True North is unlocked! Go chase your dream!');
                  }}
                  title="Click your Dream Star!"
                >
                  {/* Concentric Astronomical Astrolabe Rings */}
                  <circle cx="0" cy="0" r="46" fill="none" stroke="rgba(24,24,27,0.2)" strokeWidth="1.5" strokeDasharray="4 4" />
                  <circle cx="0" cy="0" r="34" fill="#ffffff" stroke="#18181b" strokeWidth="2.2" />
                  <circle cx="0" cy="0" r="28" fill="none" stroke="rgba(24,24,27,0.25)" strokeWidth="1" strokeDasharray="2 2" />
                  
                  {/* Primary 8-Point Star Beacons */}
                  <line x1="0" y1="-56" x2="0" y2="56" stroke="#18181b" strokeWidth="3.4" strokeLinecap="round" />
                  <line x1="-56" y1="0" x2="56" y2="0" stroke="#18181b" strokeWidth="3.4" strokeLinecap="round" />
                  <line x1="-38" y1="-38" x2="38" y2="38" stroke="#18181b" strokeWidth="2.4" strokeLinecap="round" />
                  <line x1="-38" y1="38" x2="38" y2="-38" stroke="#18181b" strokeWidth="2.4" strokeLinecap="round" />

                  {/* Inner Sparkling Star Core */}
                  <polygon points="0,-18 5,-5 18,0 5,5 0,18 -5,5 -18,0 -5,-5" fill="#18181b" />
                  <circle cx="0" cy="0" r="4" fill="#ffffff" />

                  {/* Orbiting Celestial Sparkles */}
                  <circle cx="42" cy="-24" r="3" fill="#18181b" />
                  <circle cx="-38" cy="28" r="2.8" fill="#18181b" />
                  <circle cx="32" cy="36" r="2.2" fill="#18181b" />
                </g>

                {/* Antique Navigator's Telescope on Tripod (Beside Gateway) */}
                <g className="navigator-telescope" transform="translate(-15, 125)">
                  {/* Tripod Legs */}
                  <line x1="0" y1="20" x2="-18" y2="60" stroke="#18181b" strokeWidth="2.2" strokeLinecap="round" />
                  <line x1="0" y1="20" x2="0" y2="60" stroke="#18181b" strokeWidth="2.2" strokeLinecap="round" />
                  <line x1="0" y1="20" x2="16" y2="60" stroke="#18181b" strokeWidth="2.2" strokeLinecap="round" />
                  <circle cx="0" cy="20" r="3" fill="#18181b" />
                  {/* Brass Telescope Barrel (Pointed at 35° into Cosmos) */}
                  <g transform="rotate(-36, 0, 18)">
                    <rect x="-8" y="14" width="38" height="8" rx="2" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
                    <rect x="22" y="13" width="12" height="10" rx="1.5" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
                    <circle cx="34" cy="18" r="4" fill="#18181b" />
                    <line x1="38" y1="18" x2="52" y2="18" stroke="rgba(24,24,27,0.4)" strokeWidth="1.5" strokeDasharray="3 3" />
                  </g>
                </g>

                {/* Banner Below Gateway */}
                <g transform="translate(26, 186)">
                  <rect x="0" y="0" width="208" height="26" rx="13" fill="#ffffff" stroke="#18181b" strokeWidth="2.2" />
                  <text x="104" y="17" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="10" fontWeight="900" fill="#18181b" letterSpacing="1.2">YOUR TRUE NORTH</text>
                </g>
              </g>

              {/* ====================================================
                  SKY DOODLES, CONSTELLATIONS & FLIGHT PAPER PLANES
                  ==================================================== */}
              <g className="chase-sky-doodles">
                {/* Major Constellation: Star Map with connecting dotted lines */}
                <g className="sky-constellation-ursa" transform="translate(680, 80)">
                  <line x1="0" y1="0" x2="40" y2="20" stroke="rgba(24,24,27,0.35)" strokeWidth="1.2" strokeDasharray="3 3" />
                  <line x1="40" y1="20" x2="90" y2="15" stroke="rgba(24,24,27,0.35)" strokeWidth="1.2" strokeDasharray="3 3" />
                  <line x1="90" y1="15" x2="130" y2="45" stroke="rgba(24,24,27,0.35)" strokeWidth="1.2" strokeDasharray="3 3" />
                  <line x1="130" y1="45" x2="180" y2="35" stroke="rgba(24,24,27,0.35)" strokeWidth="1.2" strokeDasharray="3 3" />
                  <circle cx="0" cy="0" r="3.5" fill="#18181b" />
                  <circle cx="40" cy="20" r="3" fill="#18181b" />
                  <circle cx="90" cy="15" r="3.5" fill="#18181b" />
                  <circle cx="130" cy="45" r="3" fill="#18181b" />
                  <circle cx="180" cy="35" r="4" fill="#18181b" />
                  <text x="180" y="24" fontFamily="'Patrick Hand', cursive" fontSize="11" fill="rgba(24,24,27,0.5)">Polaris</text>
                </g>

                {/* Flying Paper Plane in Flight Formation */}
                <g
                  style={{ transform: 'translate3d(calc(930px + var(--mx, 0) * 12px), calc(120px + var(--my, 0) * -8px), 0) rotate(-26deg)' }}
                >
                  <polygon points="34,0 0,16 12,24" fill="#ffffff" stroke="#18181b" strokeWidth="2.4" />
                  <line x1="34" y1="0" x2="12" y2="24" stroke="#18181b" strokeWidth="2.2" />
                  {/* Paper Plane Wind Ribbon */}
                  <path d="M 0 16 Q -20 18 -35 12" fill="none" stroke="rgba(24,24,27,0.35)" strokeWidth="1.4" strokeDasharray="3 3" />
                </g>

                {/* Drifting Distant Hot Air Balloon */}
                <g transform="translate(420, 100) scale(0.7)">
                  <path d="M 0 20 C -15 0 0 -22 15 -22 C 30 -22 45 0 30 20 L 22 26 L 8 26 Z" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
                  <rect x="11" y="30" width="8" height="6" fill="#ffffff" stroke="#18181b" strokeWidth="1.5" />
                  <line x1="8" y1="26" x2="11" y2="30" stroke="#18181b" strokeWidth="1.2" />
                  <line x1="22" y1="26" x2="19" y2="30" stroke="#18181b" strokeWidth="1.2" />
                </g>

                {/* Floating Idea Bulb Doodle */}
                <g transform="translate(620, 175) rotate(12)">
                  <path d="M 0 10 C -12 0 -10 -18 0 -22 C 10 -18 12 0 0 10 Z" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
                  <rect x="-4" y="10" width="8" height="6" fill="#ffffff" stroke="#18181b" strokeWidth="1.6" />
                  <line x1="-14" y1="-8" x2="-22" y2="-12" stroke="#18181b" strokeWidth="1.8" strokeLinecap="round" />
                  <line x1="14" y1="-8" x2="22" y2="-12" stroke="#18181b" strokeWidth="1.8" strokeLinecap="round" />
                  <line x1="0" y1="-26" x2="0" y2="-34" stroke="#18181b" strokeWidth="1.8" strokeLinecap="round" />
                </g>

                {/* Radiant Celestial Sparkles */}
                <g transform="translate(360, 210)">
                  <line x1="0" y1="-12" x2="0" y2="12" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
                  <line x1="-12" y1="0" x2="12" y2="0" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
                </g>
                <circle cx="510" cy="180" r="3" fill="#18181b" />
                <circle cx="890" cy="190" r="3" fill="#18181b" />
                <circle cx="1060" cy="110" r="3.5" fill="#18181b" />
              </g>
            </svg>

            {/* ====================================================
                PROPER FINALE CALL-TO-ACTION SECTION
                "Every Great Story Needs a First Step."
                ==================================================== */}
            {/* ====================================================
                CHAPTER 6 FINALE: CREATIVE AIRMAIL DISPATCH (CTA)
                Conversational 3-Field Dispatch: Name, Email & Optional Message
                ==================================================== */}
            <div className="chase-form-zone">
              <div className="dispatch-postcard-container">
                {/* Floating Corner Accent Doodles */}
                <div className="chase-corner-doodle chase-doodle-top-left" aria-hidden="true">
                  <DoodleStar size={36} />
                </div>
                <div className="chase-corner-doodle chase-doodle-top-right" aria-hidden="true">
                  <DoodlePaperPlane size={36} />
                </div>
                <div className="chase-corner-doodle chase-doodle-bottom-left" aria-hidden="true">
                  <DoodleIdeaBulb size={34} />
                </div>
                <div className="chase-corner-doodle chase-doodle-bottom-right" aria-hidden="true">
                  <DoodleCompassRose size={36} />
                </div>

                {/* Hand-Drawn Aerogramme / Airmail Envelope Border Card */}
                <div className="dispatch-postcard-body">
                  {/* Top Bar with Postmark & Postage Stamp */}
                  <div className="dispatch-header-bar">
                    <div className="dispatch-kicker-zone">
                      <span className="dispatch-airmail-pill">✈ AIRMAIL · 1ST CLASS DISPATCH</span>
                    </div>

                    {/* Hand-Drawn Postage Stamp Badge */}
                    <div className="dispatch-postage-stamp-badge">
                      <div className="dispatch-stamp-frame">
                        <DoodlePaperPlane size={18} />
                        <span className="dispatch-stamp-text">TRUE NORTH</span>
                        <span className="dispatch-stamp-val">2027</span>
                      </div>
                      <div className="dispatch-cancellation-postmark">
                        <span className="postmark-ring">NPATHWAYS</span>
                        <span className="postmark-date">CLEARED</span>
                      </div>
                    </div>
                  </div>

                  {/* Editorial Postcard Headline */}
                  <div className="dispatch-card-headline-zone">
                    <h3 className="dispatch-headline">Send a Dispatch to Your Future.</h3>
                    <p className="dispatch-subheadline">
                      No corporate forms or sales bots. Just tell us who you are, where to write back, and whatever is on your mind. A real mentor will read and map your pathway.
                    </p>
                  </div>

                  {!isChaseSubmitted ? (
                    <form className="dispatch-creative-form" onSubmit={handleChaseSubmit}>
                      {/* Conversational Salutation */}
                      <div className="dispatch-letter-salutation">
                        <span className="salutation-text">Dear NPathways Mentor,</span>
                      </div>

                      {/* Field 1: Name */}
                      <div className="dispatch-conversational-row">
                        <label htmlFor="dispatch-input-name" className="dispatch-field-prompt">
                          My name is
                        </label>
                        <div className="dispatch-input-chute">
                          <input
                            id="dispatch-input-name"
                            type="text"
                            required
                            autoComplete="name"
                            className="dispatch-handwritten-input"
                            placeholder="e.g. Maya Sharma"
                            value={chaseForm.name}
                            onChange={(e) => setChaseForm({ ...chaseForm, name: e.target.value })}
                          />
                          <span className="dispatch-ink-underline"></span>
                        </div>
                      </div>

                      {/* Field 2: Email (Mail) */}
                      <div className="dispatch-conversational-row">
                        <label htmlFor="dispatch-input-email" className="dispatch-field-prompt">
                          You can write back to me at
                        </label>
                        <div className="dispatch-input-chute">
                          <input
                            id="dispatch-input-email"
                            type="email"
                            required
                            autoComplete="email"
                            className="dispatch-handwritten-input"
                            placeholder="maya@example.com"
                            value={chaseForm.email}
                            onChange={(e) => setChaseForm({ ...chaseForm, email: e.target.value })}
                          />
                          <span className="dispatch-ink-underline"></span>
                        </div>
                      </div>

                      {/* Field 3: Phone / WhatsApp Number */}
                      <div className="dispatch-conversational-row">
                        <label htmlFor="dispatch-input-phone" className="dispatch-field-prompt">
                          or reach me directly on
                        </label>
                        <div className="dispatch-input-chute">
                          <input
                            id="dispatch-input-phone"
                            type="tel"
                            required
                            autoComplete="tel"
                            className="dispatch-handwritten-input"
                            placeholder="+91 98765 43210 / WhatsApp"
                            value={chaseForm.phone}
                            onChange={(e) => setChaseForm({ ...chaseForm, phone: e.target.value })}
                          />
                          <span className="dispatch-ink-underline"></span>
                        </div>
                      </div>

                      {/* Field 4: Message if they need (Optional) */}
                      <div className="dispatch-conversational-block">
                        <label htmlFor="dispatch-input-message" className="dispatch-field-prompt optional-label">
                          <span>A note on what's on my mind</span>
                          <span className="dispatch-optional-badge">Optional</span>
                        </label>
                        <div className="dispatch-textarea-chute">
                          <textarea
                            id="dispatch-input-message"
                            rows="3"
                            className="dispatch-handwritten-textarea"
                            placeholder="Tell us what you're curious, excited, or stuck on — whether it's choosing a course, studying abroad, scholarships, or simply finding your True North..."
                            value={chaseForm.message}
                            onChange={(e) => setChaseForm({ ...chaseForm, message: e.target.value })}
                          />
                          <div className="dispatch-notebook-lines" aria-hidden="true"></div>
                        </div>
                      </div>

                      {/* Action Footer */}
                      <div className="dispatch-form-actions">
                        <button type="submit" className="dispatch-submit-launch-btn" disabled={isSubmittingChase}>
                          <span className="dispatch-btn-plane-icon">
                            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                              <line x1="22" y1="2" x2="11" y2="13" />
                              <polygon points="22 2 15 22 11 13 2 9 22 2" fill="currentColor" fillOpacity="0.25" />
                            </svg>
                          </span>
                          <span className="dispatch-btn-text">
                            {isSubmittingChase ? 'Launching Dispatch...' : 'Launch My Dispatch ➔'}
                          </span>
                        </button>

                        <button
                          type="button"
                          className="dispatch-replay-story-btn"
                          onClick={() => scrollToSection('section-beginning', 'beginning')}
                          title="Scroll back to Chapter 1"
                        >
                          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                            <path d="M3 3v5h5" />
                          </svg>
                          <span>Replay Story</span>
                        </button>
                      </div>

                      {/* Reassurance Seal */}
                      <div className="dispatch-reassurance-seal">
                        <span className="dispatch-wax-sparkle">✦</span>
                        <span>Free 30-Min Mentorship Session • Direct Personalized Reply • Zero Spam Guarantee</span>
                        <span className="dispatch-wax-sparkle">✦</span>
                      </div>
                    </form>
                  ) : (
                    /* The Stamped Success State */
                    <div className="dispatch-success-stationery">
                      <div className="dispatch-success-wax-stamp">
                        <span className="stamp-check">✓</span>
                        <span className="stamp-label">CLEARED FOR TAKEOFF</span>
                      </div>
                      <h4 className="dispatch-success-headline">Your Dispatch is Flying to Our Mentors!</h4>
                      <p className="dispatch-success-subtext">
                        Thank you, <strong>{chaseForm.name}</strong>. Your note is in the hands of our senior advisors. We will review your aspirations and send a thoughtful, personalized roadmap directly to <strong>{chaseForm.email}</strong> or reach you at <strong>{chaseForm.phone}</strong> within 24 hours.
                      </p>
                      <button
                        type="button"
                        className="dispatch-reset-again-btn"
                        onClick={() => {
                          setIsChaseSubmitted(false);
                          setChaseForm({ name: '', email: '', phone: '', message: '' });
                        }}
                      >
                        <span>Send Another Note</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Visible Hand-Drawn Doodle Button to Services Section */}
              <div className="doodle-services-action-zone">
                <button
                  className="doodle-explore-services-btn"
                  onClick={() => {
                    sfx.playWhoosh();
                    navigate('/services');
                  }}
                  title="Explore All NPathways Plans & Pricing"
                >
                  <div className="doodle-btn-icon-left">
                    <DoodleCompassRose size={22} />
                  </div>
                  <span className="doodle-btn-text">Explore All Services &amp; Packages</span>
                  <div className="doodle-btn-arrow-right">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </div>
                </button>
              </div>
            </div>

            {/* Clean Closing Brand Note (No Bubbles) */}
            <div className="story-closing-message-band">
              <h3 className="story-closing-heading">And that&apos;s where your real story starts.</h3>
              <p className="story-closing-copy">
                Every ambition deserves clarity, and every journey deserves a steady guide.
              </p>
              <p className="story-closing-signature">
                nPathways Global — A Brand of Skillinum Falcon LLP · Beyond Borders. Into Purpose.
              </p>
            </div>

          </div>
        </section>

        {/* ========================================================
            GLOBAL COMMON FOOTER (AT THE END OF THE STORY)
            ======================================================== */}
        <MainSiteFooter />

      </main>

      {/* Floating Sound Toggle */}
      <button
        className="wig-floating-sound-btn"
        onClick={toggleSound}
        title={soundActive ? 'Mute sound effects' : 'Enable sound effects'}
        aria-label="Toggle Sound"
      >
        {soundActive ? (
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#18181b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#888888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <line x1="23" y1="9" x2="17" y2="15" />
            <line x1="17" y1="9" x2="23" y2="15" />
          </svg>
        )}
      </button>
    </div>
  );
};

export default NPathwaysStageStory;
