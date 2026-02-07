import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { reinitializeCarousels, initializeOdometer, initializeTabs, cleanupTheme } from '../utils/themeHelpers';
import EducationHeader from '../components/Industries/EducationELearning/EducationHeader';
import ProjectInfo from '../components/Industries/EducationELearning/ProjectInfo';
import ProjectOverview from '../components/Industries/EducationELearning/ProjectOverview';
import LearningFeatures from '../components/Industries/EducationELearning/LearningFeatures';
import EmpoweringEducators from '../components/Industries/EducationELearning/EmpoweringEducators';
import ProjectGallery from '../components/Industries/EducationELearning/ProjectGallery';
import ScalableArchitectures from '../components/Industries/EducationELearning/ScalableArchitectures';
import ConclusionSection from '../components/Industries/EducationELearning/ConclusionSection';

const EducationELearning = () => {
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
                title="Education & E-Learning Solutions | Xenocipher"
                description="Digital transformation in education. LMS development, interactive e-learning modules, and virtual classroom solutions for modern education."
                keywords="e-learning, LMS, educational technology, virtual classroom, digital learning, edtech"
                canonicalUrl="http://localhost:5173/education-and-e-learning"
            />
            {/* Page Header Start */}
            <section className="page-header">
                <div className="page-header__bg" style={{ backgroundImage: 'url(/assets/images/backgrounds/page-header-bg.jpg)' }}></div>
                <div className="container">
                    <div className="page-header__inner">
                        <h2>Education & E-Learning</h2>
                        <div className="thm-breadcrumb__box">
                            <ul className="thm-breadcrumb list-unstyled">
                                <li><Link to="/"><i className="fas fa-home"></i>Home</Link></li>
                                <li><span className="icon-right-arrow-1"></span></li>
                                <li>Education & E-Learning</li>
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
                            <EducationHeader />
                            <ProjectInfo />
                            <ul className="portfolio-details__portfolio-page list-unstyled">
                                <li>
                                    <div className="portfolio-details__count"></div>
                                    <ProjectOverview />
                                </li>
                                <li>
                                    <div className="portfolio-details__count"></div>
                                    <LearningFeatures />
                                </li>
                                <li>
                                    <div className="portfolio-details__count"></div>
                                    <EmpoweringEducators />
                                </li>
                                <li>
                                    <div className="portfolio-details__count"></div>
                                    <ProjectGallery />
                                </li>
                                <li>
                                    <div className="portfolio-details__count"></div>
                                    <ScalableArchitectures />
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

export default EducationELearning;
