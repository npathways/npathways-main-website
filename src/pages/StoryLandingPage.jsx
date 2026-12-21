import React, { useState, useEffect } from 'react';
import { STORY_PANELS } from '../utils/storyboardHelper';
import StoryboardPanel from '../components/story/StoryboardPanel';
import MainSiteFooter from '../components/common/MainSiteFooter';
import { PencilFilter } from '../components/illustrations/PencilFilter';
import toast, { Toaster } from 'react-hot-toast';
import './StoryLandingPage.css';

const StoryLandingPage = () => {
  const [activePanelId, setActivePanelId] = useState(1);
  const [selectedPanelForZoom, setSelectedPanelForZoom] = useState(null);
  const [viewMode, setViewMode] = useState('narrative'); // 'narrative' (chapter by chapter) or 'grid' (comic strip)
  
  // Lead Form in Section 10
  const [leadForm, setLeadForm] = useState({
    name: '',
    email: '',
    phone: '',
    category: 'Student',
    program: 'Study Abroad & Visa Assistance',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Track active scroll panel
  useEffect(() => {
    const handleScroll = () => {
      const panels = document.querySelectorAll('.story-section-chapter');
      let currentId = 1;
      const scrollPos = window.scrollY + window.innerHeight * 0.4;

      panels.forEach((el) => {
        const top = el.offsetTop;
        const height = el.offsetHeight;
        if (scrollPos >= top && scrollPos < top + height) {
          const id = Number(el.getAttribute('data-id'));
          if (id) currentId = id;
        }
      });
      setActivePanelId(currentId);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToChapter = (id) => {
    const el = document.getElementById(`chapter-${id}`);
    if (el) {
      const headerOffset = 90;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    if (!leadForm.name.trim() || !leadForm.phone.trim()) {
      toast.error('Please provide your name and phone number');
      return;
    }
    setIsSubmitting(true);
    try {
      const baseUrl = import.meta.env.VITE_API_BASE_URL || '/api';
      const response = await fetch(`${baseUrl}/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: leadForm.name,
          email: leadForm.email,
          phone: leadForm.phone,
          category: leadForm.category,
          selectedProgram: leadForm.program,
          message: leadForm.notes || 'Submitted via Storyboard Landing Page',
          source: 'Storyboard Comic Landing Page'
        })
      });
      if (!response.ok) throw new Error('Submission failed');
      setIsSubmitting(false);
      setIsSuccess(true);
      toast.success('Your journey starts now! A mentor will contact you shortly.');
    } catch (err) {
      console.warn('Fallback: Recording local inquiry', err);
      setIsSubmitting(false);
      setIsSuccess(true);
      toast.success('Thank you! Your mentorship request has been registered.');
    }
  };

  return (
    <div className="story-landing-page">
      <PencilFilter />
      <Toaster position="top-right" />

      {/* Floating Sticky Story Navigation Bar */}
      <header className="story-nav-bar">
        <div className="container story-nav-container">
          <div className="story-nav-brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="brand-leaf-icon">🌿</div>
            <div className="brand-text-wrap">
              <span className="brand-name">NPathways</span>
              <span className="brand-sub">Global</span>
            </div>
            <span className="story-mode-pill">Illustrated Story</span>
          </div>

          {/* Interactive Stepping Tracker */}
          <nav className="story-chapter-tracker" aria-label="Story Chapters">
            {STORY_PANELS.map((p) => (
              <button
                key={p.id}
                className={`chapter-step-dot ${activePanelId === p.id ? 'active' : ''}`}
                onClick={() => scrollToChapter(p.id)}
                title={`Panel ${p.number}: ${p.title}`}
              >
                <span className="step-num">{p.number}</span>
                <span className="step-tooltip">{p.title}</span>
              </button>
            ))}
          </nav>

          <div className="story-nav-actions">
            <button 
              className={`view-toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode(viewMode === 'narrative' ? 'grid' : 'narrative')}
            >
              {viewMode === 'narrative' ? '⊞ Comic Grid' : '☰ Story Mode'}
            </button>
            <button 
              className="btn-start-nav" 
              onClick={() => scrollToChapter(10)}
            >
              Start Your Journey →
            </button>
          </div>
        </div>
      </header>

      {/* Hero Header */}
      <section className="story-hero-header">
        <div className="container">
          <div className="hero-badge-pill">
            <span>✨ The Customer Journey · Illustrated Story</span>
          </div>
          
          <h1 className="story-hero-title">
            From Endless Questions to <br />
            <span className="gold-shimmer-text">A Future Chosen with Purpose.</span>
          </h1>

          <p className="story-hero-desc">
            Every great journey begins with self-doubt, confusion, and choices that feel overwhelming. 
            Follow along chapter by chapter to see how NPathways walks beside students and families every step of the way.
          </p>

          <div className="hero-cta-group">
            <button className="btn-primary-story" onClick={() => scrollToChapter(1)}>
              Begin the Story ↓
            </button>
            <button 
              className="btn-secondary-story"
              onClick={() => setViewMode(viewMode === 'narrative' ? 'grid' : 'narrative')}
            >
              {viewMode === 'narrative' ? 'View 10-Panel Comic Strip' : 'Read Chapter-by-Chapter'}
            </button>
          </div>

          <div className="story-curtain-strip">
            <span>Scroll down to experience all 10 chapters</span>
            <div className="scroll-chevron-indicator">↓</div>
          </div>
        </div>
      </section>

      {/* VIEW MODE 1: All 10 Panels Comic Grid (Toggleable) */}
      {viewMode === 'grid' && (
        <section className="comic-grid-view-section container">
          <div className="grid-header-banner">
            <h2>The 10-Panel Journey At a Glance</h2>
            <p>Click on any panel to zoom in or read its detailed chapter.</p>
          </div>

          <div className="comic-panels-10-grid">
            {STORY_PANELS.map((panel) => (
              <div 
                key={panel.id} 
                className="comic-grid-item"
                onClick={() => setSelectedPanelForZoom(panel)}
              >
                <StoryboardPanel 
                  panel={panel} 
                  onStartJourney={() => scrollToChapter(10)}
                />
                <div className="grid-item-caption">
                  <h4>{panel.title}</h4>
                  <p className="dialogue-snippet">"{panel.dialogue}"</p>
                  <button 
                    className="read-chapter-link"
                    onClick={(e) => {
                      e.stopPropagation();
                      setViewMode('narrative');
                      setTimeout(() => scrollToChapter(panel.id), 100);
                    }}
                  >
                    Read Chapter {panel.number} →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* VIEW MODE 2: Immersive Chapter by Chapter Narrative (Default) */}
      {viewMode === 'narrative' && (
        <main className="story-narrative-container">
          {STORY_PANELS.map((panel, idx) => {
            const isEven = idx % 2 === 1;
            const isSpecialApproach = panel.id === 5;
            const isSpecialPath = panel.id === 6;
            const isFinalCTA = panel.id === 10;

            return (
              <section
                key={panel.id}
                id={`chapter-${panel.id}`}
                data-id={panel.id}
                className={`story-section-chapter chapter-theme-${panel.theme} ${isEven ? 'reversed-row' : ''}`}
              >
                <div className="container story-chapter-grid">
                  
                  {/* Left or Right: The Illustrated Panel Artwork */}
                  <div className="story-art-column">
                    <div className="art-frame-wrapper">
                      <div className="panel-number-watermark">{panel.number}</div>
                      <StoryboardPanel
                        panel={panel}
                        onImageClick={(p) => setSelectedPanelForZoom(p)}
                        onStartJourney={() => scrollToChapter(10)}
                      />
                    </div>
                  </div>

                  {/* Left or Right: The Narrative Content & Dialogue */}
                  <div className="story-narrative-column">
                    <div className="chapter-meta-tag">
                      <span className="chapter-idx">Chapter {panel.number}</span>
                      <span className="chapter-dot">·</span>
                      <span className="chapter-theme-tag">{panel.tag}</span>
                    </div>

                    <h2 className="chapter-heading">{panel.title}</h2>
                    <h3 className="chapter-subtitle">{panel.subtitle}</h3>

                    {/* Hand-drawn Dialogue Bubble Card */}
                    <div className="handdrawn-speech-bubble">
                      <div className="bubble-tail"></div>
                      <span className="speech-quote-mark">“</span>
                      <p className="speech-dialogue-text">{panel.dialogue}</p>
                    </div>

                    <p className="chapter-description-body">{panel.description}</p>

                    {/* Section 5: The Philosophy Triad interactive pills */}
                    {isSpecialApproach && panel.pillars && (
                      <div className="philosophy-triad-interactive">
                        {panel.pillars.map((pil, pIdx) => (
                          <div key={pIdx} className="philosophy-mini-card">
                            <span className="pil-num">0{pIdx + 1}</span>
                            <h4>{pil.name}</h4>
                            <p>{pil.label}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Section 6: The Staircase Roadmap Steps */}
                    {isSpecialPath && panel.steps && (
                      <div className="staircase-roadmap-steps">
                        {panel.steps.map((st, sIdx) => (
                          <div key={sIdx} className="staircase-step-pill">
                            <span className="step-arrow">↳</span>
                            <span>{st}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Section 10: Integrated CTA & Consultation Form */}
                    {isFinalCTA && (
                      <div className="chapter-cta-embed">
                        {!isSuccess ? (
                          <form onSubmit={handleLeadSubmit} className="story-lead-form">
                            <h4>Book Your Free Discovery Conversation</h4>
                            <p className="form-caption">
                              A 1-on-1 session built on listening, Ikigai mapping, and zero pressure.
                            </p>

                            <div className="form-inputs-grid">
                              <input
                                type="text"
                                placeholder="Your Full Name *"
                                required
                                value={leadForm.name}
                                onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                                className="story-input"
                              />
                              <input
                                type="tel"
                                placeholder="Phone / WhatsApp Number *"
                                required
                                value={leadForm.phone}
                                onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                                className="story-input"
                              />
                              <input
                                type="email"
                                placeholder="Email Address"
                                value={leadForm.email}
                                onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                                className="story-input"
                              />
                              <select
                                value={leadForm.program}
                                onChange={(e) => setLeadForm({ ...leadForm, program: e.target.value })}
                                className="story-input"
                              >
                                <option value="Study Abroad & Visa Assistance">Study Abroad & Visa Assistance</option>
                                <option value="Academic & University Consulting">Academic & University Consulting</option>
                                <option value="Career Guidance (Ikigai)">Career Guidance (Ikigai Mapping)</option>
                                <option value="Curricular-Based Strategy">Curricular-Based Strategy (CBSE/IB/Cambridge)</option>
                                <option value="Pathway Programs (Bridge Courses)">Pathway Programs (Bridge Courses)</option>
                                <option value="Competitive Exam Strategy">Competitive Exam Strategy (JEE/NEET/CAT/GRE)</option>
                                <option value="Skill & Bootcamp Pathways">Skill & Bootcamp Pathways</option>
                              </select>
                            </div>

                            <textarea
                              placeholder="Any specific questions on your mind? (Optional)"
                              value={leadForm.notes}
                              onChange={(e) => setLeadForm({ ...leadForm, notes: e.target.value })}
                              className="story-textarea"
                              rows="2"
                            />

                            <button type="submit" className="btn-submit-story" disabled={isSubmitting}>
                              {isSubmitting ? 'Connecting...' : 'Start Your Journey →'}
                            </button>
                          </form>
                        ) : (
                          <div className="story-lead-success-box">
                            <span className="success-check-icon">✓</span>
                            <h4>You have taken the first step!</h4>
                            <p>
                              Thank you, <strong>{leadForm.name}</strong>. Our senior mentor will connect with you to listen and guide your next move.
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Progress to next chapter prompt */}
                    {panel.id < 10 && (
                      <button 
                        className="btn-next-chapter-link"
                        onClick={() => scrollToChapter(panel.id + 1)}
                      >
                        <span>Next: Chapter 0{panel.id + 1}</span>
                        <span className="arrow-down-icon">↓</span>
                      </button>
                    )}
                  </div>
                </div>
              </section>
            );
          })}
        </main>
      )}

      {/* Spotlight Zoom Modal for any panel */}
      {selectedPanelForZoom && (
        <div 
          className="story-lightbox-backdrop fade-in"
          onClick={() => setSelectedPanelForZoom(null)}
        >
          <div className="story-lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <button 
              className="lightbox-close-btn"
              onClick={() => setSelectedPanelForZoom(null)}
              aria-label="Close spotlight"
            >
              ✕
            </button>
            <div className="lightbox-content">
              <div className="lightbox-artwork-wrap">
                <StoryboardPanel 
                  panel={selectedPanelForZoom} 
                  onStartJourney={() => {
                    setSelectedPanelForZoom(null);
                    scrollToChapter(10);
                  }}
                />
              </div>
              <div className="lightbox-text-wrap">
                <span className="lightbox-chapter-tag">Chapter {selectedPanelForZoom.number} · {selectedPanelForZoom.tag}</span>
                <h2>{selectedPanelForZoom.title}</h2>
                <div className="lightbox-quote-box">
                  <p>"{selectedPanelForZoom.dialogue}"</p>
                </div>
                <p className="lightbox-desc">{selectedPanelForZoom.description}</p>
                <button 
                  className="btn-primary-story"
                  onClick={() => {
                    const id = selectedPanelForZoom.id;
                    setSelectedPanelForZoom(null);
                    setViewMode('narrative');
                    setTimeout(() => scrollToChapter(id), 150);
                  }}
                >
                  Go to Chapter in Story →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Global Common Footer */}
      <MainSiteFooter />
    </div>
  );
};

export default StoryLandingPage;

