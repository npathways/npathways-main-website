import React, { useEffect, useRef, useState } from 'react';
import './FigmaCursor.css';

const DARK_SELECTOR = '.confusion-vortex-section, .sec-question-dark, .btn-lets-start, .btn-modal-submit, .hub-cta-btn.primary, .tbl-cta-btn.primary, .item-book-btn, .dispatch-submit-launch-btn';

const getCursorContext = (target) => {
  if (!target || !target.closest) return { mode: 'default', action: '' };

  const textEl = target.closest('input, textarea, select, [contenteditable="true"]');
  if (textEl) {
    if (textEl.id === 'landing-visitor-name') {
      return { mode: 'text', action: "Who's exploring?" };
    }
    if (textEl.tagName === 'TEXTAREA') {
      return { mode: 'text', action: 'Share your thoughts' };
    }
    return { mode: 'text', action: 'Jot it down' };
  }

  const navEl = target.closest('.wig-nav-link, header nav a, header nav button, .wig-header-login-btn');
  if (navEl) {
    const label = (navEl.textContent || '').trim();
    if (/story/i.test(label)) return { mode: 'button', action: 'The Journey' };
    if (/who we are|about/i.test(label)) return { mode: 'button', action: 'Meet the Guides' };
    if (/service/i.test(label)) return { mode: 'button', action: 'Explore Pathways' };
    if (/contact/i.test(label)) return { mode: 'button', action: 'Say Hello' };
    if (/login/i.test(label)) return { mode: 'button', action: 'Portal' };
    return { mode: 'button', action: 'Navigate' };
  }

  if (target.closest('.btn-lets-start')) {
    return { mode: 'button', action: 'Begin Adventure' };
  }

  if (target.closest('.dispatch-submit-launch-btn, .m-dispatch-submit-btn')) {
    return { mode: 'button', action: 'Send Airmail ✈' };
  }

  if (target.closest('.doodle-explore-services-btn')) {
    return { mode: 'button', action: 'See Roadmaps' };
  }

  if (target.closest('.whatsapp-float-btn, .footer-whatsapp-link')) {
    return { mode: 'button', action: 'Chat on WhatsApp' };
  }

  if (target.closest('.wig-floating-sound-btn, .mobile-floating-sound-btn, .landing-sound-footnote')) {
    return { mode: 'button', action: 'Sound Vibe' };
  }

  if (target.closest('.official-acceptance-letter')) {
    return { mode: 'button', action: 'Claim Offer!' };
  }

  if (target.closest('.takeoff-airliner-group')) {
    return { mode: 'button', action: 'Cleared for Takeoff' };
  }

  if (target.closest('.giant-radiant-dream-star')) {
    return { mode: 'button', action: 'True North ✨' };
  }

  if (target.closest('.char-student-interactive-wrapper, .char-counsellor-interactive-wrapper')) {
    return { mode: 'button', action: 'Say Hi!' };
  }

  if (target.closest('.scatter-slot, .cdoodle')) {
    return { mode: 'button', action: 'Sparkle!' };
  }

  if (target.closest('a, button, [role="button"], label')) {
    return { mode: 'button', action: 'Hop In' };
  }

  if (target.closest('.plot-exchange, .wig-opening-headline, .story-closing-message-band')) {
    return { mode: 'story', action: 'Follow the Plot' };
  }

  return { mode: 'default', action: '' };
};

