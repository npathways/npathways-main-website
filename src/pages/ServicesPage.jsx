import React, { useState } from 'react';
import MainSiteHeader from '../components/common/MainSiteHeader';
import MainSiteFooter from '../components/common/MainSiteFooter';
import NPathwaysServiceHub from '../components/story/NPathwaysServiceHub';
import { PencilFilter } from '../components/illustrations/PencilFilter';
import { sfx } from '../utils/soundEffects';
import { submitToGoogleSheet } from '../utils/googleSheetSubmit';
import toast, { Toaster } from 'react-hot-toast';
import './ServicesPage.css';

const ServicesPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [leadForm, setLeadForm] = useState({
    name: '',
    email: '',
    phone: '',
    program: 'Clarity Compass Core',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleOpenModal = (programName) => {
    sfx.playSparkle();
    setIsSuccess(false);
    setLeadForm((prev) => ({
      ...prev,
      program:
        programName && typeof programName === 'string'
          ? programName
          : 'General Service Consultation'
    }));
    setIsModalOpen(true);
  };

  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    if (!leadForm.name.trim() || !leadForm.phone.trim() || !leadForm.email.trim()) {
      toast.error('Please enter your name, phone number, and email address');
      return;
    }

    setIsSubmitting(true);
    sfx.playClick();

    try {
      await submitToGoogleSheet({
        source: 'services',
        name: leadForm.name,
        email: leadForm.email,
        phone: leadForm.phone,
        selectedProgram: leadForm.program,
        message: leadForm.notes || `Service booking for ${leadForm.program}`
      });

      const baseUrl = import.meta.env.VITE_API_BASE_URL;
      if (baseUrl) {
        await fetch(`${baseUrl}/leads`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: leadForm.name,
            email: leadForm.email,
            phone: leadForm.phone,
            selectedProgram: leadForm.program,
            message: leadForm.notes || `Service booking for ${leadForm.program}`,
            source: 'Services Page Booking'
          })
        }).catch(() => {});
      }

      setIsSuccess(true);
      sfx.playCelebration();
      toast.success('Booking received! A mentor will contact you within 24 hours.');
    } catch {
      toast.error('Could not submit booking. Please WhatsApp us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="services-standalone-page">
      <PencilFilter />
      <Toaster position="top-right" />
      <MainSiteHeader onOpenDiscoveryModal={handleOpenModal} />

      {/* Standalone Page Content */}
      <main className="services-standalone-main">
        <NPathwaysServiceHub onOpenDiscoveryModal={handleOpenModal} />
      </main>

      {/* Global Common Footer */}
      <MainSiteFooter />

      {/* Service Booking Pop-Up Modal */}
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
                    <span className="modal-badge-pill">SERVICE BOOKING</span>
                    <h3 className="modal-title font-cinzel">Book Your Selected Service</h3>
                    <p className="modal-24hr-notice">
                      A dedicated nPathways mentor will personally contact you within <strong>24 hours</strong> of your booking to guide you through the next steps.
                    </p>
                  </div>

                  <form onSubmit={handleLeadSubmit} className="modal-lead-form">
                    <div className="form-group">
                      <label htmlFor="service-booking-program">Selected Service</label>
                      <input
                        id="service-booking-program"
                        type="text"
                        value={leadForm.program}
                        onChange={(e) => setLeadForm({ ...leadForm, program: e.target.value })}
                        className="modal-input modal-service-prefilled"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="service-booking-name">Your Name *</label>
                      <input
                        id="service-booking-name"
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
                        <label htmlFor="service-booking-phone">Phone / WhatsApp *</label>
                        <input
                          id="service-booking-phone"
                          type="tel"
                          required
                          placeholder="+91 98765 43210"
                          value={leadForm.phone}
                          onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                          className="modal-input"
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="service-booking-email">Email Address *</label>
                        <input
                          id="service-booking-email"
                          type="email"
                          required
                          placeholder="youremail@example.com"
                          value={leadForm.email}
                          onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                          className="modal-input"
                        />
                      </div>
                    </div>

                    <div className="form-group full-width">
                      <label htmlFor="service-booking-notes">Your Requirements (Optional)</label>
                      <textarea
                        id="service-booking-notes"
                        rows="3"
                        placeholder="Share your background, target country, intake, or any specific questions..."
                        value={leadForm.notes}
                        onChange={(e) => setLeadForm({ ...leadForm, notes: e.target.value })}
                        className="modal-input"
                      />
                    </div>

                    <button type="submit" className="btn-modal-submit" disabled={isSubmitting}>
                      {isSubmitting ? 'Confirming Booking...' : 'Confirm Booking →'}
                    </button>
                  </form>
                </>
              ) : (
                <div className="modal-success-screen">
                  <div className="success-icon-ring">✓</div>
                  <h3>Booking Confirmed!</h3>
                  <p>
                    Thank you, <strong>{leadForm.name}</strong>. Your booking for <strong>{leadForm.program}</strong> has been received. A dedicated nPathways person will contact you at <strong>{leadForm.phone}</strong> or <strong>{leadForm.email}</strong> within <strong>24 hours</strong>.
                  </p>
                  <button className="btn-modal-submit" onClick={() => setIsModalOpen(false)}>
                    Done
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

export default ServicesPage;
