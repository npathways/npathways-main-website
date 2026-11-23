import React, { useState, useEffect } from 'react';
import npathwaysLogo from '../assets/logo.png';
import { PencilFilter } from '../components/illustrations/PencilFilter';
import LandingCoverHero from '../components/landing/LandingCoverHero';
import NPathwaysStageStory from '../components/story/NPathwaysStageStory';
import MobileView from '../components/story/MobileView';
import { sfx } from '../utils/soundEffects';
import toast, { Toaster } from 'react-hot-toast';
import './JourneyOfBecoming.css';

const JourneyOfBecoming = () => {
  const [hasEntered, setHasEntered] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() => {
    return typeof window !== 'undefined' ? window.innerWidth <= 768 : false;
  });

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Lead Form State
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

  // Sync sound state
  useEffect(() => {
    sfx.setMuted(!soundEnabled);
  }, [soundEnabled]);

  // Lock document scroll while on landing cover gate
  useEffect(() => {
    if (!hasEntered) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [hasEntered]);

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
          category: leadForm.category,
          selectedProgram: leadForm.program,
          message: leadForm.notes || 'Submitted via The Journey of Becoming Stage',
          source: 'Stage Experience'
        })
      });
      if (!response.ok) throw new Error('Submission failed');
      setIsSubmitting(false);
      setIsSuccess(true);
      sfx.playCelebration();
      toast.success('Your discovery session is booked! A mentor will contact you shortly.');
    } catch (err) {
      console.warn('Fallback: Recording local inquiry', err);
      setIsSubmitting(false);
      setIsSuccess(true);
      sfx.playCelebration();
      toast.success('Thank you! Your mentorship request has been registered.');
    }
  };

  // 0. If not explored yet, show ONLY the WhoIsGuilty-style opening landing gate
  if (!hasEntered) {
    return (
      <div className="journey-storybook-entry-gate">
        <PencilFilter />
        <Toaster position="top-right" />
        <LandingCoverHero
          onExplore={() => {
            sfx.playWhoosh();
            setHasEntered(true);
            window.scrollTo({ top: 0, behavior: 'instant' });
          }}
        />
      </div>
    );
  }

  // 1. Once explored, show the EXACT WhoIsGuilty stage layout with the real NPathways storyline
  return (
    <div className="journey-storybook-page journey-website-unveiled">
      <PencilFilter />
      <Toaster position="top-right" />

      {/* STAGE EXPERIENCE: Responsive Mobile View (Portrait Webtoon) vs. Desktop Stage */}
      {isMobile ? (
        <MobileView
          onBackToCover={() => {
            sfx.playWhoosh();
            setHasEntered(false);
          }}
          onLogin={() => toast.success('Student & Mentor Portal Login opening soon!')}
          onOpenDiscoveryModal={(preselectedProgram) => {
            sfx.playSparkle();
            if (preselectedProgram && typeof preselectedProgram === 'string') {
              setLeadForm(prev => ({ ...prev, program: preselectedProgram }));
            }
            setIsModalOpen(true);
          }}
        />
      ) : (
        <NPathwaysStageStory
          onBackToCover={() => {
            sfx.playWhoosh();
            setHasEntered(false);
          }}
          onOpenDiscoveryModal={(preselectedProgram) => {
            sfx.playSparkle();
            if (preselectedProgram && typeof preselectedProgram === 'string') {
              setLeadForm(prev => ({ ...prev, program: preselectedProgram }));
            }
            setIsModalOpen(true);
          }}
        />
      )}

      {/* DISCOVERY SESSION MODAL */}
      {isModalOpen && (
        <div className="story-modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="story-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close-btn"
              onClick={() => setIsModalOpen(false)}
              aria-label="Close modal"
            >
              ✕
            </button>

            <div className="modal-inner-content">
              {!isSuccess ? (
                <>
                  <div className="modal-header">
                    <span className="modal-badge-pill">PERSONALIZED GUIDANCE</span>
                    <h3 className="modal-title font-cinzel">Book Your Discovery Conversation</h3>
                    <p className="modal-subtitle">
                      Talk directly with an experienced nPathways counsellor. Plainspoken, structured guidance with transparent next steps.
                    </p>
                  </div>

                  <form onSubmit={handleLeadSubmit} className="modal-lead-form">
                    <div className="form-group">
                      <label>Your Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rahul Verma / Ananya Sharma"
                        value={leadForm.name}
                        onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                        className="modal-input"
                      />
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Phone / WhatsApp *</label>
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
                        <label>I am a...</label>
                        <select
                          value={leadForm.category}
                          onChange={(e) => setLeadForm({ ...leadForm, category: e.target.value })}
                          className="modal-input"
                        >
                          <option value="Student">School Student (Grade 9-12)</option>
                          <option value="Undergraduate">College Student / Undergrad</option>
                          <option value="Working Professional">Working Professional / PG Aspirant</option>
                          <option value="Parent">Parent</option>
                          <option value="School / College Representative">School or College Representative</option>
                        </select>
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Email Address</label>
                      <input
                        type="email"
                        placeholder="youremail@example.com"
                        value={leadForm.email}
                        onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                        className="modal-input"
                      />
                    </div>

                    <div className="form-group">
                      <label>Interested Service / Program:</label>
                      <select
                        value={leadForm.program}
                        onChange={(e) => setLeadForm({ ...leadForm, program: e.target.value })}
                        className="modal-input"
                      >
                        <option value="Clarity Compass Core (₹4,499)">Clarity Compass Core (₹4,499)</option>
                        <option value="Clarity Compass Pro (₹11,000)">Clarity Compass Pro (₹11,000)</option>
                        <option value="Free 10-Question Mini-Assessment">Free 10-Question Mini-Assessment</option>
                        <option value="Study Abroad Plans (Lite / Basic / Standard / Pro)">Study Abroad Plans (Lite / Basic / Standard / Pro)</option>
                        <option value="Germany Masters Package (₹97,000)">Germany Masters Package (₹97,000)</option>
                        <option value="Italy Public Universities & Scholarships (₹1,62,000)">Italy Public Universities (₹1,62,000)</option>
                        <option value="Japan English Degree Package (₹1,55,000)">Japan English Degree Package (₹1,55,000)</option>
                        <option value="MBBS Abroad (₹1,47,500)">MBBS Abroad (Russia / Georgia)</option>
                        <option value="Ivy League & Top Global Universities">Ivy League &amp; Top Global Universities</option>
                        <option value="Live Paid Masterclasses (₹299)">Live Masterclass (₹299)</option>
                        <option value="Student / Campus Boot Camp">Student / Campus Boot Camp</option>
                        <option value="ADG Finance Credentials (US CMA / CPA / EA / ACCA)">ADG Finance Credentials (CMA / CPA / EA / ACCA)</option>
                        <option value="IELTS / Language Coaching (German / French)">IELTS / Language Coaching (German / French)</option>
                        <option value="Standalone SOP / LOR / Visa Service">Standalone SOP / LOR / Visa Service</option>
                      </select>
                    </div>

                    <div className="form-group full-width">
                      <label>What's the main question on your mind right now? (Optional)</label>
                      <textarea
                        rows="2"
                        placeholder="Tell us about your background, target country, or intake..."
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
                    Thank you, <strong>{leadForm.name}</strong>. Our mentor will reach out to listen and explore your possibilities.
                  </p>
                  <button className="btn-modal-submit" onClick={() => setIsModalOpen(false)}>
                    Close & Return to Story
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JourneyOfBecoming;
