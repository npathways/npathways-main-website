import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import npathwaysLogo from '../../assets/logo.png';
import { DoodleCompassRose, DoodlePaperPlane } from '../illustrations/DoodlePack';
import { sfx } from '../../utils/soundEffects';
import './MainSiteFooter.css';

const MainSiteFooter = () => {
  const navigate = useNavigate();

  const handleLinkClick = () => {
    sfx.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const scroller = document.querySelector('.wig-vertical-scroller');
    if (scroller) scroller.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollToTop = () => {
    sfx.playWhoosh();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const scroller = document.querySelector('.wig-vertical-scroller');
    if (scroller) scroller.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-global-footer" aria-label="Site Footer">
      {/* Decorative Ink Border Header Accent */}
      <div className="footer-top-accent-line"></div>

      <div className="footer-inner-container">
        {/* Pre-Footer Action Banner / Callout */}
        <div className="footer-cta-banner">
          <div className="footer-cta-content">
            <div className="footer-cta-badge">
              <DoodleCompassRose size={18} />
              <span>STEP INTO YOUR TRUE NORTH</span>
            </div>
            <h3 className="footer-cta-heading">Ready to Stop Wondering and Start Becoming?</h3>
            <p className="footer-cta-subtext">
              Speak directly with an experienced educational mentor. No generic sales bots, no automated pitches — just real, structured clarity.
            </p>
          </div>
          <div className="footer-cta-actions">
            <button
              className="footer-cta-primary-btn"
              onClick={() => {
                sfx.playClick();
                navigate('/contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <span>Book Discovery Call</span>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
            <button
              className="footer-cta-secondary-btn"
              onClick={() => {
                sfx.playClick();
                navigate('/services');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <span>View All Services</span>
            </button>
          </div>
        </div>

        {/* Main 4-Column Footer Grid */}
        <div className="footer-columns-grid">
          {/* Column 1: Brand & Bio */}
          <div className="footer-col footer-col-brand">
            <div
              className="footer-brand-header"
              onClick={handleLinkClick}
              role="button"
              tabIndex={0}
              title="Return to NPathways Home"
            >
              <img src={npathwaysLogo} alt="NPathways Global" className="footer-brand-logo" />
            </div>
            <p className="footer-brand-tagline">
              Beyond Boundaries. Into Purpose.
            </p>
            <p className="footer-brand-desc">
              An architectural guidance ecosystem designed to replace academic confusion with strategic clarity. We mentor students and working professionals across career discovery, top global university admissions, and international pathways.
            </p>
            <div className="footer-entity-tag">
              <span>✦ Registered Brand of <strong>Skillinum Falcon LLP</strong></span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-col footer-col-links">
            <h4 className="footer-col-title">Navigation</h4>
            <ul className="footer-nav-list">
              <li>
                <NavLink to="/" onClick={handleLinkClick} className="footer-nav-link">
                  The Story &amp; Stage
                </NavLink>
              </li>
              <li>
                <NavLink to="/who-we-are" onClick={handleLinkClick} className="footer-nav-link">
                  Who We Are
                </NavLink>
              </li>
              <li>
                <NavLink to="/services" onClick={handleLinkClick} className="footer-nav-link">
                  Services &amp; Pricing
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" onClick={handleLinkClick} className="footer-nav-link">
                  Contact &amp; Counselling Desk
                </NavLink>
              </li>
              <li>
                <a
                  href="https://wa.me/917010668119"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-nav-link footer-whatsapp-link"
                >
                  Direct WhatsApp Mentor ↗
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Core Pathways */}
          <div className="footer-col footer-col-pathways">
            <h4 className="footer-col-title">Programs &amp; Pathways</h4>
            <ul className="footer-nav-list">
              <li>
                <NavLink to="/services" onClick={handleLinkClick} className="footer-nav-link">
                  Clarity Compass (Career Discovery)
                </NavLink>
              </li>
              <li>
                <NavLink to="/services" onClick={handleLinkClick} className="footer-nav-link">
                  Study Abroad (US / UK / Europe / Australia)
                </NavLink>
              </li>
              <li>
                <NavLink to="/services" onClick={handleLinkClick} className="footer-nav-link">
                  Germany Masters &amp; Public Universities
                </NavLink>
              </li>
              <li>
                <NavLink to="/services" onClick={handleLinkClick} className="footer-nav-link">
                  Italy &amp; Japan English Degree Programs
                </NavLink>
              </li>
              <li>
                <NavLink to="/services" onClick={handleLinkClick} className="footer-nav-link">
                  MBBS Abroad (Russia / Georgia)
                </NavLink>
              </li>
              <li>
                <NavLink to="/services" onClick={handleLinkClick} className="footer-nav-link">
                  IELTS &amp; Foreign Language Coaching
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Office */}
          <div className="footer-col footer-col-contact">
            <h4 className="footer-col-title">Headquarters &amp; Desk</h4>
            <div className="footer-contact-block">
              <div className="footer-contact-item">
                <span className="footer-item-label">Location</span>
                <p className="footer-item-val">
                  13C, Railway Feeder Road, Periyanaickenpalayam,<br />
                  Coimbatore North, Tamil Nadu 641020, India
                </p>
              </div>
              <div className="footer-contact-item">
                <span className="footer-item-label">Direct Desk</span>
                <p className="footer-item-val">
                  <a href="tel:+917010668119" className="footer-plain-link">+91 70106 68119</a>
                </p>
              </div>
              <div className="footer-contact-item">
                <span className="footer-item-label">Inquiries</span>
                <p className="footer-item-val">
                  <a href="mailto:talktous@npathways.world" className="footer-plain-link">talktous@npathways.world</a>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Strip */}
        <div className="footer-bottom-strip">
          <div className="footer-bottom-legal">
            <span>© {new Date().getFullYear()} <strong>NPathways Global</strong>. A Brand of Skillinum Falcon LLP. All rights reserved.</span>
            <span className="footer-legal-divider">•</span>
            <span>17 Years of Institutional Learning Heritage</span>
          </div>

          <div className="footer-bottom-tagline">
            <span>Built with Clarity &amp; True North</span>
            <span className="footer-star-sparkle">✦</span>
          </div>

          <button
            className="footer-scroll-top-btn"
            onClick={handleScrollToTop}
            title="Scroll back to top"
            aria-label="Scroll to top of page"
          >
            <span>Top</span>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="19" x2="12" y2="5" />
              <polyline points="5 12 12 5 19 12" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default MainSiteFooter;
