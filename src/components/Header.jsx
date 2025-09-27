import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom'; // Import Link and useLocation
import '../styles/Header.css'; // Import Header specific CSS
import { translations } from '../translations'; // Import translations

const Header = ({ language, setLanguage }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const t = translations[language];
  const location = useLocation(); // Hook to get current location

  const handleNavLinkClick = () => {
    setIsMobileMenuOpen(false); // Close mobile menu on navigation
  };

  const handleLanguageChange = (e) => {
    setLanguage(e.target.value);
  };

  // Helper function to determine link classes based on current path
  const getNavLinkClasses = (path) => {
    const baseClasses = "nav-link";
    return `${baseClasses} ${location.pathname === path ? 'active' : ''}`;
  };

  return (
    <header className="main-header">
      <div className="header-container">
        {/* Logo */}
        <div className="header-logo-wrapper">
          <Link to="/" onClick={handleNavLinkClick} className="header-logo-link">
            <img src="https://placehold.co/40x40/7e57c2/ffffff?text=MML" alt={`${t.migmeekmodLtd} Logo`} className="logo-image" />
            <span className="logo-text">{t.migmeekmodLtd}</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <ul className="nav-list">
            <li><Link to="/" onClick={handleNavLinkClick} className={getNavLinkClasses('/')}>{t.home}</Link></li>
            <li><Link to="/about" onClick={handleNavLinkClick} className={getNavLinkClasses('/about')}>{t.aboutUs}</Link></li>
            <li><Link to="/services" onClick={handleNavLinkClick} className={getNavLinkClasses('/services')}>{t.services}</Link></li>
            <li><Link to="/projects" onClick={handleNavLinkClick} className={getNavLinkClasses('/projects')}>{t.projects}</Link></li>
            <li><Link to="/gallery" onClick={handleNavLinkClick} className={getNavLinkClasses('/gallery')}>{t.gallery}</Link></li>
            <li><Link to="/contact" onClick={handleNavLinkClick} className={getNavLinkClasses('/contact')}>{t.bookingContact}</Link></li>
            <li><Link to="/admin" onClick={handleNavLinkClick} className={getNavLinkClasses('/admin')}>{t.adminDashboard}</Link></li>
            <li className="language-select-wrapper">
              <select onChange={handleLanguageChange} value={language} className="language-select">
                <option value="en">English</option>
                <option value="fr">Français</option>
              </select>
            </li>
          </ul>
        </nav>

        {/* Mobile Menu Button */}
        <div className="mobile-menu-controls">
          <select onChange={handleLanguageChange} value={language} className="language-select mobile-language-select">
            <option value="en">EN</option>
            <option value="fr">FR</option>
          </select>
          <button
            className="mobile-menu-button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={t.toggleNavigation}
          >
            <svg className="menu-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <nav className="mobile-nav">
          <ul className="mobile-nav-list">
            <li><Link to="/" onClick={handleNavLinkClick} className={getNavLinkClasses('/')}>{t.home}</Link></li>
            <li><Link to="/about" onClick={handleNavLinkClick} className={getNavLinkClasses('/about')}>{t.aboutUs}</Link></li>
            <li><Link to="/services" onClick={handleNavLinkClick} className={getNavLinkClasses('/services')}>{t.services}</Link></li>
            <li><Link to="/projects" onClick={handleNavLinkClick} className={getNavLinkClasses('/projects')}>{t.projects}</Link></li>
            <li><Link to="/gallery" onClick={handleNavLinkClick} className={getNavLinkClasses('/gallery')}>{t.gallery}</Link></li>
            <li><Link to="/contact" onClick={handleNavLinkClick} className={getNavLinkClasses('/contact')}>{t.bookingContact}</Link></li>
            <li><Link to="/admin" onClick={handleNavLinkClick} className={getNavLinkClasses('/admin')}>{t.adminDashboard}</Link></li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;
