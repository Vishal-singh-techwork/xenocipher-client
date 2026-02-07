import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import {
  reinitializeCarousels,
  initializeOdometer,
  initializeTabs,
  cleanupTheme
} from '../utils/themeHelpers';

import ManufacturingHeader from '../components/Industries/Manufacturing/ManufacturingHeader';
import ProjectInfo from '../components/Industries/Manufacturing/ProjectInfo';
import IndustryOverview from '../components/Industries/Manufacturing/IndustryOverview';
import SmartFactorySolutions from '../components/Industries/Manufacturing/SmartFactorySolutions';
import KeyBenefits from '../components/Industries/Manufacturing/KeyBenefits';
import ProjectGallery from '../components/Industries/Manufacturing/ProjectGallery';

const Manufacturing = () => {
  useEffect(() => {
    reinitializeCarousels();
    initializeOdometer();
    initializeTabs();
    return () => {
      cleanupTheme();
    };
  }, []);

  return (
    <>
      <SEO
        title="Manufacturing Solutions | Xenocipher"
        description="Smart manufacturing solutions to optimize production, reduce costs, and improve quality through Industry 4.0 technologies."
        keywords="manufacturing, smart factory, industry 4.0, automation, supply chain optimization"
        canonicalUrl="http://localhost:5173/manufacturing"
      />
      {/* Page Header Start */}
      <section className="page-header">
        <div className="page-header__bg" style={{ backgroundImage: 'url(/assets/images/backgrounds/page-header-bg.jpg)' }}></div>
        <div className="container">
          <div className="page-header__inner">
            <h2>Manufacturing</h2>
            <div className="thm-breadcrumb__box">
              <ul className="thm-breadcrumb list-unstyled">
                <li><Link to="/"><i className="fas fa-home"></i>Home</Link></li>
                <li><span className="icon-right-arrow-1"></span></li>
                <li>Manufacturing</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      {/* Page Header End */}

      {/* Portfolios Details Start */}
      <section className="portfolio-details">
        <div className="container">
          <div className="row">
            <div className="col-xl-12">
              <ManufacturingHeader />
              <ProjectInfo />
              <ul className="portfolio-details__portfolio-page list-unstyled">
                <li>
                  <div className="portfolio-details__count"></div>
                  <IndustryOverview />
                </li>
                <li>
                  <div className="portfolio-details__count"></div>
                  <SmartFactorySolutions />
                </li>
                <li>
                  <div className="portfolio-details__count"></div>
                  <div className="portfolio-details__portfolio-content">
                    <KeyBenefits />
                  </div>
                </li>
                <li>
                  <div className="portfolio-details__count"></div>
                  <ProjectGallery />
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      {/* Portfolios Details End */}
    </>
  );
};

export default Manufacturing;
