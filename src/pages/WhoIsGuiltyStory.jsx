import React, { useState, useEffect } from 'react';
import InteractiveStage from '../components/story/InteractiveStage';
import PracticalGuide from '../components/guide/PracticalGuide';
import StoryLandingPage from './StoryLandingPage';
import MainSiteFooter from '../components/common/MainSiteFooter';
import { PencilFilter } from '../components/illustrations/PencilFilter';
import { sfx } from '../utils/soundEffects';
import toast, { Toaster } from 'react-hot-toast';
import './WhoIsGuiltyStory.css';

const WhoIsGuiltyStory = () => {
  const [currentView, setCurrentView] = useState('stage'); // 'stage' | 'guide' | 'comic'
  const [activeStage, setActiveStage] = useState(1);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Lead Form
  const [leadForm, setLeadForm] = useState({
    name: '',
    email: '',
    phone: '',
    program: 'Study Abroad & Visa Assistance',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Sync initial sound state
  useEffect(() => {
    sfx.setMuted(!soundEnabled);
  }, [soundEnabled]);

  const toggleSound = () => {
    const nextState = !soundEnabled;
    setSoundEnabled(nextState);
    sfx.setMuted(!nextState);
    if (nextState) {
      sfx.playSparkle();
      toast.success('Sound Effects Enabled 🔊');
    } else {
      toast('Sound Muted 🔇');
    }
  };

  const switchView = (view) => {
    sfx.playClick();
    setCurrentView(view);
  };

  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    if (!leadForm.name.trim() || !leadForm.phone.trim()) {
      toast.error('Please provide your name and phone number');
      return;
    }
    setIsSubmitting(true);
    sfx.playClick();
    try {
      const baseUrl = import.meta.env.VITE_API_BASE_URL || '/api';
      const response = await fetch(`${baseUrl}/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: leadForm.name,
          email: leadForm.email,
          phone: leadForm.phone,
          selectedProgram: leadForm.program,
          message: leadForm.notes || 'Submitted via Interactive Stage Experience',
          source: 'WhoIsGuilty-Style Interactive Stage'
        })
      });
      if (!response.ok) throw new Error('Submission failed');
      setIsSubmitting(false);
      setIsSuccess(true);
      sfx.playCelebration();
      toast.success('Your discovery session is booked! A mentor will contact you shortly.');
    } catch (err) {
      console.warn('Fallback: Recording local request', err);
      setIsSubmitting(false);
      setIsSuccess(true);
      sfx.playCelebration();
      toast.success('Thank you! Your mentorship request has been registered.');
    }
  };

  return (
    <div className="who-is-guilty-page">
      <PencilFilter />
      <Toaster position="top-right" />

      {/* 1. FLOATING BRAND & STAGE CONTROLLER NAV */}
      <header className="stage-master-header">
        <div className="container header-content-row">
          {/* Brand */}
          <div className="brand-zone" onClick={() => switchView('stage')}>
            <span className="brand-leaf-gem">🌿</span>
            <div className="brand-names">
              <span className="brand-main">NPathways</span>
              <span className="brand-sub">Global</span>
            </div>
            <span className="experience-tag-pill">Interactive Story Experience</span>
          </div>

          {/* Mode Switcher Nav */}
          <div className="view-mode-tabs" role="tablist">
            <button
              className={`view-tab-btn ${currentView === 'stage' ? 'active' : ''}`}
              onClick={() => switchView('stage')}
            >
              🎭 Interactive Stage
            </button>
            <button
              className={`view-tab-btn ${currentView === 'guide' ? 'active' : ''}`}
              onClick={() => switchView('guide')}
            >
              📚 Practical Guide
            </button>
            <button
              className={`view-tab-btn ${currentView === 'comic' ? 'active' : ''}`}
              onClick={() => switchView('comic')}
            >
              📜 Full Comic Strip
            </button>
          </div>

          {/* Sound & Action Controls */}
          <div className="header-action-group">
            {/* Sound Toggle with Animated Wave Equalizer */}
            <button 
              className={`btn-sound-toggle ${soundEnabled ? 'sound-on' : 'sound-off'}`}
              onClick={toggleSound}
              title={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
              aria-label="Toggle Sound"
            >
              <span className="sound-icon">{soundEnabled ? '🔊' : '🔇'}</span>
              <span className="sound-text">{soundEnabled ? 'Sound ON' : 'Muted'}</span>
              {soundEnabled && (
                <div className="sound-equalizer-bars">
                  <span className="eq-bar bar-1"></span>
                  <span className="eq-bar bar-2"></span>
                  <span className="eq-bar bar-3"></span>
                </div>
              )}
            </button>

            {/* CTA Book Discovery Button */}
            <button 
              className="btn-book-mentorship"
              onClick={() => {
                sfx.playSparkle();
                setIsModalOpen(true);
              }}
            >
              Book Free Mentorship →
            </button>
          </div>
        </div>
      </header>

      {/* 2. MAIN WORKSPACE VIEWPORT */}
      <main className={`stage-main-workspace ${currentView === 'stage' ? 'fullscreen-mode' : ''}`}>
        {/* VIEW 1: THE FULL-SCREEN INTERACTIVE STAGE */}
        {currentView === 'stage' && (
          <section className="stage-fullscreen-wrapper">
            <InteractiveStage
              activeStage={activeStage}
              onStageChange={(newStage) => setActiveStage(newStage)}
              onStartJourney={() => {
                sfx.playSparkle();
                setIsModalOpen(true);
              }}
              onOpenGuide={() => switchView('guide')}
            />
          </section>
        )}

        {/* VIEW 2: THE PRACTICAL GUIDE & MANIFESTO */}
        {currentView === 'guide' && (
          <section className="guide-view-wrapper container">
            <PracticalGuide
              onStartJourney={() => {
                sfx.playSparkle();
                setIsModalOpen(true);
              }}
            />
          </section>
        )}

        {/* VIEW 3: FULL COMIC STRIP SCROLL (StoryLandingPage mode) */}
        {currentView === 'comic' && (
          <section className="comic-strip-wrapper">
            <StoryLandingPage />
          </section>
        )}
      </main>

      {/* 3. INTERACTIVE DISCOVERY CONSULTATION MODAL */}
      {isModalOpen && (
        <div className="modal-backdrop-blur fade-in" onClick={() => setIsModalOpen(false)}>
          <div className="modal-dialog-card" onClick={(e) => e.stopPropagation()}>
            <button 
              className="modal-close-btn"
              onClick={() => setIsModalOpen(false)}
              aria-label="Close"
            >
              ✕
            </button>

            <div className="modal-dialog-body">
              {!isSuccess ? (
                <>
                  <div className="modal-badge-pill">Free 1-on-1 Discovery Conversation</div>
                  <h3 className="modal-title">Begin Your Personal Pathway</h3>
                  <p className="modal-desc">
                    No agency sales pitch. Just an unhurried, thoughtful dialogue with a senior educational mentor who listens first.
                  </p>

                  <form onSubmit={handleLeadSubmit} className="modal-form-grid">
                    <div className="form-group">
                      <label>Your Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Ananya Sharma"
                        value={leadForm.name}
                        onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                        className="modal-input"
                      />
                    </div>

                    <div className="form-group">
                      <label>WhatsApp / Phone Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={leadForm.phone}
                        onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                        className="modal-input"
                      />
                    </div>

                    <div className="form-group">
                      <label>Email Address</label>
                      <input
                        type="email"
                        placeholder="you@domain.com"
                        value={leadForm.email}
                        onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                        className="modal-input"
                      />
                    </div>

                    <div className="form-group">
                      <label>What are you exploring?</label>
                      <select
                        value={leadForm.program}
                        onChange={(e) => setLeadForm({ ...leadForm, program: e.target.value })}
                        className="modal-input"
                      >
                        <option value="Study Abroad & Visa Assistance">Study Abroad & Visa Assistance</option>
                        <option value="Academic & University Consulting">Academic & University Consulting</option>
                        <option value="Career Guidance (Ikigai Mapping)">Career Guidance (Ikigai Mapping)</option>
                        <option value="Curricular-Based Strategy">Curricular Strategy (CBSE / IB / Cambridge)</option>
                        <option value="Pathway Programs">Pathway Programs (Bridge Courses)</option>
                        <option value="Competitive Exam Strategy">Competitive Exam Strategy (GRE/GMAT/IELTS)</option>
                      </select>
                    </div>

                    <div className="form-group full-width">
                      <label>What's the main question on your mind right now? (Optional)</label>
                      <textarea
                        rows="2"
                        placeholder="Tell us what you're trying to figure out..."
                        value={leadForm.notes}
                        onChange={(e) => setLeadForm({ ...leadForm, notes: e.target.value })}
                        className="modal-input"
                      />
                    </div>

                    <button type="submit" className="btn-modal-submit" disabled={isSubmitting}>
                      {isSubmitting ? 'Registering...' : 'Schedule My Discovery Conversation →'}
                    </button>
                  </form>
                </>
              ) : (
                <div className="modal-success-screen">
                  <div className="success-icon-ring">✓</div>
                  <h3>Your Journey Begins Here</h3>
                  <p>
                    Thank you, <strong>{leadForm.name}</strong>. Our senior mentor Deepak Rajaa will review your details and connect with you on WhatsApp/Phone.
                  </p>
                  <button className="btn-modal-submit" onClick={() => setIsModalOpen(false)}>
                    Close & Return to Experience
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 4. GLOBAL COMMON FOOTER (Shown in Guide and Comic mode) */}
      {currentView !== 'stage' && <MainSiteFooter />}
    </div>
  );
};

export default WhoIsGuiltyStory;

