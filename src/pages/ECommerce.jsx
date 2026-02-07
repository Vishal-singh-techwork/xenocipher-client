import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { reinitializeCarousels, initializeOdometer, initializeTabs, cleanupTheme } from '../utils/themeHelpers';
import ECommerceHeader from '../components/Industries/ECommerce/ECommerceHeader';
import ProjectInfo from '../components/Industries/ECommerce/ProjectInfo';
import ProjectOverview from '../components/Industries/ECommerce/ProjectOverview';
import StorefrontFeatures from '../components/Industries/ECommerce/StorefrontFeatures';
import TechIntegrations from '../components/Industries/ECommerce/TechIntegrations';
import ProjectGallery from '../components/Industries/ECommerce/ProjectGallery';
import DataDrivenGrowth from '../components/Industries/ECommerce/DataDrivenGrowth';
import ConclusionSection from '../components/Industries/ECommerce/ConclusionSection';

const ECommerce = () => {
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
                title="E-Commerce Solutions | Xenocipher"
                description="Custom e-commerce development and multi-vendor marketplace solutions. Scaling your online business with robust technology."
                keywords="e-commerce, marketplace, online store, multi-vendor, retail technology, cross-border commerce"
                canonicalUrl="http://localhost:5173/e-commerce"
            />
            {/* Page Header Start */}
            <section className="page-header">
                <div className="page-header__bg" style={{ backgroundImage: 'url(/assets/images/backgrounds/page-header-bg.jpg)' }}></div>
                <div className="container">
                    <div className="page-header__inner">
                        <h2>E-Commerce</h2>
                        <div className="thm-breadcrumb__box">
                            <ul className="thm-breadcrumb list-unstyled">
                                <li><Link to="/"><i className="fas fa-home"></i>Home</Link></li>
                                <li><span className="icon-right-arrow-1"></span></li>
                                <li>E-Commerce</li>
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
                            <ECommerceHeader />
                            <ProjectInfo />
                            <ul className="portfolio-details__portfolio-page list-unstyled">
                                <li>
                                    <div className="portfolio-details__count"></div>
                                    <ProjectOverview />
                                </li>
                                <li>
                                    <div className="portfolio-details__count"></div>
                                    <StorefrontFeatures />
                                </li>
                                <li>
                                    <div className="portfolio-details__count"></div>
                                    <div className="portfolio-details__portfolio-content">
                                        <TechIntegrations />
                                    </div>
                                </li>
                                <li>
                                    <div className="portfolio-details__count"></div>
                                    <ProjectGallery />
                                </li>
                                <li>
                                    <div className="portfolio-details__count"></div>
                                    <DataDrivenGrowth />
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

export default ECommerce;