const FigmaCursor = () => {
  const cursorRef = useRef(null);
  const badgeRef = useRef(null);
  const actionRef = useRef(null);
  const [cursorName, setCursorName] = useState(() => {
    try {
      return (localStorage.getItem('npathways_visitor_name') || '').trim() || 'Explorer';
    } catch {
      return 'Explorer';
    }
  });

  useEffect(() => {
    const handleNameChange = (e) => {
      const next = (e?.detail ?? '').trim();
      setCursorName(next || 'Explorer');
    };
    window.addEventListener('npathways-name-change', handleNameChange);
    return () => window.removeEventListener('npathways-name-change', handleNameChange);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isFinePointer = window.matchMedia('(pointer: fine), (any-pointer: fine)').matches;
    const hideNativeCursor = () => {
      document.documentElement.classList.add('has-figma-cursor');
      document.body.classList.add('has-figma-cursor');
    };
    if (isFinePointer) {
      hideNativeCursor();
    }

    const el = cursorRef.current;
    const badgeEl = badgeRef.current;
    const actionEl = actionRef.current;
    if (!el) return;

    let visible = false;
    let lastAction = '';
    let badgeW = badgeEl ? badgeEl.offsetWidth : 130;
    let badgeH = badgeEl ? badgeEl.offsetHeight : 26;
    let winW = window.innerWidth;
    let winH = window.innerHeight;
    let rafId = 0;
    let pending = null;

    const refreshMetrics = () => {
      winW = window.innerWidth;
      winH = window.innerHeight;
      if (badgeEl) {
        badgeW = badgeEl.offsetWidth || 130;
        badgeH = badgeEl.offsetHeight || 26;
      }
    };

    const applyCursorFrame = () => {
      rafId = 0;
      if (!pending) return;
      const { clientX, clientY, rawTarget } = pending;
      pending = null;

      if (!visible) {
        visible = true;
        el.classList.add('is-active');
      }
      el.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`;

      const target =
        rawTarget && rawTarget.closest
          ? rawTarget
          : document.elementFromPoint(clientX, clientY);
      const { mode, action } = getCursorContext(target);
      if (el.dataset.mode !== mode) {
        el.dataset.mode = mode;
      }

      if (actionEl && action !== lastAction) {
        lastAction = action;
        actionEl.textContent = action ? `· ${action}` : '';
        el.classList.toggle('has-action', Boolean(action));
        if (badgeEl) {
          badgeW = badgeEl.offsetWidth || 130;
          badgeH = badgeEl.offsetHeight || 26;
        }
      }

      // Edge/corner awareness: flip badge to opposite side when near screen edges
      el.classList.toggle('flip-x', clientX + badgeW + 24 > winW);
      el.classList.toggle('flip-y', clientY + badgeH + 26 > winH);

      if (target && target.closest && target.closest(DARK_SELECTOR)) {
        el.classList.add('is-on-dark');
      } else {
        el.classList.remove('is-on-dark');
      }
    };

    const updateCursorAt = (clientX, clientY, rawTarget) => {
      pending = { clientX, clientY, rawTarget };
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyCursorFrame);
      }
    };

    if (!isFinePointer) {
      // Show the pointer + name immediately on mobile/touch viewports
      updateCursorAt(
        Math.round(window.innerWidth * 0.72),
        Math.round(window.innerHeight * 0.22),
        null
      );
    }

    const onMouseMove = (e) => {
      hideNativeCursor();
      updateCursorAt(e.clientX, e.clientY, e.target);
    };
    const onMouseDown = () => el.classList.add('is-pressed');
    const onMouseUp = () => el.classList.remove('is-pressed');
    const onMouseLeave = () => {
      if (!isFinePointer) return;
      visible = false;
      el.classList.remove('is-active');
    };

    const onTouchStart = (e) => {
      const touch = e.touches?.[0];
      if (!touch) return;
      el.classList.add('is-pressed');
      updateCursorAt(touch.clientX, touch.clientY, e.target);
    };
    const onTouchMove = (e) => {
      const touch = e.touches?.[0];
      if (!touch) return;
      const hit = document.elementFromPoint(touch.clientX, touch.clientY) || e.target;
      updateCursorAt(touch.clientX, touch.clientY, hit);
    };
    const onTouchEnd = () => el.classList.remove('is-pressed');

    const onMouseOver = (e) => {
      const titled = e.target?.closest?.('[title]');
      if (titled) {
        titled.setAttribute('data-title', titled.getAttribute('title'));
        titled.removeAttribute('title');
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseover', onMouseOver, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('resize', refreshMetrics, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('has-figma-cursor');
      document.body.classList.remove('has-figma-cursor');
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('resize', refreshMetrics);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <div className="figma-custom-cursor" data-mode="default" ref={cursorRef} aria-hidden="true">
      {/* Default / Story Angled Arrow */}
      <svg className="figma-cursor-svg mode-arrow" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M 4 2.5 L 20.5 11.2 L 12.6 13.6 L 9.2 21.5 Z"
          className="cursor-shape-fill"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
      </svg>

      {/* Interactive Button Hand/Pointer */}
      <svg className="figma-cursor-svg mode-hand" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M 9 3.5 C 9 2.4 11 2.4 11 3.5 L 11 10.5 L 12.8 9.4 C 13.7 8.9 14.8 9.4 15 10.4 L 16.5 10.1 C 17.4 9.9 18.2 10.5 18.3 11.4 L 19.3 11.5 C 20.1 11.6 20.7 12.3 20.6 13.2 L 19.7 18.2 C 19.3 20.3 17.5 21.8 15.3 21.8 L 11.5 21.8 C 9.8 21.8 8.3 20.9 7.5 19.4 L 4.8 14.4 C 4.3 13.5 4.8 12.4 5.8 12.2 C 6.6 12 7.4 12.4 7.8 13.1 L 9 14.9 Z"
          className="cursor-shape-fill"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>

      {/* Text Input I-Beam */}
      <svg className="figma-cursor-svg mode-text" width="20" height="24" viewBox="0 0 20 24" fill="none">
        <path
          d="M 6 3 H 14 M 10 3 V 21 M 6 21 H 14"
          className="cursor-ibeam-stroke"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>

      {/* Character + Personalized Name + Contextual Action Pill */}
      <div className="figma-cursor-badge" ref={badgeRef}>
        <svg className="figma-badge-char" viewBox="0 0 24 24" width="16" height="16" fill="none">
          <circle cx="12" cy="12" r="10.5" fill="#ffffff" stroke="#18181b" strokeWidth="1.8" />
          <path d="M 5.5 10 C 7.5 5, 16.5 5, 18.5 10 C 15.5 8, 8.5 8, 5.5 10 Z" fill="#18181b" />
          <circle cx="9.2" cy="12.2" r="1.2" fill="#18181b" />
          <circle cx="14.8" cy="12.2" r="1.2" fill="#18181b" />
          <path d="M 9.2 15.4 Q 12 17.6 14.8 15.4" stroke="#18181b" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span className="figma-badge-name">{cursorName}</span>
        <span className="figma-badge-action" ref={actionRef} />
      </div>
    </div>
  );
};

export default FigmaCursor;
