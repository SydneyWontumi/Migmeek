import React from 'react';
import '../styles/AboutPage.css'; // Import AboutPage specific CSS
import { translations } from '../translations'; // Import translations

const AboutPage = ({ language }) => {
  const t = translations[language];
  const testimonials = [
    { text: t.testimonial1, author: t.testimonial1Author },
    { text: t.testimonial2, author: t.testimonial2Author },
    { text: t.testimonial3, author: t.testimonial3Author },
  ];

  const coreValues = [
    { title: t.qualityAssurance, description: t.qualityAssuranceDesc },
    { title: t.integrity, description: t.integrityDesc },
    { title: t.customerCentricity, description: t.customerCentricityDesc },
    { title: t.innovation, description: t.innovationDesc },
    { title: t.empowerment, description: t.empowermentDesc },
    { title: t.sustainability, description: t.sustainabilityDesc },
  ];

  return (
    <div className="page-content-wrapper">
      <section className="container section-padding">
        <h2 className="section-title-about">{t.empoweringConfidence}</h2>
        <div className="about-story-section section-margin-bottom card-style">
          <div className="about-image-wrapper">
            <img
              src="https://placehold.co/600x400/fecaca/7f1d1d?text=Team+Photo"
              alt="Migmeekmod Ltd Team"
              className="about-image"
            />
          </div>
          <div className="about-text-content">
            <h3 className="sub-section-title">{t.ourStory}</h3>
            <p className="about-text">
              {t.aboutStory1}
            </p>
            <p className="about-text">
              {t.aboutStory2}
            </p>
            <p className="about-text">
              {t.aboutStory3}
            </p>
          </div>
        </div>

        {/* Vision and Mission */}
        <div className="vision-mission-grid section-margin-bottom">
            <div className="card-style">
                <h3 className="sub-section-title">{t.visionStatement}</h3>
                <p className="about-text">
                    {t.visionContent}
                </p>
            </div>
            <div className="card-style">
                <h3 className="sub-section-title">{t.missionStatement}</h3>
                <p className="about-text">
                    {t.missionContent}
                </p>
            </div>
        </div>


        {/* Why Choose Us */}
        <h3 className="sub-section-title-center section-margin-bottom">{t.whyChooseUs}</h3>
        <div className="why-choose-us-grid section-margin-bottom">
          <div className="card-style">
            <p className="why-choose-us-item-title">✔️ {t.wideProductRange}</p>
            <p className="why-choose-us-item-desc">{t.wideProductRangeDesc}</p>
          </div>
          <div className="card-style">
            <p className="why-choose-us-item-title">✔️ {t.reliableSourcingSupply}</p>
            <p className="why-choose-us-item-desc">{t.reliableSourcingSupplyDesc}</p>
          </div>
          <div className="card-style">
            <p className="why-choose-us-item-title">✔️ {t.affordablePricing}</p>
            <p className="why-choose-us-item-desc">{t.affordablePricingDesc}</p>
          </div>
          <div className="card-style">
            <p className="why-choose-us-item-title">✔️ {t.tailoredSolutions}</p>
            <p className="why-choose-us-item-desc">{t.tailoredSolutionsDesc}</p>
          </div>
          <div className="card-style">
            <p className="why-choose-us-item-title">✔️ {t.regulatoryCompliance}</p>
            <p className="why-choose-us-item-desc">{t.regulatoryComplianceDesc}</p>
          </div>
          <div className="card-style">
            <p className="why-choose-us-item-title">✔️ {t.exceptionalCustomerService}</p>
            <p className="why-choose-us-item-desc">{t.exceptionalCustomerServiceDesc}</p>
          </div>
        </div>

        {/* Core Values */}
        <h3 className="sub-section-title-center section-margin-bottom">{t.coreValues}</h3>
        <div className="core-values-grid">
          {coreValues.map((value, index) => (
            <div key={index} className="card-style hover-shadow">
              <h4 className="core-value-title">{value.title}</h4>
              <p className="core-value-description">{value.description}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <h3 className="sub-section-title-center section-margin-top section-margin-bottom">{t.whatOurClientsSay}</h3>
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="card-style hover-shadow">
              <p className="testimonial-text">"{testimonial.text}"</p>
              <cite className="testimonial-author">– {testimonial.author}</cite>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AboutPage;