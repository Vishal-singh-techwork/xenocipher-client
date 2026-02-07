import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEO from './SEO';
import FAQ from './FAQ';
import { reinitializeCarousels, initializeOdometer, initializeTabs, initializeCurvedCircle, initializeMagnificPopup, cleanupTheme } from '../utils/themeHelpers';

const ServiceLayout = ({
    title,
    description,
    keywords,
    canonicalUrl,
    activeServiceUrl,
    children,
    faqs,
    middleContent,
    topContent,
    structuredData,
    bottomContent
}) => {
    useEffect(() => {
        // Trigger theme initializations
        reinitializeCarousels();
        initializeOdometer();
        initializeTabs();
        initializeCurvedCircle();
        initializeMagnificPopup();

        if (window.WOW) {
            new window.WOW().init();
        }

        return () => {
            cleanupTheme();
        };
    }, []);

    const servicesList = [
        { name: 'Software Development', url: '/software-development' },
        { name: 'Industrial IoT Solutions', url: '/industrial-technology' },
        { name: 'Embedded Engineering', url: '/embedded-engineering' },
        { name: 'Automation & Smart Systems', url: '/automation-technology' },
        { name: 'AI & Machine Learning', url: '/ai-and-ml-technology' },
        { name: 'Data Science & Analytics', url: '/data-science-and-analytics' },
        { name: 'Digital Marketing', url: '/digital-marketing' }
    ];

    return (
        <main>
            <SEO
                title={title}
                description={description}
                keywords={keywords}
                canonicalUrl={canonicalUrl}
                structuredData={structuredData}
            />
            {/* Page Header Start */}
            <section className="page-header">
                <div className="page-header__bg" style={{ backgroundImage: 'url(/assets/images/backgrounds/page-header-bg.jpg)' }}></div>
                <div className="container">
                    <div className="page-header__inner">
                        <h2>{title}</h2>
                        <div className="thm-breadcrumb__box">
                            <ul className="thm-breadcrumb list-unstyled">
                                <li><Link to="/"><i className="fas fa-home"></i>Home</Link></li>
                                <li><span className="icon-right-arrow-1"></span></li>
                                <li><Link to="/services">Services</Link></li>
                                <li><span className="icon-right-arrow-1"></span></li>
                                <li>{title}</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            {/* Page Header End */}

            {/* Top Content */}
            {topContent}
            {/* Top Content End */}

            {/* Service Details Start */}
            <section className="services-details">
                <div className="services-details__shape-1"></div>
                <div className="services-details__shape-2">
                    <img src="/assets/images/shapes/services-details-shape-2.png" alt="" />
                </div>
                <div className="container">
                    <div className="row">
                        <div className="col-xl-4 col-lg-5">
                            <div className="services-details__left">
                                <div className="services-details__services-list-box">
                                    <h3 className="services-details__services-list-title">More Services</h3>
                                    <ul className="services-details__services-list list-unstyled">
                                        {servicesList.map((service, index) => (
                                            <li key={index} className={activeServiceUrl === service.url ? 'active' : ''}>
                                                <Link to={service.url}>{service.name} <span className="icon-right-arrow-2"></span></Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="services-details__need-help">
                                    <div className="services-details__need-help-img">
                                        <img src="/assets/images/services/services-details-need-help-img.jpg" alt="" />
                                        <div className="services-details__need-help-content">
                                            <div className="services-details__need-help-bdr"></div>
                                            <h3 className="services-details__need-help-title">Need Help?</h3>
                                            <p className="services-details__need-help-number">
                                                <a href="tel:+918317026385">+91 8317026385</a>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-8 col-lg-7">
                            <div className="services-details__right">
                                {children}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* Service Details End */}

            {/* Middle Content */}
            {middleContent}
            {/* Middle Content End */}

            {bottomContent ? bottomContent : (
                <>
                    {/* Portfolio One Start (See Our Works) */}
                    <PortfolioSection />
                    {/* Portfolio One End */}

                    {/* FAQ Two Start */}
                    <div style={{ display: 'block' }}>
                        <FAQ faqs={faqs} />
                    </div>
                    {/* FAQ Two End */}

                    {/* Newsletter Two Start */}
                    <section className="newsletter-two">
                        <div className="newsletter-two__shape-1"><img src="/assets/images/shapes/newsletter-two-shape-1.png" alt="" /></div>
                        <div className="newsletter-two__shape-2 float-bob-x"><img src="/assets/images/shapes/newsletter-two-shape-2.png" alt="" /></div>
                        <div className="container">
                            <div className="newsletter-two__inner">
                                <div className="newsletter-two__left">
                                    <h2 className="newsletter-two__title">Subscribe to Our Newsletter</h2>
                                    <p className="newsletter-two__text">Get the latest SEO tips and software insights straight to your inbox.</p>
                                </div>
                                <div className="newsletter-two__right">
                                    <form className="contact-form-validated newsletter-two__form" onSubmit={(e) => e.preventDefault()}>
                                        <div className="newsletter-two__input"><input type="email" name="email" placeholder="Enter email address" /></div>
                                        <button type="submit" className="thm-btn">Subscribe Now <span className="icon-right-arrow"></span></button>
                                        <div className="checked-box"><input type="checkbox" name="skipper1" id="skipper" defaultChecked /><label htmlFor="skipper"><span></span>by Subscribing. Your Accept Privacy policy</label></div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </section>
                    {/* Newsletter Two End */}
                </>
            )}

        </main>
    );
};

export default ServiceLayout;
