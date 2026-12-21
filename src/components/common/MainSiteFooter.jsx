import React from 'react';
import { NavLink } from 'react-router-dom';
import npathwaysLogo from '../../assets/logo.png';
import { sfx } from '../../utils/soundEffects';
import './MainSiteFooter.css';

const MainSiteFooter = () => {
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
      <div className="footer-top-accent-line"></div>

      <div className="footer-inner-container">
        {/* Clean 3-Column Footer Grid: Logo | Navigation | HQ Desk */}
        <div className="footer-columns-grid">
          {/* Column 1: Logo */}
          <div className="footer-col footer-col-brand">
            <div
              className="footer-brand-header"
              onClick={handleLinkClick}
              role="button"
              tabIndex={0}
              aria-label="Return to NPathways Home"
            >
              <img src={npathwaysLogo} alt="nPathways Global" className="footer-brand-logo" />
            </div>
            <p className="footer-brand-tagline">
              Beyond Borders. Into Purpose.
            </p>
            <p className="footer-parent-brand">
              <strong>Skillinum Falcon LLP</strong>
            </p>
          </div>

          {/* Column 2: Navigation */}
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

          {/* Column 3: HQ Desk */}
          <div className="footer-col footer-col-contact">
            <h4 className="footer-col-title">Headquarters &amp; Desk</h4>
            <div className="footer-contact-block">
              <div className="footer-contact-item">
                <span className="footer-item-label">Parent Entity</span>
                <p className="footer-item-val">
                  <strong>Skillinum Falcon LLP</strong>
                </p>
              </div>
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

        {/* Footer Bottom Strip: All Rights Reserved */}
        <div className="footer-bottom-strip">
          <div className="footer-bottom-legal">
            <span>© 2027 <strong>Skillinum Falcon LLP</strong>. All rights reserved.</span>
          </div>

          <button
            className="footer-scroll-top-btn"
            onClick={handleScrollToTop}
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
