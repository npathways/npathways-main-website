import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import npathwaysLogo from '../../assets/logo.png';
import { sfx } from '../../utils/soundEffects';
import toast from 'react-hot-toast';
import './MainSiteHeader.css';

const MainSiteHeader = ({ onOpenDiscoveryModal }) => {
  const navigate = useNavigate();

  return (
    <header className="site-global-header">
      {/* Brand Logo (Left) */}
      <div
        className="site-brand-zone"
        onClick={() => {
          sfx.playClick();
          navigate('/');
        }}
        title="NPathways Global — Beyond Boundaries. Into Purpose."
      >
        <img src={npathwaysLogo} alt="NPathways Global" className="site-brand-logo-img" />
      </div>

      {/* Main Nav Links (Center Pill) */}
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

      {/* Right Action: Login */}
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
      </div>
    </header>
  );
};

export default MainSiteHeader;