import React from 'react';
import '../styles/ServicesPage.css'; // Import ServicesPage specific CSS
import { translations } from '../translations'; // Import translations

const ServicesPage = ({ language }) => {
  const t = translations[language];
  return (
    <div className="page-content-wrapper">
      <section className="container section-padding">
        <h2 className="section-title-services">{t.ourSignatureBeautyServices}</h2>

        {/* Beauty & Cosmetology Services */}
        <div className="services-category-card section-margin-bottom">
          <h3 className="category-title-services">{t.beautyCosmetologyServices}</h3>
          <p className="category-intro-text">
            {t.exploreServicesIntro}
          </p>

          {/* Hair Services */}
          <div className="service-group">
            <h4 className="service-group-title">
              <img src="https://placehold.co/40x40/573E8A/ffffff?text=Hair" alt="Hair Icon" className="service-icon" /> {t.hairServices}
            </h4>
            <ul className="list-disc list-inside service-list">
              <li><strong>{t.wigInstallationStyling}</strong> {t.wigInstallationDesc}</li>
              <li><strong>{t.weavingExtensions}</strong> {t.weavingExtensionsDesc}</li>
              <li><strong>{t.naturalHairCare}</strong> {t.naturalHairCareDesc}</li>
              <li><strong>{t.syntheticHairStyling}</strong> {t.syntheticHairStylingDesc}</li>
            </ul>
          </div>

          {/* Makeup Services */}
          <div className="service-group">
            <h4 className="service-group-title">
              <img src="https://placehold.co/40x40/573E8A/ffffff?text=Makeup" alt="Makeup Icon" className="service-icon" /> {t.makeupServices}
            </h4>
            <ul className="list-disc list-inside service-list">
              <li><strong>{t.dailyOccasionalGlamMakeup}</strong> {t.dailyOccasionalGlamMakeupDesc}</li>
              <li><strong>{t.sfxMakeup}</strong> {t.sfxMakeupDesc}</li>
              <li>{t.productRecommendations}</li>
            </ul>
          </div>

          {/* Nail Care */}
          <div className="service-group">
            <h4 className="service-group-title">
              <img src="https://placehold.co/40x40/573E8A/ffffff?text=Nails" alt="Nails Icon" className="service-icon" /> {t.nailCare}
            </h4>
            <ul className="list-disc list-inside service-list">
              <li><strong>{t.manicurePedicure}</strong> {t.manicurePedicureDesc}</li>
              <li><strong>{t.nailArtDesign}</strong> {t.nailArtDesignDesc}</li>
              <li><strong>{t.nailExtensions}</strong> {t.nailExtensionsDesc}</li>
            </ul>
          </div>

          {/* Facial and Skin Care */}
          <div className="service-group">
            <h4 className="service-group-title">
              <img src="https://placehold.co/40x40/573E8A/ffffff?text=Skin" alt="Skin Icon" className="service-icon" /> {t.facialSkinCare}
            </h4>
            <ul className="list-disc list-inside service-list">
              <li><strong>{t.facialsSkinTreatment}</strong> {t.facialsSkinTreatmentDesc}</li>
              <li><strong>{t.browLashServices}</strong> {t.browLashServicesDesc}</li>
            </ul>
          </div>
        </div>

        {/* General Trade & Importation Services */}
        <div className="services-category-card">
          <h3 className="category-title-services">{t.generalTradeImportationServices}</h3>
          <p className="category-intro-text">
            {t.generalTradeIntro}
          </p>

          <h4 className="service-group-title-trade">{t.ourServicesInclude}</h4>
          <ul className="list-disc list-inside trade-service-list">
            <li>
              <strong>{t.importationWholesaleSupply}</strong>
              <ul className="list-circle list-inside nested-list">
                <li>{t.importationWholesaleSupplyDesc1}</li>
                <li>{t.importationWholesaleSupplyDesc2}</li>
                <li>{t.importationWholesaleSupplyDesc3}</li>
              </ul>
            </li>
            <li>
              <strong>{t.hairProductsAccessories}</strong>
              <ul className="list-circle list-inside nested-list">
                <li>{t.hairProductsAccessoriesDesc1}</li>
                <li>{t.hairProductsAccessoriesDesc2}</li>
                <li>{t.hairProductsAccessoriesDesc3}</li>
                <li>{t.hairProductsAccessoriesDesc4}</li>
              </ul>
            </li>
            <li>
              <strong>{t.beautySalonSupplySolutions}</strong>
              <ul className="list-circle list-inside nested-list">
                <li>{t.beautySalonSupplySolutionsDesc1}</li>
                <li>{t.beautySalonSupplySolutionsDesc2}</li>
                <li>{t.beautySalonSupplySolutionsDesc3}</li>
              </ul>
            </li>
            <li>
              <strong>{t.constructionCategory}</strong>
              <ul className="list-circle list-inside nested-list">
                <li>{t.constructionCategoryDesc}</li>
              </ul>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
