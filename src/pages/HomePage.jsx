import React, { useState, useEffect } from 'react'; // Import useState and useEffect
import { useNavigate } from 'react-router-dom';
import '../styles/HomePage.css';
import { translations } from '../translations';

const HomePage = ({ language }) => {
  const t = translations[language];
  const navigate = useNavigate();

  // Define your array of hero images
  const heroImages = [
    'https://www.shutterstock.com/image-photo/portrait-closeup-beauty-fantasy-african-600nw-2168068169.jpg',
    'https://www.shutterstock.com/image-photo/beautiful-luxury-living-room-interior-600nw-2313628795.jpg',
    'https://www.shutterstock.com/image-photo/luxury-interior-design-living-room-600nw-2234031737.jpg',
    // Add more image URLs here for your slider
    'https://placehold.co/1920x1080/E0E0E0/333333?text=Image+4', // Example placeholder
    'https://placehold.co/1920x1080/DAA520/FFFFFF?text=Image+5', // Example placeholder
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        (prevIndex + 1) % heroImages.length
      );
    }, 5000); // Change image every 5 seconds (adjust as needed)

    return () => clearInterval(interval); // Clean up the interval on component unmount
  }, [heroImages.length]); // Re-run effect if number of images changes

  return (
    <div className="page-content-wrapper">
      {/* Hero Section */}
      <section
        className="hero-section"
        style={{ backgroundImage: `url(${heroImages[currentImageIndex]})` }} // Dynamically set background image
      >
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">{t.whereBeautyMeetsExcellence}</h1>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/contact')}
          >
            {t.bookNow}
          </button>
        </div>
      </section>

      <br />

      {/* Welcome Message */}
      <section className="welcome-section container section-padding section-margin-bottom">
        <h2 className="section-title">{t.welcomeToMigmeekmod}</h2>
        <p className="welcome-message-text">
          {t.welcomeMessage}
        </p>
      </section>

      {/* Call to Action Section */}
      <section className="cta-section container section-padding">
        <button
          className="btn btn-secondary-indigo"
          onClick={() => navigate('/services')}
        >
          {t.exploreOurServices}
        </button>
        <button
          className="btn btn-secondary-fuchsia"
          onClick={() => navigate('/projects')}
        >
          {t.viewPortfolio}
        </button>
        <button
          className="btn btn-primary"
          onClick={() => navigate('/contact')}
        >
          {t.contactUs}
        </button>
      </section>
    </div>
  );
};

export default HomePage;