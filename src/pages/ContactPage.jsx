import React, { useState } from 'react';
import MainSiteHeader from '../components/common/MainSiteHeader';
import MainSiteFooter from '../components/common/MainSiteFooter';
import { PencilFilter } from '../components/illustrations/PencilFilter';
import {
  DoodleCompassRose,
  DoodlePaperPlane,
  DoodleStar,
  DoodleIdeaBulb
} from '../components/illustrations/DoodlePack';
import { sfx } from '../utils/soundEffects';
import { submitToGoogleSheet } from '../utils/googleSheetSubmit';
import toast, { Toaster } from 'react-hot-toast';
import './ContactPage.css';

const ContactPage = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      toast.error('Please enter your name, email, and phone number');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(form.email.trim())) {
      toast.error('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);
    sfx.playSparkle();

    try {
      await submitToGoogleSheet({
        source: 'contact',
        name: form.name,
        email: form.email,
        phone: form.phone,
        message: form.message || 'Submitted via Contact Page Dispatch'
      });
      setIsSubmitted(true);
      sfx.playCelebration();
      toast.success('✈️ Your dispatch is flying to our mentors!');
    } catch {
      toast.error('Could not submit dispatch. Please WhatsApp us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-page">
      <PencilFilter />
      <Toaster position="top-right" />
      <MainSiteHeader />

      <main className="contact-main-content">
        <div className="contact-header-zone">
          <div className="contact-kicker-badge">
            <DoodleCompassRose size={18} />
            <span>LET'S TALK PURPOSE</span>
          </div>
          <h1 className="contact-headline">Contact Our Counselling Desk</h1>
          <p className="contact-subtitle">
            Have a question about your stream, studying abroad, visa paperwork, or our masterclasses? Speak directly with an experienced educational mentor.
          </p>
        </div>

        <div className="contact-layout-grid">
          {/* Left Column: Direct Details */}
          <div className="contact-info-panel">
            <div className="info-card">
              <h3>Office &amp; Headquarters</h3>
              <p>
                <strong>nPathways Global</strong><br />
                A Brand of Skillinum Falcon LLP<br />
                13C, Railway Feeder Road, Periyanaickenpalayam,<br />
                Coimbatore North, Tamil Nadu 641020
              </p>
            </div>

            <div className="info-card">
              <h3>Direct Contacts</h3>
              <p>
                <strong>WhatsApp / Call:</strong> +91 70106 68119<br />
                <strong>Email:</strong> talktous@npathways.world
              </p>
            </div>

            <div className="info-card highlight">
              <h3>What happens next?</h3>
              <p>
                No aggressive telecalling. A counsellor reviews your background and schedules a 30-minute structured discovery call with you and your parents.
              </p>
            </div>
          </div>

          {/* Right Column: Creative Airmail Dispatch Postcard (Matching Chapter 6 CTA) */}
          <div className="contact-form-panel">
            <div className="dispatch-postcard-container">
              {/* Floating Corner Accent Doodles */}
              <div className="chase-corner-doodle chase-doodle-top-left" aria-hidden="true">
                <DoodleStar size={32} />
              </div>
              <div className="chase-corner-doodle chase-doodle-top-right" aria-hidden="true">
                <DoodlePaperPlane size={32} />
              </div>
              <div className="chase-corner-doodle chase-doodle-bottom-left" aria-hidden="true">
                <DoodleIdeaBulb size={30} />
              </div>
              <div className="chase-corner-doodle chase-doodle-bottom-right" aria-hidden="true">
                <DoodleCompassRose size={32} />
              </div>

              {/* Hand-Drawn Aerogramme / Airmail Envelope Border Card */}
              <div className="dispatch-postcard-body">
                {/* Top Bar with Postmark & Postage Stamp */}
                <div className="dispatch-header-bar">
                  <div className="dispatch-kicker-zone">
                    <span className="dispatch-airmail-pill">✈ AIRMAIL · 1ST CLASS DISPATCH</span>
                    <span className="dispatch-confidential-tag">1-ON-1 MENTOR CONVERSATION</span>
                  </div>

                  {/* Hand-Drawn Postage Stamp Badge */}
                  <div className="dispatch-postage-stamp-badge">
                    <div className="dispatch-stamp-frame">
                      <DoodlePaperPlane size={18} />
                      <span className="dispatch-stamp-text">TRUE NORTH</span>
                      <span className="dispatch-stamp-val">2026</span>
                    </div>
                    <div className="dispatch-cancellation-postmark">
                      <span className="postmark-ring">NPATHWAYS</span>
                      <span className="postmark-date">CLEARED</span>
                    </div>
                  </div>
                </div>

                {/* Editorial Postcard Headline */}
                <div className="dispatch-card-headline-zone">
                  <h3 className="dispatch-headline">Send a Dispatch to Your Mentors.</h3>
                  <p className="dispatch-subheadline">
                    No corporate forms or sales bots. Just tell us who you are, how to reach you, and whatever is on your mind. A real mentor will read and map your pathway.
                  </p>
                </div>

                {!isSubmitted ? (
                  <form className="dispatch-creative-form" onSubmit={handleSubmit}>
                    {/* Conversational Salutation */}
                    <div className="dispatch-letter-salutation">
                      <span className="salutation-text">Dear NPathways Mentor,</span>
                    </div>

                    {/* Field 1: Name */}
                    <div className="dispatch-conversational-row">
                      <label htmlFor="contact-input-name" className="dispatch-field-prompt">
                        My name is
                      </label>
                      <div className="dispatch-input-chute">
                        <input
                          id="contact-input-name"
                          type="text"
                          required
                          autoComplete="name"
                          className="dispatch-handwritten-input"
                          placeholder="e.g. Rahul Verma"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                        />
                        <span className="dispatch-ink-underline"></span>
                      </div>
                    </div>

                    {/* Field 2: Email (Mail) */}
                    <div className="dispatch-conversational-row">
                      <label htmlFor="contact-input-email" className="dispatch-field-prompt">
                        You can write back to me at
                      </label>
                      <div className="dispatch-input-chute">
                        <input
                          id="contact-input-email"
                          type="email"
                          required
                          autoComplete="email"
                          className="dispatch-handwritten-input"
                          placeholder="rahul@example.com"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                        />
                        <span className="dispatch-ink-underline"></span>
                      </div>
                    </div>

                    {/* Field 3: Phone / WhatsApp Number */}
                    <div className="dispatch-conversational-row">
                      <label htmlFor="contact-input-phone" className="dispatch-field-prompt">
                        or reach me directly on
                      </label>
                      <div className="dispatch-input-chute">
                        <input
                          id="contact-input-phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          className="dispatch-handwritten-input"
                          placeholder="+91 98765 43210 / WhatsApp"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        />
                        <span className="dispatch-ink-underline"></span>
                      </div>
                    </div>

                    {/* Field 4: Message if they need (Optional) */}
                    <div className="dispatch-conversational-block">
                      <label htmlFor="contact-input-message" className="dispatch-field-prompt optional-label">
                        <span>A note on what's on my mind</span>
                        <span className="dispatch-optional-badge">Optional</span>
                      </label>
                      <div className="dispatch-textarea-chute">
                        <textarea
                          id="contact-input-message"
                          rows="3"
                          className="dispatch-handwritten-textarea"
                          placeholder="Tell us what you're curious, excited, or stuck on — whether it's choosing a course, studying abroad, scholarships, or simply finding your True North..."
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                        />
                        <div className="dispatch-notebook-lines" aria-hidden="true"></div>
                      </div>
                    </div>

                    {/* Action Footer */}
                    <div className="dispatch-form-actions">
                      <button type="submit" className="dispatch-submit-launch-btn" disabled={isSubmitting}>
                        <span className="dispatch-btn-plane-icon">
                          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="22" y1="2" x2="11" y2="13" />
                            <polygon points="22 2 15 22 11 13 2 9 22 2" fill="currentColor" fillOpacity="0.25" />
                          </svg>
                        </span>
                        <span className="dispatch-btn-text">
                          {isSubmitting ? 'Launching Dispatch...' : 'Launch My Dispatch ➔'}
                        </span>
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
                      Thank you, <strong>{form.name}</strong>. Your note is in the hands of our senior advisors. We will review your aspirations and send a thoughtful, personalized roadmap directly to <strong>{form.email}</strong> or reach you at <strong>{form.phone}</strong> within 24 hours.
                    </p>
                    <button
                      type="button"
                      className="dispatch-reset-again-btn"
                      onClick={() => {
                        setIsSubmitted(false);
                        setForm({ name: '', email: '', phone: '', message: '' });
                      }}
                    >
                      <span>Send Another Note</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Global Common Footer */}
      <MainSiteFooter />
    </div>
  );
};

export default ContactPage;