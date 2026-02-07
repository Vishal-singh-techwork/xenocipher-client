import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { reinitializeCarousels, initializeOdometer, initializeTabs, cleanupTheme } from '../utils/themeHelpers';
import SecurityHeader from '../components/Industries/SecuritySurveillance/SecurityHeader';
import ProjectInfo from '../components/Industries/SecuritySurveillance/ProjectInfo';
import ProjectOverview from '../components/Industries/SecuritySurveillance/ProjectOverview';
import SecurityFeatures from '../components/Industries/SecuritySurveillance/SecurityFeatures';
import ProjectGallery from '../components/Industries/SecuritySurveillance/ProjectGallery';
import ScalableDefense from '../components/Industries/SecuritySurveillance/ScalableDefense';
import ThreatIntelligence from '../components/Industries/SecuritySurveillance/ThreatIntelligence';
import ConclusionSection from '../components/Industries/SecuritySurveillance/ConclusionSection';

const SecuritySurveillance = () => {
    useEffect(() => {
        reinitializeCarousels();
        initializeOdometer();
        initializeTabs();
        if (window.WOW) {
            new window.WOW().init();
        }
        return () => {
            cleanupTheme();
        };
    }, []);

    return (
        <>
            <SEO
                title="Security & Surveillance Solutions | Xenocipher"
                description="Next-generation security and surveillance systems. AI-powered threat detection, facial recognition, and smart monitoring solutions."
                keywords="security, surveillance, AI security, threat detection, facial recognition, smart monitoring, cybersecurity"
                canonicalUrl="http://localhost:5173/security-and-surveillance"
            />
            {/* Page Header Start */}
            <section className="page-header">
                <div className="page-header__bg" style={{ backgroundImage: 'url(/assets/images/backgrounds/page-header-bg.jpg)' }}></div>
                <div className="container">
                    <div className="page-header__inner">
                        <h2>Security & Surveillance</h2>
                        <div className="thm-breadcrumb__box">
                            <ul className="thm-breadcrumb list-unstyled">
                                <li><Link to="/"><i className="fas fa-home"></i>Home</Link></li>
                                <li><span className="icon-right-arrow-1"></span></li>
                                <li>Security & Surveillance</li>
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
                            <SecurityHeader />
                            <ProjectInfo />
                            <ul className="portfolio-details__portfolio-page list-unstyled">
                                <li>
                                    <div className="portfolio-details__count"></div>
                                    <ProjectOverview />
                                </li>
                                <li>
                                    <div className="portfolio-details__count"></div>
                                    <ScalableDefense />
                                </li>
                                <li>
                                    <div className="portfolio-details__count"></div>
                                    <div className="portfolio-details__portfolio-content">
                                        <SecurityFeatures />
                                    </div>
                                </li>
                                <li>
                                    <div className="portfolio-details__count"></div>
                                    <ProjectGallery />
                                </li>
                                <li>
                                    <div className="portfolio-details__count"></div>
                                    <ThreatIntelligence />
                                </li>
                                <li>
                                    <div className="portfolio-details__count"></div>
                                    <div className="portfolio-details__portfolio-content">
                                        <div className="portfolio-details__img-box-2">
                                            <img src="/assets/images/project/portfolio-details-img-box-2-img.jpg" alt="" />
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="portfolio-details__count"></div>
                                    <ConclusionSection />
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

export default SecuritySurveillance;
