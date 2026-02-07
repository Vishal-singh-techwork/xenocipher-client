import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { reinitializeCarousels, initializeOdometer, initializeTabs, cleanupTheme } from '../utils/themeHelpers';
import HealthcareHeader from '../components/Industries/Healthcare/HealthcareHeader';
import ProjectInfo from '../components/Industries/Healthcare/ProjectInfo';
import ProjectOverview from '../components/Industries/Healthcare/ProjectOverview';
import DigitalTransformation from '../components/Industries/Healthcare/DigitalTransformation';
import TechSolutions from '../components/Industries/Healthcare/TechSolutions';
import ProjectGallery from '../components/Industries/Healthcare/ProjectGallery';
import ModernizingExperience from '../components/Industries/Healthcare/ModernizingExperience';
import ConclusionSection from '../components/Industries/Healthcare/ConclusionSection';

const Healthcare = () => {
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
                title="Healthcare Technology Solutions | Xenocipher"
                description="Innovative healthcare IT solutions. Telemedicine apps, Electronic Health Records (EHR), and medical device software for better patient care."
                keywords="healthcare IT, telemedicine, EHR, EMR, medical software, healthtech, patient management"
                canonicalUrl="http://localhost:5173/healthcare"
            />
            {/* Page Header Start */}
            <section className="page-header">
                <div className="page-header__bg" style={{ backgroundImage: 'url(/assets/images/backgrounds/page-header-bg.jpg)' }}></div>
                <div className="container">
                    <div className="page-header__inner">
                        <h2>Healthcare</h2>
                        <div className="thm-breadcrumb__box">
                            <ul className="thm-breadcrumb list-unstyled">
                                <li><Link to="/"><i className="fas fa-home"></i>Home</Link></li>
                                <li><span className="icon-right-arrow-1"></span></li>
                                <li>Healthcare</li>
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
                            <HealthcareHeader />
                            <ProjectInfo />
                            <ul className="portfolio-details__portfolio-page list-unstyled">
                                <li>
                                    <div className="portfolio-details__count"></div>
                                    <ProjectOverview />
                                </li>
                                <li>
                                    <div className="portfolio-details__count"></div>
                                    <DigitalTransformation />
                                </li>
                                <li>
                                    <div className="portfolio-details__count"></div>
                                    <div className="portfolio-details__portfolio-content">
                                        <TechSolutions />
                                    </div>
                                </li>
                                <li>
                                    <div className="portfolio-details__count"></div>
                                    <ProjectGallery />
                                </li>
                                <li>
                                    <div className="portfolio-details__count"></div>
                                    <ModernizingExperience />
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

export default Healthcare;
