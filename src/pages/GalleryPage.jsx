import React from 'react';
import '../styles/Gallery.css'; // Import GalleryPage specific CSS
import { translations } from '../translations'; // Import translations

const GalleryPage = ({ language }) => {
  const t = translations[language];
  const galleryImages = [
    { src: "https://placehold.co/600x400/fff0f5/c026d4?text=Wig+Installation+1", caption: t.wigInstallation1 },
    { src: "https://placehold.co/600x400/e0ffe0/22c55e?text=Hair+Style+1", caption: t.hairStyle1 },
    { src: "https://placehold.co/600x400/ffe4e6/be185d?text=Makeup+Look+1", caption: t.makeupLook1 },
    { src: "https://placehold.co/600x400/e0f2fe/3b82f6?text=Nail+Art+1", caption: t.nailArt1 },
    { src: "https://placehold.co/600x400/fef9c3/eab308?text=Skin+Result+1", caption: t.skinResult1 },
    { src: "https://placehold.co/600x400/ffe0e0/dc2626?text=Wig+Installation+2", caption: t.wigInstallation2 },
    { src: "https://placehold.co/600x400/dcfce7/10b981?text=Hair+Style+2", caption: t.hairStyle2 },
    { src: "https://placehold.co/600x400/fce7f3/db2777?text=Makeup+Look+2", caption: t.makeupLook2 },
    { src: "https://placehold.co/600x400/bfdbfe/60a5fa?text=Nail+Art+2", caption: t.nailArt2 },
    { src: "https://placehold.co/600x400/ffedd5/f97316?text=Skin+Result+2", caption: t.skinResult2 },
  ];

  return (
    <div className="page-content-wrapper">
      <section className="container section-padding">
        <h2 className="section-title-gallery">{t.ourBeautifulWork}</h2>
        <div className="gallery-grid">
          {galleryImages.map((image, index) => (
            <div key={index} className="gallery-item card-style hover-shadow">
              <img
                src={image.src}
                alt={image.caption}
                className="gallery-image"
                onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x400/cccccc/000000?text=' + encodeURIComponent(t.imageUnavailable); }}
              />
              <p className="gallery-caption">{image.caption}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default GalleryPage;
