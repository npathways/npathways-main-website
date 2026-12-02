import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import npathwaysLogo from '../../assets/logo.png';
import { sfx } from '../../utils/soundEffects';
import toast from 'react-hot-toast';
import './MainSiteHeader.css';

const MainSiteHeader = ({ onOpenDiscoveryModal }) => {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="site-global-header">
        {/* Brand Logo (Left) */}
        <div
          className="site-brand-zone"
          onClick={() => {
            sfx.playClick();
            navigate('/');
          }}
        >
          <img src={npathwaysLogo} alt="NPathways Global" className="site-brand-logo-img" />
        </div>

        {/* Main Nav Links (Desktop) */}
        <nav className="site-header-nav-pill" aria-label="Main Navigation">
          <NavLink
            to="/"
            className={({ isActive }) => `site-nav-item ${isActive ? 'active' : ''}`}
            onClick={() => sfx.playClick()}
          >
            The Story
          </NavLink>

          <NavLink
            to="/who-we-are"
            className={({ isActive }) => `site-nav-item ${isActive ? 'active' : ''}`}
            onClick={() => sfx.playClick()}
          >
            Who We Are
          </NavLink>

          <NavLink
            to="/services"
            className={({ isActive }) => `site-nav-item ${isActive ? 'active' : ''}`}
            onClick={() => sfx.playClick()}
          >
            Services
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) => `site-nav-item ${isActive ? 'active' : ''}`}
            onClick={() => sfx.playClick()}
          >
            Contact
          </NavLink>
        </nav>

        {/* Right Action: Login + Mobile Burger */}
        <div className="site-header-right">
          <button
            className="site-login-btn"
            onClick={() => {
              sfx.playClick();
              toast.success('Student & Mentor Portal Login opening soon!');
            }}
            aria-label="Login to Student Portal"
          >
            Login
          </button>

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
            <img src={npathwaysLogo} alt="NPathways Global" className="site-brand-logo-img" />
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
            <NavLink
              to="/"
              className={({ isActive }) => `mobile-menu-link ${isActive ? 'active' : ''}`}
              onClick={() => {
                sfx.playClick();
                setIsMobileMenuOpen(false);
              }}
            >
              {({ isActive }) => (
                <>
                  <span>The Story</span>
                  {isActive && <span className="menu-active-dot">Active</span>}
                </>
              )}
            </NavLink>

            <NavLink
              to="/who-we-are"
              className={({ isActive }) => `mobile-menu-link ${isActive ? 'active' : ''}`}
              onClick={() => {
                sfx.playClick();
                setIsMobileMenuOpen(false);
              }}
            >
              {({ isActive }) => (
                <>
                  <span>Who We Are</span>
                  {isActive && <span className="menu-active-dot">Active</span>}
                </>
              )}
            </NavLink>

            <NavLink
              to="/services"
              className={({ isActive }) => `mobile-menu-link ${isActive ? 'active' : ''}`}
              onClick={() => {
                sfx.playClick();
                setIsMobileMenuOpen(false);
              }}
            >
              {({ isActive }) => (
                <>
                  <span>Services</span>
                  {isActive && <span className="menu-active-dot">Active</span>}
                </>
              )}
            </NavLink>

            <NavLink
              to="/contact"
              className={({ isActive }) => `mobile-menu-link ${isActive ? 'active' : ''}`}
              onClick={() => {
                sfx.playClick();
                setIsMobileMenuOpen(false);
              }}
            >
              {({ isActive }) => (
                <>
                  <span>Contact</span>
                  {isActive && <span className="menu-active-dot">Active</span>}
                </>
              )}
            </NavLink>
          </nav>

          <div className="mobile-menu-footer">
            <button
              type="button"
              className="mobile-menu-login-btn"
              onClick={() => {
                sfx.playClick();
                setIsMobileMenuOpen(false);
                toast.success('Student & Mentor Portal Login opening soon!');
              }}
            >
              Login to Student Portal
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default MainSiteHeader;
