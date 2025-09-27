import React from 'react';
import '../styles/ProjectPage.css'; // Import ProjectsPage specific CSS
import { translations } from '../translations'; // Import translations

const ProjectsPage = ({ language }) => {
  const t = translations[language];
  const projects = [
    {
      title: t.akuaEngagementTitle,
      before: "https://placehold.co/400x300/e6f4f1/0d9488?text=Akua+Before",
      after: "https://placehold.co/400x300/c6f6d5/0d9488?text=Akua+After",
      description: t.akuaEngagementDesc,
    },
    {
      title: t.emeliaTransformationTitle,
      before: "https://placehold.co/400x300/f0f9ff/2563eb?text=Emelia+Before",
      after: "https://placehold.co/400x300/dbeafe/2563eb?text=Emelia+After",
      description: t.emeliaTransformationDesc,
    },
    {
      title: t.galaLookTitle,
      before: "https://placehold.co/400x300/fef2f2/ef4444?text=Client+Before",
      after: "https://placehold.co/400x300/fee2e2/ef4444?text=Client+After",
      description: t.galaLookDesc,
    },
    {
      title: t.nailArtTitle,
      before: "https://placehold.co/400x300/faf5ff/9333ea?text=Nails+Before",
      after: "https://placehold.co/400x300/f3e8ff/9333ea?text=Nails+After",
      description: t.nailArtDesc,
    },
  ];

  return (
    <div className="page-content-wrapper">
      <section className="container section-padding">
        <h2 className="section-title-projects">{t.ourWorkSpeaksForItself}</h2>
        <p className="projects-intro-text">
          {t.projectsIntro}
        </p>
        <h3 className="projects-highlights-title">{t.someHighlightsInclude}</h3>
        <ul className="list-disc list-inside projects-highlights-list">
            <li>{t.highlight1}</li>
            <li>{t.highlight2}</li>
            <li>{t.highlight3}</li>
            <li>{t.highlight4}</li>
            <li>{t.highlight5}</li>
        </ul>
        <p className="projects-inspiration-text">
            {t.letOurWorkInspire}
        </p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card card-style hover-shadow">
              <h3 className="project-title">{project.title}</h3>
              <div className="project-images-wrapper">
                <div className="project-image-column">
                  <p className="image-label">{t.before}</p>
                  <img
                    src={project.before}
                    alt={`${project.title} ${t.before}`}
                    className="project-image"
                    onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/400x300/cccccc/000000?text=' + encodeURIComponent(t.imageUnavailable); }}
                  />
                </div>
                <div className="project-image-column">
                  <p className="image-label">{t.after}</p>
                  <img
                    src={project.after}
                    alt={`${project.title} ${t.after}`}
                    className="project-image"
                    onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/400x300/cccccc/000000?text=' + encodeURIComponent(t.imageUnavailable); }}
                  />
                </div>
              </div>
              <p className="project-description">{project.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProjectsPage;
