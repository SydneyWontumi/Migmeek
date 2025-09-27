import React from 'react';
import { Link } from 'react-router-dom'; // Import Link
import '../styles/Footer.css'; // Import Footer specific CSS
import { translations } from '../translations'; // Import translations

const Footer = ({ language }) => {
  const currentYear = new Date().getFullYear();
  const t = translations[language];

  return (
    <footer className="main-footer">
      <div className="footer-container">
        {/* Quick Links */}
        <div className="footer-section">
          <h4 className="footer-heading">{t.quickLinks}</h4>
          <ul className="footer-list">
            <li><Link to="/" className="footer-link">{t.home}</Link></li>
            <li><Link to="/about" className="footer-link">{t.aboutUs}</Link></li>
            <li><Link to="/services" className="footer-link">{t.services}</Link></li>
            <li><Link to="/projects" className="footer-link">{t.projects}</Link></li>
            <li><Link to="/gallery" className="footer-link">{t.gallery}</Link></li>
            <li><Link to="/contact" className="footer-link">{t.bookingContact}</Link></li>
            <li><Link to="/admin" className="footer-link">{t.adminDashboard}</Link></li>
          </ul>
        </div>

        {/* Business Hours */}
        <div className="footer-section">
          <h4 className="footer-heading">{t.businessHours}</h4>
          <p>{t.monFriHours}</p>
          <p>{t.satHours}</p>
          <p>{t.sunHours}</p>
        </div>

        {/* Social Media */}
        <div className="footer-section">
          <h4 className="footer-heading">{t.connectWithUs}</h4>
          <div className="social-links">
            <a href="https://instagram.com/migmeekmod" target="_blank" rel="noopener noreferrer" className="social-link">
              <img src="https://placehold.co/24x24/573E8A/ffffff?text=IG" alt="Instagram" className="social-icon" />
            </a>
            <a href="https://tiktok.com/@migmeekmod" target="_blank" rel="noopener noreferrer" className="social-link">
              <img src="https://placehold.co/24x24/573E8A/ffffff?text=TK" alt="TikTok" className="social-icon" />
            </a>
            <a href="https://facebook.com/migmeekmod" target="_blank" rel="noopener noreferrer" className="social-link">
              <img src="https://placehold.co/24x24/573E8A/ffffff?text=FB" alt="Facebook" className="social-icon" />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="copyright-section">
        <p>&copy; Copyright {currentYear} {t.migmeekmodLtd}. {t.allRightsReserved}</p>
        <p>{t.designedBy}</p>
      </div>
    </footer>
  );
};

export default Footer;
