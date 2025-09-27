import React, { useState } from 'react';
import '../styles/ContactPage.css'; // Import ContactPage specific CSS
import { translations } from '../translations'; // Import translations

const ContactPage = ({ language }) => {
  const t = translations[language];
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    preferredDate: '',
    preferredTime: '',
    notes: '',
  });
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState(''); // 'success' or 'error'

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    console.log('Booking Request Submitted:', formData);

    // Basic validation
    if (!formData.name || !formData.email || !formData.phone || !formData.service || !formData.preferredDate || !formData.preferredTime) {
      setMessage(t.fillAllFields);
      setMessageType('error');
      return;
    }

    // In a real application, you would send this data to a backend server.
    // For this template, we'll just show a success message.
    setMessage(t.bookingSuccess);
    setMessageType('success');
    setFormData({ // Reset form
      name: '',
      email: '',
      phone: '',
      service: '',
      preferredDate: '',
      preferredTime: '',
      notes: '',
    });

    // Clear message after a few seconds
    setTimeout(() => {
      setMessage('');
      setMessageType('');
    }, 5000);
  };

  return (
    <div className="page-content-wrapper">
      <section className="container section-padding">
        <h2 className="section-title-contact">{t.getInTouch}</h2>
        <div className="contact-grid">
          {/* Contact Info */}
          <div className="contact-info-card card-style">
            <h3 className="contact-info-title">{t.contactInformation}</h3>
            <div className="contact-details">
              <p><strong>{t.phoneWhatsApp}</strong> +233 24 123 4567</p>
              <p><strong>{t.email}</strong> info@migmeekmod.com</p>
              <p><strong>{t.address}</strong> 123 Beauty Lane, Osu, Accra, Ghana</p>
            </div>
            <div className="social-links-contact">
              <a href="https://instagram.com/migmeekmod" target="_blank" rel="noopener noreferrer" className="social-link-contact">
                <img src="https://placehold.co/40x40/573E8A/ffffff?text=IG" alt="Instagram" className="social-icon-contact" />
              </a>
              <a href="https://tiktok.com/@migmeekmod" target="_blank" rel="noopener noreferrer" className="social-link-contact">
                <img src="https://placehold.co/40x40/573E8A/ffffff?text=TK" alt="TikTok" className="social-icon-contact" />
              </a>
              <a href="https://facebook.com/migmeekmod" target="_blank" rel="noopener noreferrer" className="social-link-contact">
                <img src="https://placehold.co/40x40/573E8A/ffffff?text=FB" alt="Facebook" className="social-icon-contact" />
              </a>
            </div>
          </div>

          {/* Booking Form */}
          <div className="booking-form-card card-style">
            <h3 className="booking-form-title">{t.bookYourService}</h3>
            <form onSubmit={handleSubmit} className="booking-form">
              <div>
                <label htmlFor="name" className="form-label">{t.yourFullName}</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input"
                  placeholder={t.yourFullName}
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="form-label">{t.yourEmail}</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                  placeholder={t.yourEmail}
                  required
                />
              </div>
              <div>
                <label htmlFor="phone" className="form-label">{t.yourPhoneNumber}</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="+233 24 123 4567"
                  required
                />
              </div>
              <div>
                <label htmlFor="service" className="form-label">{t.services}</label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="form-select"
                  required
                >
                  <option value="">{t.selectService}</option>
                  <option value="wig-installation">{t.serviceWigInstallation}</option>
                  <option value="weaving-extensions">{t.serviceWeavingExtensions}</option>
                  <option value="natural-hair-care">{t.serviceNaturalHairCare}</option>
                  <option value="synthetic-hair-styling">{t.serviceSyntheticHairStyling}</option>
                  <option value="daily-occasional-makeup">{t.serviceDailyOccasionalMakeup}</option>
                  <option value="sfx-makeup">{t.serviceSfxMakeup}</option>
                  <option value="manicure-pedicure">{t.serviceManicurePedicure}</option>
                  <option value="nail-art-design">{t.serviceNailArtDesign}</option>
                  <option value="nail-extensions">{t.serviceNailExtensions}</option>
                  <option value="facials-skin-treatment">{t.serviceFacialsSkinTreatment}</option>
                  <option value="brow-lash-services">{t.serviceBrowLashServices}</option>
                  <option value="importation-wholesale">{t.serviceImportationWholesale}</option>
                  <option value="hair-products-accessories">{t.serviceHairProductsAccessories}</option>
                  <option value="beauty-salon-supply">{t.serviceBeautySalonSupply}</option>
                  <option value="construction">{t.serviceConstruction}</option>
                </select>
              </div>
              <div className="date-time-group">
                <div>
                  <label htmlFor="preferredDate" className="form-label">{t.preferredDate}</label>
                  <input
                    type="date"
                    id="preferredDate"
                    name="preferredDate"
                    value={formData.preferredDate}
                    onChange={handleChange}
                    className="form-input"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="preferredTime" className="form-label">{t.preferredTime}</label>
                  <input
                    type="time"
                    id="preferredTime"
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={handleChange}
                    className="form-input"
                    required
                  />
                </div>
              </div>
              <div>
                <label htmlFor="notes" className="form-label">{t.additionalNotes}</label>
                <textarea
                  id="notes"
                  name="notes"
                  rows="4"
                  value={formData.notes}
                  onChange={handleChange}
                  className="form-textarea"
                  placeholder={t.additionalNotesPlaceholder}
                ></textarea>
              </div>
              {message && (
                <div className={`message-box ${messageType}`}>
                  {message}
                </div>
              )}
              <button
                type="submit"
                className="btn btn-primary full-width-btn"
              >
                {t.submitRequest}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
