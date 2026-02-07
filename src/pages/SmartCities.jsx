import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { reinitializeCarousels, initializeOdometer, initializeTabs, cleanupTheme } from '../utils/themeHelpers';
import SmartCitiesHeader from '../components/Industries/SmartCities/SmartCitiesHeader';
import ProjectInfo from '../components/Industries/SmartCities/ProjectInfo';
import ProjectOverview from '../components/Industries/SmartCities/ProjectOverview';
import InfrastructureSection from '../components/Industries/SmartCities/InfrastructureSection';
import KeyFeatures from '../components/Industries/SmartCities/KeyFeatures';
import ProjectGallery from '../components/Industries/SmartCities/ProjectGallery';
import SustainabilitySection from '../components/Industries/SmartCities/SustainabilitySection';
import ConclusionSection from '../components/Industries/SmartCities/ConclusionSection';

const SmartCities = () => {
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
                title="Smart Cities Solutions | Xenocipher"
                description="Building sustainable smart cities with IoT. Smart traffic management, waste management, and intelligent infrastructure solutions."
                keywords="smart city, urban planning, IoT, smart traffic, smart lighting, sustainability"
                canonicalUrl="http://localhost:5173/smart-cities"
            />
            {/* Page Header Start */}
            <section className="page-header">
                <div className="page-header__bg" style={{ backgroundImage: 'url(/assets/images/backgrounds/page-header-bg.jpg)' }}></div>
                <div className="container">
                    <div className="page-header__inner">
                        <h2>Smart Cities</h2>
                        <div className="thm-breadcrumb__box">
                            <ul className="thm-breadcrumb list-unstyled">
                                <li><Link to="/"><i className="fas fa-home"></i>Home</Link></li>
                                <li><span className="icon-right-arrow-1"></span></li>
                                <li>Smart Cities</li>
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
                            <SmartCitiesHeader />
                            <ProjectInfo />
                            <ul className="portfolio-details__portfolio-page list-unstyled">
                                <li>
                                    <div className="portfolio-details__count"></div>
                                    <ProjectOverview />
                                </li>
                                <li>
                                    <div className="portfolio-details__count"></div>
                                    <InfrastructureSection />
                                </li>
                                <li>
                                    <div className="portfolio-details__count"></div>
                                    <KeyFeatures />
                                </li>
                                <li>
                                    <div className="portfolio-details__count"></div>
                                    <ProjectGallery />
                                </li>
                                <li>
                                    <div className="portfolio-details__count"></div>
                                    <SustainabilitySection />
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

export default SmartCities;
